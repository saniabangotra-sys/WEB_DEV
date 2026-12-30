<?php
require "db.php";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $userId  = isset($_SESSION["user_id"]) ? (int)$_SESSION["user_id"] : 0;
    $code    = "ORD" . substr((string)time(), -6) . rand(10, 99);
    $name    = trim($_POST["customer_name"] ?? "Customer");
    $phone   = trim($_POST["phone"] ?? "0000000000");
    $email   = strtolower(trim($_POST["email"] ?? "guest@shopkart.local"));
    $street  = trim($_POST["address"] ?? "");
    $city    = trim($_POST["city"] ?? "");
    $pincode = trim($_POST["pincode"] ?? "");
    $address = trim($street . ", " . $city . " - " . $pincode);
    $payment = trim($_POST["payment_method"] ?? "COD");
    $total   = (int)($_POST["total_amount"] ?? 0);

    if ($userId <= 0) {
        // Look up user by email or create a customer record so FK user_id always succeeds
        $uCheck = mysqli_prepare($conn, "SELECT id FROM users WHERE email = ? LIMIT 1");
        mysqli_stmt_bind_param($uCheck, "s", $email);
        mysqli_stmt_execute($uCheck);
        $uRes = mysqli_stmt_get_result($uCheck);
        $uRow = mysqli_fetch_assoc($uRes);
        if ($uRow) {
            $userId = (int)$uRow["id"];
        } else {
            $hash = password_hash("shopkart123", PASSWORD_DEFAULT);
            $uIns = mysqli_prepare($conn, "INSERT INTO users (name, email, phone, password_hash, role) VALUES (?, ?, ?, ?, 'customer')");
            mysqli_stmt_bind_param($uIns, "ssss", $name, $email, $phone, $hash);
            mysqli_stmt_execute($uIns);
            $userId = (int)mysqli_insert_id($conn);
        }
    }

    $stmt = mysqli_prepare(
        $conn,
        "INSERT INTO orders (order_code, user_id, customer_name, phone, email, address, payment_method, total_amount) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
    );
    mysqli_stmt_bind_param($stmt, "sisssssi", $code, $userId, $name, $phone, $email, $address, $payment, $total);

    if (mysqli_stmt_execute($stmt)) {
        header("Location: orders.html?order=" . urlencode($code));
        exit;
    } else {
        die("Could not save order: " . mysqli_error($conn));
    }
}
?>
