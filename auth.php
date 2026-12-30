<?php
/* auth.php — PHP session helpers shared by the API endpoints. */
declare(strict_types=1);

function ensure_session(): void {
    if (session_status() === PHP_SESSION_NONE) {
        session_set_cookie_params([
            'httponly' => true,
            'samesite' => 'Lax',
        ]);
        session_start();
    }
}

function current_user_id(): ?int {
    ensure_session();
    return isset($_SESSION['uid']) ? (int) $_SESSION['uid'] : null;
}

function login_user(int $id): void {
    ensure_session();
    session_regenerate_id(true);
    $_SESSION['uid'] = $id;
}

function logout_user(): void {
    ensure_session();
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $p = session_get_cookie_params();
        setcookie(session_name(), '', time() - 42000, $p['path'], $p['domain'], $p['secure'], $p['httponly']);
    }
    session_destroy();
}

function json_out($data, int $code = 200): void {
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data);
    exit;
}

function read_json_body(): array {
    $raw = file_get_contents('php://input');
    $raw = is_string($raw) ? trim($raw) : '';
    if ($raw === '' || $raw[0] !== '{') {
        json_out(['error' => 'Request body must be a JSON object'], 400);
    }
    try {
        $data = json_decode($raw, true, 512, JSON_THROW_ON_ERROR);
    } catch (JsonException $e) {
        json_out(['error' => 'Request body contains invalid JSON'], 400);
    }
    return $data;
}

function normalized_profile(array $profile): array {
    $sex = $profile['sex'] ?? 'm';
    $units = $profile['units'] ?? 'kg';
    if (!in_array($sex, ['m', 'f'], true)) {
        json_out(['error' => 'Sex must be m or f'], 400);
    }
    if (!in_array($units, ['kg', 'lb'], true)) {
        json_out(['error' => 'Units must be kg or lb'], 400);
    }

    $values = [];
    foreach ([
        'weight' => $units === 'lb' ? [44.1, 1102.3, false] : [20, 500, false],
        'height' => $units === 'lb' ? [23.6, 98.4, false] : [60, 250, false],
        'age' => [5, 80, true],
    ] as $field => [$min, $max, $whole]) {
        $value = $profile[$field] ?? null;
        if ($value === '' || $value === null) {
            $values[$field] = null;
            continue;
        }
        if (!is_numeric($value)) {
            json_out(['error' => ucfirst($field) . ' must be a number'], 400);
        }
        $number = (float) $value;
        if (!is_finite($number) || $number < $min || $number > $max ||
            ($whole && floor($number) !== $number)) {
            json_out(['error' => ucfirst($field) . ' is outside the allowed range'], 400);
        }
        $values[$field] = $whole ? (int) $number : $number;
    }

    return $values + ['sex' => $sex, 'units' => $units];
}

function convert_measurement(float $value, string $kind, string $from, string $to): float {
    if ($from === $to) return $value;
    if ($kind === 'weight') {
        return round($from === 'kg' ? $value * 2.2046226218 : $value / 2.2046226218, 1);
    }
    return round($from === 'kg' ? $value / 2.54 : $value * 2.54, 1);
}

/* Map a users table row to the client's {profile} shape. */
function profile_from_row(array $row): array {
    return [
        'weight' => $row['weight'] !== null ? (float) $row['weight'] : null,
        'height' => $row['height'] !== null ? (float) $row['height'] : null,
        'age'    => $row['age'] !== null    ? (int) $row['age']    : null,
        'sex'    => $row['sex'] ?? 'm',
        'units'  => $row['units'] ?? 'kg',
    ];
}

function user_payload_row(PDO $db, int $id): ?array {
    $st = $db->prepare(
        'SELECT id, username, weight, height, age, sex, units FROM users WHERE id = ?'
    );
    $st->execute([$id]);
    $row = $st->fetch();
    return $row !== false ? $row : null;
}

/* API guard — sends 401 JSON and stops when not logged in. Returns the uid. */
function require_login(): int {
    $id = current_user_id();
    if ($id === null) {
        json_out(['error' => 'Not logged in'], 401);
    }
    return $id;
}