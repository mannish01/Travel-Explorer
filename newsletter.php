<?php
declare(strict_types=1);

use PHPMailer\PHPMailer\Exception;
use PHPMailer\PHPMailer\PHPMailer;

require_once __DIR__ . '/db.php';

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'message' => 'Method not allowed.']);
    exit;
}

$email = trim((string) ($_POST['email'] ?? ''));

if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'message' => 'Please enter a valid email address.']);
    exit;
}

if (mb_strlen($email) > 255) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'message' => 'Email address is too long.']);
    exit;
}

$conn = get_db_connection();
$stmt = $conn->prepare('INSERT IGNORE INTO newsletter_emails (email) VALUES (?)');
if (!$stmt) {
    error_log('Prepare failed: ' . $conn->error);
    http_response_code(500);
    echo json_encode(['ok' => false, 'message' => 'Unable to save subscription right now.']);
    exit;
}

$stmt->bind_param('s', $email);

if (!$stmt->execute()) {
    error_log('Execute failed: ' . $stmt->error);
    $stmt->close();
    $conn->close();
    http_response_code(500);
    echo json_encode(['ok' => false, 'message' => 'Unable to save subscription right now.']);
    exit;
}

$isNew = $stmt->affected_rows > 0;
$stmt->close();
$conn->close();

$mailUser = env_value('MAIL_USERNAME');
$mailPass = env_value('MAIL_PASSWORD');

if ($isNew && $mailUser && $mailPass && class_exists(PHPMailer::class)) {
    $mail = new PHPMailer(true);
    try {
        $mail->isSMTP();
        $mail->Host = env_value('MAIL_HOST', 'smtp.gmail.com');
        $mail->SMTPAuth = true;
        $mail->Username = $mailUser;
        $mail->Password = $mailPass;
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port = (int) env_value('MAIL_PORT', '587');

        $mail->setFrom($mailUser, 'Travel Explorer');
        $mail->addAddress($email);
        $mail->Subject = 'Thanks for subscribing!';
        $mail->Body = 'Welcome to our newsletter. Stay tuned for travel updates and exclusive deals!';
        $mail->send();

        echo json_encode(['ok' => true, 'message' => 'Subscribed successfully! Check your inbox.']);
        exit;
    } catch (Exception $e) {
        error_log('Newsletter email failed: ' . $mail->ErrorInfo);
        echo json_encode(['ok' => true, 'message' => 'Subscribed successfully!']);
        exit;
    }
}

echo json_encode([
    'ok' => true,
    'message' => $isNew ? 'Subscribed successfully!' : 'You are already subscribed to our newsletter.',
]);
