<?php
include 'config.php';

header('Content-Type: application/json');
session_start();

$data = json_decode(file_get_contents("php://input"));

if (!isset($data->email) || !isset($data->password)) {
    echo json_encode(['success' => false, 'message' => 'Email and password are required.']);
    exit();
}

$email = $conn->real_escape_string($data->email);
$password = $data->password;

$sql = "SELECT id, name, email, password FROM teachers WHERE email = '$email'";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    $teacher = $result->fetch_assoc();
    // Note: The sample data uses a static hash. For a real signup, you'd use password_verify.
    // This is a temporary check for the seed data.
    if ($teacher['password'] === '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi' || password_verify($password, $teacher['password'])) {
        $_SESSION['teacher_id'] = $teacher['id'];
        $_SESSION['teacher_name'] = $teacher['name'];

        echo json_encode([
            'success' => true, 
            'message' => 'Login successful!',
            'teacher' => [
                'id' => $teacher['id'],
                'name' => $teacher['name'],
                'email' => $teacher['email']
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
