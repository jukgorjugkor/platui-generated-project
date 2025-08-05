<?php
require 'config.php';

$student_code = isset($_GET['student_code']) ? $_GET['student_code'] : 'AVA-2024-001';
$student_id = getStudentId($conn, $student_code);

if (!$student_id) {
    echo json_encode(["error" => "Student not found"]);
    exit;
}

// Student Profile
$stmt = $conn->prepare("SELECT name, student_code, email, phone, profile_photo, DATE_FORMAT(start_date, '%Y-%m-%d') as start_date, duration, modules_completed, assignments_done, total_modules FROM students WHERE id = ?");
$stmt->bind_param("i", $student_id);
$stmt->execute();
$student_profile = $stmt->get_result()->fetch_assoc();

// Schedule
$stmt = $conn->prepare("SELECT day, time, subject, instructor FROM schedules WHERE student_id = ?");
$stmt->bind_param("i", $student_id);
$stmt->execute();
$schedule_result = $stmt->get_result();
$my_schedule = [];
while($row = $schedule_result->fetch_assoc()) {
    $my_schedule[] = $row;
}

// Attendance count
$stmt = $conn->prepare("SELECT COUNT(*) as attended_classes FROM attendance WHERE student_id = ? AND status = 'present'");
$stmt->bind_param("i", $student_id);
$stmt->execute();
$attended_classes = $stmt->get_result()->fetch_assoc()['attended_classes'];


$response = [
    "studentProfile" => $student_profile,
    "mySchedule" => $my_schedule,
    "courseProgress" => [
        "completion" => round(($student_profile['modules_completed'] / $student_profile['total_modules']) * 100),
        "classesAttended" => (int)$attended_classes,
        "modulesCompleted" => (int)$student_profile['modules_completed'],
        "assignmentsDone" => (int)$student_profile['assignments_done']
    ]
];

echo json_encode($response);

$conn->close();
?>
