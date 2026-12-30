<?php
session_start();
if (!empty($_SESSION['admin_logged_in']) && $_SESSION['admin_logged_in'] === true) {
    header("Location: admin_admissions.php");
    exit;
}
$ADMIN_USER = "admin";
$ADMIN_HASH = '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi';
$error = "";
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $username = trim($_POST["username"] ?? "");
    $password = $_POST["password"] ?? "";
    if ($username === $ADMIN_USER && password_verify($password, $ADMIN_HASH)) {
        session_regenerate_id(true);
        $_SESSION["admin_logged_in"] = true;
        $_SESSION["admin_user"] = $username;
        header("Location: admin_admissions.php");
        exit;
    } else {
        $error = "Invalid admin username or password.";
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Admin Sign In - GCET Jammu</title>
  <style>
    * { box-sizing: border-box; font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif; }
    body { margin: 0; min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; background: #f4f6f9; color: #1f2937; padding: 20px; }
    .brand-head { text-align: center; margin-bottom: 18px; }
    .brand-head h2 { margin: 0; font-size: 16px; color: #111827; }
    .brand-head p { margin: 2px 0 0; font-size: 12px; color: #6b7280; }
    .auth-box { width: 100%; max-width: 400px; background: #fff; padding: 30px; border-radius: 8px; border-top: 4px solid #961a28; box-shadow: 0 6px 20px rgba(0,0,0,0.08); }
    .auth-box h1 { margin: 0 0 6px; font-size: 22px; color: #961a28; text-align: center; }
    .auth-box p.sub { margin: 0 0 18px; font-size: 13px; color: #6b7280; text-align: center; }
    .auth-box label { display: block; font-size: 13px; font-weight: 600; margin-bottom: 6px; }
    .auth-box input { width: 100%; padding: 10px 12px; margin-bottom: 14px; border: 1px solid #d1d5db; border-radius: 6px; font-size: 14px; }
    .auth-box button { width: 100%; padding: 11px; border: 0; border-radius: 6px; background: #961a28; color: #fff; font-size: 14px; font-weight: 600; cursor: pointer; }
    .auth-box button:hover { background: #700f0f; }
    .err { background: #fef2f2; color: #b91c1c; border: 1px solid #fecaca; padding: 10px; border-radius: 6px; font-size: 13px; margin-bottom: 14px; }
    .links { margin-top: 14px; font-size: 13px; text-align: center; }
    .links a { color: #961a28; text-decoration: none; font-weight: 600; }
    .foot { margin-top: 16px; font-size: 11.5px; color: #6b7280; }
  </style>
</head>
<body>
  <div class="brand-head">
    <h2>GOVT. COLLEGE OF ENGINEERING AND TECHNOLOGY, JAMMU</h2>
    <p>(Autonomous College, Chak Bhalwal)</p>
  </div>
  <div class="auth-box">
    <h1>Admin Sign In</h1>
    <p class="sub">GCET Jammu Admission Management</p>
    <?php if ($error !== ""): ?><div class="err"><?= htmlspecialchars($error) ?></div><?php endif; ?>
    <form method="POST" action="admin_login.php">
      <label for="username">Username</label>
      <input id="username" name="username" type="text" required autocomplete="username" />
      <label for="password">Password</label>
      <input id="password" name="password" type="password" required autocomplete="current-password" />
      <button type="submit">Sign In</button>
    </form>
    <div class="links"><a href="index.html">&larr; Back to Home</a> &middot; <a href="admission.html">Admission Form</a></div>
  </div>
  <div class="foot">&copy; 2026 GCET Jammu &middot; Lab Project Admin Portal</div>
</body>
</html>
