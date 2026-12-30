<?php
require_once __DIR__ . "/admin_auth.php";
require_once __DIR__ . "/db_connect.php";
$id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
if ($id <= 0) { header("Location: admin_admissions.php"); exit; }
$error = "";
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $student_name = trim($_POST["student_name"] ?? "");
    $roll_number  = trim($_POST["roll_number"] ?? "");
    $email        = trim($_POST["email"] ?? "");
    $mobile       = trim($_POST["mobile"] ?? "");
    $course       = trim($_POST["course"] ?? "");
    $gender       = trim($_POST["gender"] ?? "");
    if ($student_name === "" || !filter_var($email, FILTER_VALIDATE_EMAIL) || !preg_match('/^[0-9]{10}$/', $mobile)) {
        $error = "Please enter valid student details.";
    } else {
        $stmt = mysqli_prepare($conn, "UPDATE admissions SET student_name=?, roll_number=?, email=?, mobile=?, course=?, gender=? WHERE id=?");
        mysqli_stmt_bind_param($stmt, "ssssssi", $student_name, $roll_number, $email, $mobile, $course, $gender, $id);
        mysqli_stmt_execute($stmt);
        mysqli_stmt_close($stmt);
        header("Location: admin_admissions.php");
        exit;
    }
}
$stmt = mysqli_prepare($conn, "SELECT * FROM admissions WHERE id = ?");
mysqli_stmt_bind_param($stmt, "i", $id);
mysqli_stmt_execute($stmt);
$row = mysqli_fetch_assoc(mysqli_stmt_get_result($stmt));
mysqli_stmt_close($stmt);
if (!$row) { header("Location: admin_admissions.php"); exit; }
?>
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8" /><title>Edit Admission - GCET Jammu</title><link rel="stylesheet" href="css/style.css" /></head>
<body>
  <main style="max-width:600px; margin:36px auto; background:#fff; padding:26px; border-radius:10px; box-shadow:0 4px 16px rgba(0,0,0,0.06);">
    <h1 style="color:#961a28; margin-bottom:14px;">Edit Admission Record #<?= htmlspecialchars($row['id']) ?></h1>
    <?php if ($error !== ""): ?><p style="color:#b91c1c;"><?= htmlspecialchars($error) ?></p><?php endif; ?>
    <form method="POST" action="edit_admission.php?id=<?= urlencode($row['id']) ?>">
      <div class="form-group"><label>Student Name</label><input type="text" name="student_name" required value="<?= htmlspecialchars($row['student_name']) ?>" /></div>
      <div class="form-group"><label>Roll Number</label><input type="text" name="roll_number" required value="<?= htmlspecialchars($row['roll_number']) ?>" /></div>
      <div class="form-group"><label>Email</label><input type="email" name="email" required value="<?= htmlspecialchars($row['email']) ?>" /></div>
      <div class="form-group"><label>Mobile</label><input type="tel" name="mobile" pattern="[0-9]{10}" maxlength="10" required value="<?= htmlspecialchars($row['mobile']) ?>" /></div>
      <div class="form-group"><label>Course</label><input type="text" name="course" required value="<?= htmlspecialchars($row['course']) ?>" /></div>
      <div class="form-group"><label>Gender</label><input type="text" name="gender" required value="<?= htmlspecialchars($row['gender']) ?>" /></div>
      <div class="form-actions"><button type="submit" class="btn-submit">Update Record</button><a href="admin_admissions.php" class="btn-reset" style="text-decoration:none;">Cancel</a></div>
    </form>
  </main>
</body>
</html>
