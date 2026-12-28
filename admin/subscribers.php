<?php
declare(strict_types=1);

session_start();
if (empty($_SESSION['admin_logged_in'])) {
    header('Location: login.php');
    exit;
}

if (empty($_SESSION['csrf_token'])) {
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
}
$csrfToken = $_SESSION['csrf_token'];

require_once __DIR__ . '/../db.php';
$conn = get_db_connection();

$result = $conn->query('SELECT id, email, subscribed_at, status FROM newsletter_emails ORDER BY id DESC');
?>

<?php include __DIR__ . '/includes/header.php'; ?>

<h2 class="mb-4">Newsletter Subscribers</h2>

<div class="table-responsive">
  <table class="table table-bordered table-hover">
    <thead class="table-dark">
      <tr>
        <th>ID</th>
        <th>Email</th>
        <th>Subscribed At</th>
        <th>Status</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      <?php if ($result && $result->num_rows > 0): ?>
        <?php while ($row = $result->fetch_assoc()): ?>
          <tr>
            <td><?= (int) $row['id'] ?></td>
            <td><?= htmlspecialchars((string) $row['email'], ENT_QUOTES, 'UTF-8') ?></td>
            <td><?= htmlspecialchars((string) $row['subscribed_at'], ENT_QUOTES, 'UTF-8') ?></td>
            <td><?= htmlspecialchars(ucfirst((string) $row['status']), ENT_QUOTES, 'UTF-8') ?></td>
            <td class="d-flex gap-2 align-items-center">
              <?php if ($row['status'] === 'active'): ?>
                <form method="post" action="block_subscriber.php" class="d-inline">
                  <input type="hidden" name="id" value="<?= (int) $row['id'] ?>">
                  <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrfToken, ENT_QUOTES, 'UTF-8') ?>">
                  <button type="submit" class="btn btn-warning btn-sm">Block</button>
                </form>
              <?php else: ?>
                <span class="text-muted small">Blocked</span>
              <?php endif; ?>
              <form method="post" action="delete_subscriber.php" class="d-inline" onsubmit="return confirm('Delete this subscriber?')">
                <input type="hidden" name="id" value="<?= (int) $row['id'] ?>">
                <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrfToken, ENT_QUOTES, 'UTF-8') ?>">
                <button type="submit" class="btn btn-outline-danger btn-sm">Delete</button>
              </form>
            </td>
          </tr>
        <?php endwhile; ?>
      <?php else: ?>
        <tr><td colspan="5" class="text-center text-muted py-4">No subscribers yet.</td></tr>
      <?php endif; ?>
    </tbody>
  </table>
</div>

<?php
$conn->close();
include __DIR__ . '/includes/footer.php';
?>
