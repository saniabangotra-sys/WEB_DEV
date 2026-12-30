<?php
require "db.php";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $name    = trim($_POST["name"] ?? "");
    $email   = trim($_POST["email"] ?? "");
    $subject = trim($_POST["subject"] ?? "");
    $message = trim($_POST["message"] ?? "");

    if ($name === "" || !filter_var($email, FILTER_VALIDATE_EMAIL) || $message === "") {
        header("Location: contact.html?error=" . urlencode("Please fill all contact fields properly."));
        exit;
    }

    $stmt = mysqli_prepare($conn, "INSERT INTO messages (name, email, subject, message) VALUES (?, ?, ?, ?)");
    mysqli_stmt_bind_param($stmt, "ssss", $name, $email, $subject, $message);

    if (mysqli_stmt_execute($stmt)) {
        header("Location: contact.html?sent=1");
        exit;
    } else {
        die("Could not save message: " . mysqli_error($conn));
    }
}
?>
