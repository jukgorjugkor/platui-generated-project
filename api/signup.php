<?php
include 'config.php';

header('Content-Type: application/json');

$data = json_decode(file_get_contents("php://input"));

if (!isset($data->fullName) || !isset($data->email) || !isset($data->phone) || !isset($data->password)) {
    echo json_encode(['success' => false, 'message' => 'All fields are required.']);
    exit();
}

$name = $conn->real_escape_string($data->fullName);
$email = $conn->real_escape_string($data->email);
$phone = $conn->real_escape_string($data->phone);
$password = $data->password;

// Check if email already exists
$sql_check = "SELECT id FROM students WHERE email = '$email'";
$result_check = $conn->query($sql_check);
if ($result_check->num_rows > 0) {
    echo json_encode(['success' => false, 'message' => 'Email already registered.']);
    $conn->close();
    exit();
}

$hashed_password = password_hash($password, PASSWORD_DEFAULT);
$student_code = 'AVA-' . date('Y') . '-' . rand(100, 999);
$start_date = date('Y-m-d');
$course_end_date = date('Y-m-d', strtotime('+1 year'));
$duration = '12 months';

$sql = "INSERT INTO students (student_code, name, email, password, phone, start_date, duration, course_end_date) 
        VALUES ('$student_code', '$name', '$email', '$hashed_password', '$phone', '$start_date', '$duration', '$course_end_date')";

if ($conn->query($sql) === TRUE) {
    echo json_encode(['success' => true, 'message' => 'Registration successful!']);
} else {
    echo json_encode(['success' => false, 'message' => 'Error: ' . $conn->error]);
}

$conn->close();
?>
