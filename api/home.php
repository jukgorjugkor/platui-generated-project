<?php
require 'config.php';

$student_code = isset($_GET['student_code']) ? $_GET['student_code'] : 'AVA-2024-001';
$student_id = getStudentId($conn, $student_code);

if (!$student_id) {
    echo json_encode(["error" => "Student not found"]);
    exit;
}

// Student Info
$stmt = $conn->prepare("SELECT name, student_code, profile_photo, DATE_FORMAT(course_end_date, '%d %b %Y') as course_end_date FROM students WHERE id = ?");
$stmt->bind_param("i", $student_id);
$stmt->execute();
$student_info = $stmt->get_result()->fetch_assoc();

// Attendance
$stmt = $conn->prepare("SELECT 
    (SUM(CASE WHEN status = 'present' THEN 1 ELSE 0 END) / COUNT(*)) * 100 AS attendance_percentage,
    SUM(CASE WHEN status = 'present' THEN 1 ELSE 0 END) as present_count,
    SUM(CASE WHEN status = 'absent' THEN 1 ELSE 0 END) as absent_count
    FROM attendance WHERE student_id = ? AND MONTH(class_date) = MONTH(CURRENT_DATE())");
$stmt->bind_param("i", $student_id);
$stmt->execute();
$attendance_info = $stmt->get_result()->fetch_assoc();

// Unpaid Bills (dummy data)
$unpaid_bills = 2;

// New Ebooks (dummy data)
$new_ebooks = 3;

// Today's Schedule
$stmt = $conn->prepare("SELECT time, subject, instructor FROM schedules WHERE student_id = ? AND DAYNAME(CURRENT_DATE()) = day");
$stmt->bind_param("i", $student_id);
$stmt->execute();
$schedule_result = $stmt->get_result();
$todays_schedule = [];
while($row = $schedule_result->fetch_assoc()) {
    $todays_schedule[] = $row;
}


$response = [
    "name" => $student_info['name'],
    "studentCode" => $student_info['student_code'],
    "profilePhoto" => $student_info['profile_photo'],
    "attendance" => round($attendance_info['attendance_percentage']),
    "present" => (int)$attendance_info['present_count'],
    "absent" => (int)$attendance_info['absent_count'],
    "unpaidBills" => $unpaid_bills,
    "courseEndDate" => $student_info['course_end_date'],
    "newEbooks" => $new_ebooks,
    "todaysSchedule" => $todays_schedule
];

echo json_encode($response);

$conn->close();
?>
