<?php
declare(strict_types=1);

session_start();
if (empty($_SESSION['admin_logged_in'])) {
    header('Location: login.php');
    exit;
}

require_once __DIR__ . '/../db.php';
$conn = get_db_connection();

$msgResult = $conn->query('SELECT COUNT(*) AS total FROM contact_messages');
$subResult = $conn->query('SELECT COUNT(*) AS total FROM newsletter_emails');

$msgCount = (int) ($msgResult ? ($msgResult->fetch_assoc()['total'] ?? 0) : 0);
$subCount = (int) ($subResult ? ($subResult->fetch_assoc()['total'] ?? 0) : 0);

$conn->close();
?>

<?php include __DIR__ . '/includes/header.php'; ?>

<h2 class="mb-4">Dashboard</h2>
<div class="row">
  <div class="col-md-6 mb-4">
    <div class="card border-primary shadow h-100">
      <div class="card-body">
        <h5 class="card-title">Total Contact Messages</h5>
        <p class="card-text fs-3 fw-bold text-primary"><?= $msgCount ?></p>
        <a href="messages.php" class="btn btn-outline-primary">View Messages</a>
      </div>
    </div>
  </div>
  <div class="col-md-6 mb-4">
    <div class="card border-success shadow h-100">
      <div class="card-body">
        <h5 class="card-title">Newsletter Subscribers</h5>
        <p class="card-text fs-3 fw-bold text-success"><?= $subCount ?></p>
        <a href="subscribers.php" class="btn btn-outline-success">View Subscribers</a>
      </div>
    </div>
  </div>
</div>

<?php include __DIR__ . '/includes/footer.php'; ?>
