<?php
include 'config.php';

header('Content-Type: application/json');

$data = json_decode(file_get_contents("php://input"));

if (!isset($data->name) || !isset($data->email) || !isset($data->password)) {
    echo json_encode(['success' => false, 'message' => 'Name, email, and password are required.']);
    exit();
}

$name = $conn->real_escape_string($data->name);
$email = $conn->real_escape_string($data->email);
$password = $data->password;

// Check if email already exists
$sql_check = "SELECT id FROM teachers WHERE email = '$email'";
$result_check = $conn->query($sql_check);
if ($result_check->num_rows > 0) {
    echo json_encode(['success' => false, 'message' => 'Email already registered.']);
    $conn->close();
    exit();
}

$hashed_password = password_hash($password, PASSWORD_DEFAULT);

$sql = "INSERT INTO teachers (name, email, password) VALUES ('$name', '$email', '$hashed_password')";

if ($conn->query($sql) === TRUE) {
    echo json_encode(['success' => true, 'message' => 'Teacher registration successful!']);
} else {
    echo json_encode(['success' => false, 'message' => 'Error: ' . $conn->error]);
}

$conn->close();
?>
