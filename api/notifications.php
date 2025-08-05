<?php
require 'config.php';

$student_code = isset($_GET['student_code']) ? $_GET['student_code'] : 'AVA-2024-001';
$student_id = getStudentId($conn, $student_code);

if (!$student_id) {
    echo json_encode(["error" => "Student not found"]);
    exit;
}

$stmt = $conn->prepare("SELECT id, title, message, type, is_read, DATE_FORMAT(created_at, '%d %b %Y, %H:%i') as created_at FROM notifications WHERE student_id = ? ORDER BY created_at DESC");
$stmt->bind_param("i", $student_id);
$stmt->execute();
$result = $stmt->get_result();

$notifications = [];
while($row = $result->fetch_assoc()) {
    $notifications[] = $row;
}

echo json_encode($notifications);

$conn->close();
?>
