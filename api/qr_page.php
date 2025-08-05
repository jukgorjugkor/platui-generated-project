<?php
require 'config.php';

$student_code = isset($_GET['student_code']) ? $_GET['student_code'] : 'AVA-2024-001';
$student_id = getStudentId($conn, $student_code);

if (!$student_id) {
    echo json_encode(["error" => "Student not found"]);
    exit;
}

// Student Code
$studentCode = $student_code;

// Schedule
$stmt = $conn->prepare("SELECT day, time, subject, instructor FROM schedules WHERE student_id = ? ORDER BY FIELD(day, 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday')");
$stmt->bind_param("i", $student_id);
$stmt->execute();
$schedule_result = $stmt->get_result();
$mySchedule = [];
while($row = $schedule_result->fetch_assoc()) {
    $mySchedule[] = $row;
}

// Leave History
$stmt = $conn->prepare("SELECT id, DATE_FORMAT(request_date, '%Y-%m-%d') as date, reason, status, description FROM leave_requests WHERE student_id = ? ORDER BY request_date DESC");
$stmt->bind_param("i", $student_id);
$stmt->execute();
$leave_result = $stmt->get_result();
$leaveHistory = [];
while($row = $leave_result->fetch_assoc()) {
    $leaveHistory[] = $row;
}

$response = [
    "studentCode" => $studentCode,
    "mySchedule" => $mySchedule,
    "leaveHistory" => $leaveHistory
];

echo json_encode($response);

$conn->close();
?>
