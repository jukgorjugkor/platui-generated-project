<?php
require 'config.php';

$student_code = isset($_GET['student_code']) ? $_GET['student_code'] : 'AVA-2024-001';
$student_id = getStudentId($conn, $student_code);

if (!$student_id) {
    echo json_encode(["error" => "Student not found"]);
    exit;
}

// Overall Attendance
$stmt = $conn->prepare("SELECT 
    COUNT(*) as total_classes,
    SUM(CASE WHEN status = 'present' THEN 1 ELSE 0 END) as present,
    SUM(CASE WHEN status = 'absent' THEN 1 ELSE 0 END) as absent
    FROM attendance WHERE student_id = ?");
$stmt->bind_param("i", $student_id);
$stmt->execute();
$result = $stmt->get_result()->fetch_assoc();

$totalClasses = (int)$result['total_classes'];
$present = (int)$result['present'];
$absent = (int)$result['absent'];
$percentage = $totalClasses > 0 ? round(($present / $totalClasses) * 100) : 0;

$attendanceData = [
    "totalClasses" => $totalClasses,
    "present" => $present,
    "absent" => $absent,
    "percentage" => $percentage,
    "lastUpdated" => "Today, " . date("H:i")
];

// Monthly Breakdown
$stmt = $conn->prepare("SELECT 
    DATE_FORMAT(class_date, '%M') as month,
    SUM(CASE WHEN status = 'present' THEN 1 ELSE 0 END) as present,
    SUM(CASE WHEN status = 'absent' THEN 1 ELSE 0 END) as absent
    FROM attendance 
    WHERE student_id = ?
    GROUP BY DATE_FORMAT(class_date, '%Y-%m')
    ORDER BY DATE_FORMAT(class_date, '%Y-%m') DESC
    LIMIT 3");
$stmt->bind_param("i", $student_id);
$stmt->execute();
$monthly_result = $stmt->get_result();
$monthlyData = [];
while($row = $monthly_result->fetch_assoc()) {
    $total = $row['present'] + $row['absent'];
    $monthlyData[] = [
        "month" => $row['month'],
        "present" => (int)$row['present'],
        "absent" => (int)$row['absent'],
        "percentage" => $total > 0 ? round(($row['present'] / $total) * 100) : 0
    ];
}

// Recent Attendance
$stmt = $conn->prepare("SELECT DATE_FORMAT(class_date, '%Y-%m-%d') as date, subject, status, TIME_FORMAT(time, '%H:%i') as time FROM attendance WHERE student_id = ? ORDER BY class_date DESC, time DESC LIMIT 5");
$stmt->bind_param("i", $student_id);
$stmt->execute();
$recent_result = $stmt->get_result();
$recentAttendance = [];
while($row = $recent_result->fetch_assoc()) {
    $recentAttendance[] = $row;
}

$response = [
    "attendanceData" => $attendanceData,
    "monthlyData" => $monthlyData,
    "recentAttendance" => $recentAttendance
];

echo json_encode($response);

$conn->close();
?>
