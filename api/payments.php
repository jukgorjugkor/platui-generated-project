<?php
require 'config.php';

$student_code = isset($_GET['student_code']) ? $_GET['student_code'] : 'AVA-2024-001';
$student_id = getStudentId($conn, $student_code);

if (!$student_id) {
    echo json_encode(["error" => "Student not found"]);
    exit;
}

$stmt = $conn->prepare("SELECT invoice_id, description, amount, DATE_FORMAT(due_date, '%d %b %Y') as due_date, status, DATE_FORMAT(payment_date, '%d %b %Y') as payment_date FROM payments WHERE student_id = ? ORDER BY due_date DESC");
$stmt->bind_param("i", $student_id);
$stmt->execute();
$result = $stmt->get_result();

$payments = [];
while($row = $result->fetch_assoc()) {
    $payments[] = $row;
}

echo json_encode($payments);

$conn->close();
?>
