<?php
/* api/profile.php — GET current profile; POST {weight,height,age,sex,units}
   (or wrapped as {profile: {...}}) updates it. */
declare(strict_types=1);
require __DIR__ . '/../db.php';
require __DIR__ . '/../auth.php';

$db = db();
$uid = require_login();

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'GET') {
    $row = user_payload_row($db, $uid);
    json_out(['ok' => true, 'profile' => profile_from_row($row)]);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: GET, POST');
    json_out(['error' => 'Method not allowed'], 405);
}

$body = read_json_body();
$requestedProfile = isset($body['profile']) && is_array($body['profile'])
    ? $body['profile']
    : $body;
$currentProfile = profile_from_row(user_payload_row($db, $uid));
$requestedUnits = $requestedProfile['units'] ?? $currentProfile['units'];
$mergedProfile = array_merge($currentProfile, $requestedProfile);
$unitsChanged = $requestedUnits !== $currentProfile['units'];
if ($unitsChanged && in_array($requestedUnits, ['kg', 'lb'], true)) {
    foreach (['weight', 'height'] as $field) {
        if (!array_key_exists($field, $requestedProfile) && $currentProfile[$field] !== null) {
            $mergedProfile[$field] = convert_measurement(
                $currentProfile[$field],
                $field,
                $currentProfile['units'],
                $requestedUnits,
            );
        }
    }
}
$profile = normalized_profile($mergedProfile);

$convertedSessions = [];
if ($unitsChanged) {
    try {
        $stmt = $db->prepare('SELECT id, sets_json FROM sessions WHERE user_id = ?');
        $stmt->execute([$uid]);
        foreach ($stmt->fetchAll() as $row) {
            $sets = json_decode((string) $row['sets_json'], true, 512, JSON_THROW_ON_ERROR);
            if (!is_array($sets)) {
                json_out(['error' => 'Workout weights could not be converted'], 500);
            }
            foreach ($sets as &$set) {
                if (!is_array($set) || !is_numeric($set['weight'] ?? null)) {
                    json_out(['error' => 'Workout weights could not be converted'], 500);
                }
                $set['weight'] = convert_measurement(
                    (float) $set['weight'],
                    'weight',
                    $currentProfile['units'],
                    $requestedUnits,
                );
            }
            unset($set);
            $convertedSessions[] = [
                'id' => $row['id'],
                'sets_json' => json_encode($sets, JSON_THROW_ON_ERROR),
            ];
        }
    } catch (JsonException $e) {
        error_log('Workout weight conversion failed: ' . $e->getMessage());
        json_out(['error' => 'Workout weights could not be converted'], 500);
    } catch (PDOException $e) {
        error_log('Workout weight conversion failed: ' . $e->getMessage());
        json_out(['error' => 'Workout weights could not be converted'], 500);
    }
}

try {
    $db->beginTransaction();
    $db->prepare('UPDATE users SET weight = ?, height = ?, age = ?, sex = ?, units = ? WHERE id = ?')
       ->execute([$profile['weight'], $profile['height'], $profile['age'], $profile['sex'], $profile['units'], $uid]);
    if ($unitsChanged) {
        $updateSession = $db->prepare('UPDATE sessions SET sets_json = ? WHERE id = ? AND user_id = ?');
        foreach ($convertedSessions as $session) {
            $updateSession->execute([$session['sets_json'], $session['id'], $uid]);
        }
    }
    $db->commit();
} catch (PDOException $e) {
    if ($db->inTransaction()) $db->rollBack();
    error_log('Profile update failed: ' . $e->getMessage());
    json_out(['error' => 'Could not save your profile. No data was changed.'], 500);
}

json_out(['ok' => true]);