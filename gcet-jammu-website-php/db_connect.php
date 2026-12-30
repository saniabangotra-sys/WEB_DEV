<?php
require_once __DIR__ . "/config/db_config.php";
$port = isset($DB_PORT) ? (int)$DB_PORT : 3306;
$conn = mysqli_connect($DB_HOST, $DB_USER, $DB_PASS, $DB_NAME, $port);
if (!$conn) {
    die("Database connection failed: " . mysqli_connect_error());
}
mysqli_set_charset($conn, "utf8mb4");
?>
