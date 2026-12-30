<?php
require "db.php";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $name     = trim($_POST["name"] ?? "");
    $email    = strtolower(trim($_POST["email"] ?? ""));
    $phone    = trim($_POST["phone"] ?? "");
    $password = $_POST["password"] ?? "";

    if (strlen($name) < 2 || !filter_var($email, FILTER_VALIDATE_EMAIL) || !preg_match('/^\d{10}$/', $phone) || strlen($password) < 4) {
        header("Location: login.html?error=" . urlencode("Please enter valid name, email, 10-digit phone, and password (min 4 chars)."));
        exit;
    }

    $check = mysqli_prepare($conn, "SELECT id FROM users WHERE email = ? LIMIT 1");
    mysqli_stmt_bind_param($check, "s", $email);
    mysqli_stmt_execute($check);
    mysqli_stmt_store_result($check);

    if (mysqli_stmt_num_rows($check) > 0) {
        header("Location: login.html?error=" . urlencode("This email is already registered. Please sign in."));
        exit;
    }

    $hash = password_hash($password, PASSWORD_DEFAULT);

    $stmt = mysqli_prepare($conn, "INSERT INTO users (name, email, phone, password_hash, role) VALUES (?, ?, ?, ?, 'customer')");
    mysqli_stmt_bind_param($stmt, "ssss", $name, $email, $phone, $hash);

    if (mysqli_stmt_execute($stmt)) {
        $_SESSION["user_id"]    = mysqli_insert_id($conn);
        $_SESSION["user_name"]  = $name;
        $_SESSION["user_email"] = $email;
        $_SESSION["user_phone"] = $phone;
        $_SESSION["user_role"]  = "customer";

        $qs = http_build_query([
            "registered" => "1",
            "name"  => $name,
            "email" => $email,
            "phone" => $phone,
            "role"  => "customer"
        ]);
        header("Location: index.html?" . $qs);
        exit;
    } else {
        die("Could not register user: " . mysqli_error($conn));
    }
}
?>
