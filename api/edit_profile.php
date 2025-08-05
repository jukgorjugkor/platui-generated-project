<?php
require 'config.php';

$student_code = isset($_GET['student_code']) ? $_GET['student_code'] : 'AVA-2024-001';
$student_id = getStudentId($conn, $student_code);

if (!$student_id) {
    http_response_code(404);
    echo json_encode(["error" => "Student not found"]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $stmt = $conn->prepare("SELECT name, email, phone, DATE_FORMAT(date_of_birth, '%Y-%m-%d') as date_of_birth, address, emergency_contact_name, emergency_contact_phone FROM students WHERE id = ?");
    $stmt->bind_param("i", $student_id);
    $stmt->execute();
    $profile_data = $stmt->get_result()->fetch_assoc();
    echo json_encode($profile_data);
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    $name = $data['fullName'];
    $email = $data['email'];
    $phone = $data['phone'];
    $date_of_birth = $data['dateOfBirth'];
    $address = $data['address'];
    $emergency_contact_name = $data['emergencyContactName'];
    $emergency_contact_phone = $data['emergencyContact'];

    $stmt = $conn->prepare("UPDATE students SET name = ?, email = ?, phone = ?, date_of_birth = ?, address = ?, emergency_contact_name = ?, emergency_contact_phone = ? WHERE id = ?");
    $stmt->bind_param("sssssssi", $name, $email, $phone, $date_of_birth, $address, $emergency_contact_name, $emergency_contact_phone, $student_id);

    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Profile updated successfully.']);
    } else {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Failed to update profile.']);
    }
    $stmt->close();
}

$conn->close();
?>
