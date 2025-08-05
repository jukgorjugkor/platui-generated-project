<?php
require 'config.php';

$ebook_id = isset($_GET['id']) ? (int)$_GET['id'] : 0;

if ($ebook_id === 0) {
    http_response_code(400);
    echo json_encode(["error" => "Ebook ID is required"]);
    exit;
}

$stmt = $conn->prepare("SELECT id, title, author, cover_image, category, description, content, release_date FROM ebooks WHERE id = ?");
$stmt->bind_param("i", $ebook_id);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    echo json_encode($result->fetch_assoc());
} else {
    http_response_code(404);
    echo json_encode(["error" => "Ebook not found"]);
}

$conn->close();
?>
