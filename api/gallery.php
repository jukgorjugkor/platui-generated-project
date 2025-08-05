<?php
include 'config.php';

header('Content-Type: application/json');

// For now, we use a fixed student_id. In a real app, this would come from the session.
session_start();
$student_id = $_SESSION['student_id'] ?? 1; 

// Fetch gallery items from the attendance table
$sql = "SELECT 
            a.id, 
            a.class_date, 
            a.subject, 
            a.media_url, 
            a.teacher_notes, 
            t.name as teacher_name 
        FROM attendance a
        LEFT JOIN teachers t ON a.recorded_by_teacher_id = t.id
        WHERE a.student_id = ? AND a.media_url IS NOT NULL
        ORDER BY a.class_date DESC, a.id DESC";

$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $student_id);
$stmt->execute();
$result = $stmt->get_result();

$gallery_items = [];
while ($row = $result->fetch_assoc()) {
    $gallery_items[] = $row;
}

echo json_encode(['success' => true, 'gallery' => $gallery_items]);

$stmt->close();
$conn->close();
?>
