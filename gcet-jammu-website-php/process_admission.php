<?php
require_once __DIR__ . "/db_connect.php";
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: admission.html");
    exit;
}
$student_name = trim($_POST["fullname"] ?? $_POST["student_name"] ?? "");
$roll_number  = trim($_POST["roll_number"] ?? "N/A");
$email        = trim($_POST["email"] ?? "");
$mobile       = trim($_POST["mobile"] ?? "");
$course       = trim($_POST["course"] ?? "");
$gender       = trim($_POST["gender"] ?? "");

$errors = [];
if ($student_name === "") $errors[] = "Full name is required.";
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = "Please enter a valid email address.";
if (!preg_match('/^[0-9]{10}$/', $mobile)) $errors[] = "Mobile number must be 10 digits.";
if ($course === "") $errors[] = "Please select a course.";
if ($gender === "") $errors[] = "Please select a gender.";

$inserted = false;
if (empty($errors)) {
    $stmt = mysqli_prepare($conn, "INSERT INTO admissions (student_name, roll_number, email, mobile, course, gender) VALUES (?, ?, ?, ?, ?, ?)");
    mysqli_stmt_bind_param($stmt, "ssssss", $student_name, $roll_number, $email, $mobile, $course, $gender);
    if (mysqli_stmt_execute($stmt)) $inserted = true;
    else $errors[] = "Database insert error: " . mysqli_stmt_error($stmt);
    mysqli_stmt_close($stmt);
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Admission Status - GCET Jammu</title>
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
  <main class="container" style="max-width:720px; margin:40px auto; padding:24px; background:#fff; border-radius:10px; box-shadow:0 4px 16px rgba(0,0,0,0.06);">
    <?php if ($inserted): ?>
      <h1 style="color:#166534; margin-bottom:10px;">Admission Submitted Successfully</h1>
      <p style="margin-bottom:16px;">Your application has been recorded in <code>college_db.admissions</code>.</p>
      <table style="width:100%; border-collapse:collapse; margin-bottom:20px;">
        <tr><th style="text-align:left; padding:8px; border-bottom:1px solid #e5e7eb;">Student Name</th><td style="padding:8px; border-bottom:1px solid #e5e7eb;"><?= htmlspecialchars($student_name) ?></td></tr>
        <tr><th style="text-align:left; padding:8px; border-bottom:1px solid #e5e7eb;">Email</th><td style="padding:8px; border-bottom:1px solid #e5e7eb;"><?= htmlspecialchars($email) ?></td></tr>
        <tr><th style="text-align:left; padding:8px; border-bottom:1px solid #e5e7eb;">Mobile</th><td style="padding:8px; border-bottom:1px solid #e5e7eb;"><?= htmlspecialchars($mobile) ?></td></tr>
        <tr><th style="text-align:left; padding:8px; border-bottom:1px solid #e5e7eb;">Course</th><td style="padding:8px; border-bottom:1px solid #e5e7eb;"><?= htmlspecialchars($course) ?></td></tr>
        <tr><th style="text-align:left; padding:8px; border-bottom:1px solid #e5e7eb;">Gender</th><td style="padding:8px; border-bottom:1px solid #e5e7eb;"><?= htmlspecialchars($gender) ?></td></tr>
      </table>
    <?php else: ?>
      <h1 style="color:#b91c1c; margin-bottom:10px;">Submission Error</h1>
      <ul style="color:#b91c1c; margin:0 0 20px 20px;">
        <?php foreach ($errors as $err): ?><li><?= htmlspecialchars($err) ?></li><?php endforeach; ?>
      </ul>
    <?php endif; ?>
    <div style="display:flex; gap:10px; flex-wrap:wrap;">
      <a href="admission.html" class="btn-submit" style="text-decoration:none;">Back to Admission Form</a>
      <a href="index.html" class="btn-reset" style="text-decoration:none;">Back to Home</a>
    </div>
  </main>
</body>
</html>
