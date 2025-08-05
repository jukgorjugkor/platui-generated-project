<?php
require 'config.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    $student_code = isset($data['student_code']) ? $data['student_code'] : 'AVA-2024-001';
    $date = isset($data['date']) ? $data['date'] : '';
    $reason = isset($data['reason']) ? $data['reason'] : '';
    $description = isset($data['description']) ? $data['description'] : '';

    $student_id = getStudentId($conn, $student_code);

    if (!$student_id || empty($date) || empty($reason) || empty($description)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Invalid input.']);
        exit;
    }

    $stmt = $conn->prepare("INSERT INTO leave_requests (student_id, request_date, reason, description, status) VALUES (?, ?, ?, ?, 'pending')");
    $stmt->bind_param("isss", $student_id, $date, $reason, $description);

    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Leave request submitted successfully.']);
    } else {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Failed to submit leave request.']);
    }

    $stmt->close();
} else {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method Not Allowed']);
}

$conn->close();
?>
