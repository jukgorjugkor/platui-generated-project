<?php
require 'config.php';

$query = "SELECT id, title, author, cover_image, category, release_date FROM ebooks ORDER BY release_date DESC";
$result = $conn->query($query);

$ebooks = [];
while($row = $result->fetch_assoc()) {
    $ebooks[] = $row;
}

echo json_encode($ebooks);

$conn->close();
?>
