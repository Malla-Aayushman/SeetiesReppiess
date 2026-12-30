<?php
/* api/account.php — POST {name?, password?} → update account name and/or
   password from the "Edit profile" dropdown. Blank password = no change. */
declare(strict_types=1);
require __DIR__ . '/../db.php';
require __DIR__ . '/../auth.php';

$db = db();
$uid = require_login();

$body = read_json_body();
$hasName = array_key_exists('name', $body);
$name = $hasName && is_string($body['name']) ? trim($body['name']) : null;
$password = $body['password'] ?? '';

$sets = [];
$params = [];

if ($hasName) {
    if ($name === null || !preg_match('/^[A-Za-z0-9_. -]{4,20}$/', $name)) {
        json_out(['error' => 'Name must be 4–20 characters. Use letters, numbers, spaces, periods, underscores, or hyphens.'], 400);
    }
    $st = $db->prepare('SELECT id FROM users WHERE username = ? AND id <> ?');
    $st->execute([$name, $uid]);
    if ($st->fetch() !== false) {
        json_out(['error' => 'That name is already taken'], 409);
    }
    $sets[] = 'username = ?';
    $params[] = $name;
}

if (!is_string($password)) {
    json_out(['error' => 'Password must be text'], 400);
}
if ($password !== '') {
    if (mb_strlen($password) < 4) {
        json_out(['error' => 'Please use at least 4 characters for your password.'], 400);
    }
    if (strlen($password) > 72) {
        json_out(['error' => 'That password is too long. Please choose a shorter one.'], 400);
    }
    $sets[] = 'pass_hash = ?';
    $params[] = password_hash($password, PASSWORD_DEFAULT);
}

if (count($sets) > 0) {
    $params[] = $uid;
    $db->prepare('UPDATE users SET ' . implode(', ', $sets) . ' WHERE id = ?')
       ->execute($params);
}

$row = user_payload_row($db, $uid);
json_out([
    'ok' => true,
    'user' => [
        'id'       => (int) $row['id'],
        'username' => $row['username'],
        'profile'  => profile_from_row($row),
    ],
]);