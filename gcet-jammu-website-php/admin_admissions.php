<?php
require_once __DIR__ . "/admin_auth.php";
require_once __DIR__ . "/db_connect.php";
$result = mysqli_query($conn, "SELECT * FROM admissions ORDER BY id ASC");
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Admin Admission Management</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif; }
    body { background: #f4f6f9; color: #1f2937; padding: 32px 20px; }
    .container { max-width: 1120px; margin: 0 auto; }
    .page-header { text-align: center; margin-bottom: 24px; }
    .page-header h1 { font-size: 28px; color: #1f2937; margin-bottom: 8px; }
    .page-header .underline { width: 64px; height: 3px; background: #961a28; margin: 0 auto; border-radius: 2px; }
    .card { background: #fff; border-radius: 8px; border-top: 4px solid #961a28; box-shadow: 0 4px 16px rgba(0,0,0,0.06); padding: 20px; }
    .card-top { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; margin-bottom: 16px; }
    .card-top h2 { font-size: 16px; color: #374151; font-weight: 600; }
    .top-actions { display: flex; gap: 10px; align-items: center; }
    .btn-add { background: #961a28; color: #fff; text-decoration: none; padding: 9px 15px; border-radius: 6px; font-size: 14px; font-weight: 600; white-space: nowrap; }
    .btn-add:hover { background: #700f0f; }
    .btn-logout { background: #374151; }
    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; min-width: 780px; }
    thead th { background: #961a28; color: #fff; text-align: left; padding: 12px 14px; font-size: 14px; font-weight: 600; }
    tbody td { padding: 12px 14px; border-bottom: 1px solid #e5e7eb; font-size: 14px; color: #374151; }
    .actions { display: flex; gap: 8px; }
    .btn-edit, .btn-delete { text-decoration: none; padding: 6px 12px; border-radius: 5px; font-size: 13px; font-weight: 600; color: #fff; }
    .btn-edit { background: #2563eb; }
    .btn-delete { background: #dc2626; }
  </style>
</head>
<body>
  <div class="container">
    <div class="page-header">
      <h1>Admin Admission Management</h1>
      <div class="underline"></div>
    </div>
    <div class="card">
      <div class="card-top">
        <h2>All Submitted Student Admission Records</h2>
        <div class="top-actions">
          <a href="admission.html" class="btn-add">+ Add New Admission</a>
          <a href="admin_logout.php" class="btn-add btn-logout">Logout</a>
        </div>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>ID</th><th>Student Name</th><th>Roll Number</th><th>Email</th><th>Mobile</th><th>Course</th><th>Gender</th><th>Actions</th></tr>
          </thead>
          <tbody>
            <?php if ($result && mysqli_num_rows($result) > 0): ?>
              <?php $sn = 1; while ($row = mysqli_fetch_assoc($result)): ?>
                <tr>
                  <td><?= $sn++ ?></td>
                  <td><?= htmlspecialchars($row['student_name']) ?></td>
                  <td><?= htmlspecialchars($row['roll_number']) ?></td>
                  <td><?= htmlspecialchars($row['email']) ?></td>
                  <td><?= htmlspecialchars($row['mobile']) ?></td>
                  <td><?= htmlspecialchars($row['course']) ?></td>
                  <td><?= htmlspecialchars($row['gender']) ?></td>
                  <td>
                    <div class="actions">
                      <a class="btn-edit" href="edit_admission.php?id=<?= urlencode($row['id']) ?>">Edit</a>
                      <a class="btn-delete" href="delete_admission.php?id=<?= urlencode($row['id']) ?>" onclick="return confirm('Delete this admission record?');">Delete</a>
                    </div>
                  </td>
                </tr>
              <?php endwhile; ?>
            <?php else: ?>
              <tr><td colspan="8" style="text-align:center; padding:24px; color:#6b7280;">No admission records found.</td></tr>
            <?php endif; ?>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</body>
</html>
