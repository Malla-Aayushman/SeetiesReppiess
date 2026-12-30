<?php
/* api/data.php — GET returns the user's full {profile, exercises, sessions}
   store (same shape as the client). POST replaces it (full sync). */
declare(strict_types=1);
require __DIR__ . '/../db.php';
require __DIR__ . '/../auth.php';

$db = db();
$uid = require_login();

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'GET') {
    $row = user_payload_row($db, $uid);
    if ($row === null) {
        logout_user();
        json_out(['error' => 'Account no longer exists'], 401);
    }

    $exSt = $db->prepare('SELECT name, muscle_group, is_custom FROM exercises WHERE user_id = ? ORDER BY id');
    $exSt->execute([$uid]);
    $exercises = array_map(static function (array $e) {
        return [
            'name'        => $e['name'],
            'muscleGroup' => $e['muscle_group'],
            'isCustom'    => (bool) $e['is_custom'],
        ];
    }, $exSt->fetchAll());

    $seSt = $db->prepare('SELECT id, exercise, date, sets_json FROM sessions WHERE user_id = ? ORDER BY date');
    $seSt->execute([$uid]);
    $sessions = [];
    foreach ($seSt->fetchAll() as $s) {
        $sets = json_decode((string) $s['sets_json'], true);
        if (!is_array($sets)) $sets = [];
        $sessions[] = [
            'id'       => 'db' . $s['id'],
            'exercise' => $s['exercise'],
            'date'     => $s['date'],
            'sets'     => $sets,
        ];
    }

    json_out([
        'ok' => true,
        'store' => [
            'profile'   => profile_from_row($row),
            'exercises' => $exercises,
            'sessions'  => $sessions,
        ],
    ]);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: GET, POST');
    json_out(['error' => 'Method not allowed'], 405);
}

$body = read_json_body();
if (!isset($body['profile'], $body['exercises'], $body['sessions']) ||
    !is_array($body['profile']) || !is_array($body['exercises']) ||
    !is_array($body['sessions'])) {
    json_out(['error' => 'Workout data is incomplete or invalid'], 400);
}
foreach (['weight', 'height', 'age', 'sex', 'units'] as $field) {
    if (!array_key_exists($field, $body['profile'])) {
        json_out(['error' => 'Workout profile is incomplete'], 400);
    }
}

$profile = normalized_profile($body['profile']);
$maxSetWeight = $profile['units'] === 'lb' ? 22046.2 : 10000;
$groups = ['chest', 'back', 'shoulders', 'legs', 'biceps', 'triceps', 'core', 'glutes'];
$exercises = [];
$exerciseNames = [];
foreach ($body['exercises'] as $exercise) {
    if (!is_array($exercise) || !is_string($exercise['name'] ?? null)) {
        json_out(['error' => 'Each exercise must have a name'], 400);
    }
    $name = trim($exercise['name']);
    $group = $exercise['muscleGroup'] ?? null;
    if ($name === '' || mb_strlen($name) > 80 ||
        !is_string($group) || !in_array($group, $groups, true)) {
        json_out(['error' => 'An exercise name or muscle group is invalid'], 400);
    }
    $key = mb_strtolower($name);
    if (isset($exerciseNames[$key])) {
        json_out(['error' => 'Exercise names must be unique'], 400);
    }
    $exerciseNames[$key] = true;
    $exercises[] = ['name' => $name, 'group' => $group];
}

$sessions = [];
$sessionKeys = [];
foreach ($body['sessions'] as $session) {
    if (!is_array($session) || !is_string($session['exercise'] ?? null) ||
        !is_string($session['date'] ?? null) || !is_array($session['sets'] ?? null)) {
        json_out(['error' => 'A workout session is invalid'], 400);
    }
    $exercise = trim($session['exercise']);
    $date = $session['date'];
    if ($exercise === '' || mb_strlen($exercise) > 80 ||
        !preg_match('/^(\d{4})-(\d{2})-(\d{2})$/', $date, $dateParts) ||
        !checkdate((int) $dateParts[2], (int) $dateParts[3], (int) $dateParts[1]) ||
        count($session['sets']) === 0) {
        json_out(['error' => 'A workout session has an invalid exercise, date, or no sets'], 400);
    }
    $sessionKey = mb_strtolower($exercise) . '|' . $date;
    if (isset($sessionKeys[$sessionKey])) {
        json_out(['error' => 'Only one session per exercise and date is allowed'], 400);
    }
    $sessionKeys[$sessionKey] = true;

    $sets = [];
    foreach ($session['sets'] as $set) {
        if (!is_array($set) || !is_numeric($set['weight'] ?? null) ||
            !is_numeric($set['reps'] ?? null)) {
            json_out(['error' => 'Every set needs a valid weight and rep count'], 400);
        }
        $weight = (float) $set['weight'];
        $reps = (float) $set['reps'];
        if (!is_finite($weight) || $weight < 0 || $weight > $maxSetWeight ||
            !is_finite($reps) || floor($reps) !== $reps || $reps < 1 || $reps > 1000) {
            json_out(['error' => 'A set has a value outside the allowed range'], 400);
        }
        $sets[] = ['weight' => $weight, 'reps' => (int) $reps];
    }
    $sessions[] = [
        'exercise' => $exercise,
        'date' => $date,
        'sets_json' => json_encode($sets, JSON_THROW_ON_ERROR),
    ];
}

try {
    $db->beginTransaction();
    $db->prepare('UPDATE users SET weight = ?, height = ?, age = ?, sex = ?, units = ? WHERE id = ?')
       ->execute([$profile['weight'], $profile['height'], $profile['age'], $profile['sex'], $profile['units'], $uid]);
    $db->prepare('DELETE FROM exercises WHERE user_id = ?')->execute([$uid]);
    $insEx = $db->prepare('INSERT INTO exercises (user_id, name, muscle_group, is_custom) VALUES (?, ?, ?, 1)');
    foreach ($exercises as $exercise) {
        $insEx->execute([$uid, $exercise['name'], $exercise['group']]);
    }

    $db->prepare('DELETE FROM sessions WHERE user_id = ?')->execute([$uid]);
    $insSession = $db->prepare(
        'INSERT INTO sessions (user_id, exercise, date, sets_json) VALUES (?, ?, ?, ?)'
    );
    foreach ($sessions as $session) {
        $insSession->execute([
            $uid,
            $session['exercise'],
            $session['date'],
            $session['sets_json'],
        ]);
    }
    $db->commit();
} catch (PDOException $e) {
    if ($db->inTransaction()) $db->rollBack();
    error_log('Workout store sync failed: ' . $e->getMessage());
    json_out(['error' => 'Could not save workout data. No server data was changed.'], 500);
}

json_out(['ok' => true]);


