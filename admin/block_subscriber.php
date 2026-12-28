<?php
declare(strict_types=1);

session_start();
if (empty($_SESSION['admin_logged_in'])) {
    http_response_code(403);
    exit('Forbidden');
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit('Method not allowed');
}

$sessionToken = $_SESSION['csrf_token'] ?? '';
$postedToken = $_POST['csrf_token'] ?? '';
if ($sessionToken === '' || !hash_equals($sessionToken, (string) $postedToken)) {
    http_response_code(403);
    exit('Invalid CSRF token');
}

$id = filter_input(INPUT_POST, 'id', FILTER_VALIDATE_INT);
if (!$id || $id <= 0) {
    header('Location: subscribers.php');
    exit;
}

require_once __DIR__ . '/../db.php';
$conn = get_db_connection();

$stmt = $conn->prepare("UPDATE newsletter_emails SET status = 'blocked' WHERE id = ?");
if ($stmt) {
    $stmt->bind_param('i', $id);
    $stmt->execute();
    $stmt->close();
}

$conn->close();
header('Location: subscribers.php');
exit;
