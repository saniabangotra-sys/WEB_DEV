<?php
require "db.php";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $email    = strtolower(trim($_POST["email"] ?? ""));
    $password = $_POST["password"] ?? "";

    // Built-in Demo Admin Account (also works seamlessly with PHP session)
    if ($email === "admin@shopkart.com" && $password === "admin123") {
        $_SESSION["user_id"]    = 0;
        $_SESSION["user_name"]  = "ShopKart Admin";
        $_SESSION["user_email"] = $email;
        $_SESSION["user_phone"] = "9876543210";
        $_SESSION["user_role"]  = "admin";

        $qs = http_build_query([
            "login" => "1",
            "name"  => "ShopKart Admin",
            "email" => $email,
            "phone" => "9876543210",
            "role"  => "admin"
        ]);
        header("Location: admin.html?" . $qs);
        exit;
    }

    $stmt = mysqli_prepare($conn, "SELECT id, name, email, phone, password_hash, role FROM users WHERE email = ? LIMIT 1");
    mysqli_stmt_bind_param($stmt, "s", $email);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);
    $user = mysqli_fetch_assoc($result);

    if ($user && password_verify($password, $user["password_hash"])) {
        $_SESSION["user_id"]    = $user["id"];
        $_SESSION["user_name"]  = $user["name"];
        $_SESSION["user_email"] = $user["email"];
        $_SESSION["user_phone"] = $user["phone"];
        $_SESSION["user_role"]  = $user["role"];

        $qs = http_build_query([
            "login" => "1",
            "name"  => $user["name"],
            "email" => $user["email"],
            "phone" => $user["phone"],
            "role"  => $user["role"]
        ]);

        if ($user["role"] === "admin") {
            header("Location: admin.html?" . $qs);
        } else {
            header("Location: orders.html?" . $qs);
        }
        exit;
    } else {
        header("Location: login.html?error=" . urlencode("Invalid email or password."));
        exit;
    }
}
?>
