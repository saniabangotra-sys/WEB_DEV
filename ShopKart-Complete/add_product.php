<?php
require "db.php";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $name        = trim($_POST["name"] ?? "");
    $brand       = trim($_POST["brand"] ?? "ShopKart");
    $category    = trim($_POST["category"] ?? "Fashion");
    $price       = (int)($_POST["price"] ?? 0);
    $oldPrice    = (int)round($price * 1.25);
    $stock       = (int)($_POST["stock"] ?? 10);
    $rating      = 4.5;
    $tag         = "New";
    $image       = "images/product-01.jpg";
    $description = trim($_POST["description"] ?? "");

    if ($name === "" || $price <= 0) {
        header("Location: admin.html?error=" . urlencode("Please enter a valid product name and price."));
        exit;
    }

    $stmt = mysqli_prepare(
        $conn,
        "INSERT INTO products (name, brand, category, price, old_price, stock, rating, tag, image, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
    );
    mysqli_stmt_bind_param($stmt, "sssiiidsss", $name, $brand, $category, $price, $oldPrice, $stock, $rating, $tag, $image, $description);

    if (mysqli_stmt_execute($stmt)) {
        header("Location: admin.html?added=1");
        exit;
    } else {
        die("Could not add product: " . mysqli_error($conn));
    }
}
?>
