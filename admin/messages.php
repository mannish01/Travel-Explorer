<?php
declare(strict_types=1);

session_start();
if (empty($_SESSION['admin_logged_in'])) {
    header('Location: login.php');
    exit;
}

require_once __DIR__ . '/../db.php';
$conn = get_db_connection();

$result = $conn->query('SELECT id, name, email, message, created_at FROM contact_messages ORDER BY id DESC');
?>

<?php include __DIR__ . '/includes/header.php'; ?>

<h2 class="mb-4">Contact Messages</h2>

<div class="table-responsive">
  <table class="table table-bordered table-hover my-4">
    <thead class="table-dark">
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Email</th>
        <th>Message</th>
        <th>Submitted At</th>
      </tr>
    </thead>
    <tbody>
      <?php if ($result && $result->num_rows > 0): ?>
        <?php while ($row = $result->fetch_assoc()): ?>
          <tr>
            <td><?= (int) $row['id'] ?></td>
            <td><?= htmlspecialchars((string) $row['name'], ENT_QUOTES, 'UTF-8') ?></td>
            <td><?= htmlspecialchars((string) $row['email'], ENT_QUOTES, 'UTF-8') ?></td>
            <td><?= nl2br(htmlspecialchars((string) $row['message'], ENT_QUOTES, 'UTF-8')) ?></td>
            <td><?= htmlspecialchars((string) $row['created_at'], ENT_QUOTES, 'UTF-8') ?></td>
          </tr>
        <?php endwhile; ?>
      <?php else: ?>
        <tr><td colspan="5" class="text-center text-muted py-4">No messages yet.</td></tr>
      <?php endif; ?>
    </tbody>
  </table>
</div>

<?php
$conn->close();
include __DIR__ . '/includes/footer.php';
?>
