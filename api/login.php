<?php
include 'config.php';

header('Content-Type: application/json');

// Get the posted data.
$data = json_decode(file_get_contents("php://input"));

if (!isset($data->email) || !isset($data->password)) {
    echo json_encode(['success' => false, 'message' => 'Email and password are required.']);
    exit();
}

$email = $conn->real_escape_string($data->email);
$password = $data->password;

$sql = "SELECT id, name, email, password FROM students WHERE email = '$email'";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    $user = $result->fetch_assoc();
    if (password_verify($password, $user['password'])) {
        // For now, we just return success. In a real app, you'd start a session.
        // Storing user ID in session for other API calls
        session_start();
        $_SESSION['student_id'] = $user['id'];
        $_SESSION['student_name'] = $user['name'];

        echo json_encode([
            'success' => true, 
            'message' => 'Login successful!',
            'user' => [
                'id' => $user['id'],
                'name' => $user['name'],
                'email' => $user['email']
            ]
        ]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Invalid email or password.']);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid email or password.']);
}

$conn->close();
?>
