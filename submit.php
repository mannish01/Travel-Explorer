<?php
declare(strict_types=1);

require_once __DIR__ . '/db.php';

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'message' => 'Method not allowed.']);
    exit;
}

$name = trim((string) ($_POST['name'] ?? ''));
$email = trim((string) ($_POST['email'] ?? ''));
$message = trim((string) ($_POST['message'] ?? ''));

if ($name === '' || $email === '' || $message === '') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'message' => 'All fields are required.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'message' => 'Please enter a valid email address.']);
    exit;
}

if (mb_strlen($name) > 255 || mb_strlen($email) > 255 || mb_strlen($message) > 5000) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'message' => 'Input exceeds allowed length.']);
    exit;
}

$conn = get_db_connection();
$stmt = $conn->prepare('INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)');
if (!$stmt) {
    error_log('Prepare failed: ' . $conn->error);
    http_response_code(500);
    echo json_encode(['ok' => false, 'message' => 'Unable to save your message right now.']);
    exit;
}

$stmt->bind_param('sss', $name, $email, $message);

if ($stmt->execute()) {
    echo json_encode(['ok' => true, 'message' => 'Message sent successfully! We will get back to you soon.']);
} else {
    error_log('Execute failed: ' . $stmt->error);
    http_response_code(500);
    echo json_encode(['ok' => false, 'message' => 'Unable to save your message right now.']);
}

$stmt->close();
$conn->close();
