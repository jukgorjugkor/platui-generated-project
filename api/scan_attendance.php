<?php
include 'config.php';

header('Content-Type: application/json');

// Check if it's a POST request
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Invalid request method.']);
    exit();
}

// --- Parameters ---
$student_code = $_POST['student_code'] ?? null;
$teacher_id = $_POST['teacher_id'] ?? 1; // Default to teacher 1 if not provided
$teacher_notes = $_POST['teacher_notes'] ?? '';
$subject = $_POST['subject'] ?? 'Vocal Practice';

// --- Validation ---
if (!$student_code) {
    echo json_encode(['success' => false, 'message' => 'Student code is required.']);
    exit();
}

// --- File Upload Handling ---
$media_url = null;
if (isset($_FILES['media']) && $_FILES['media']['error'] == 0) {
    $upload_dir = '../public/lovable-uploads/gallery/';
    if (!is_dir($upload_dir)) {
        mkdir($upload_dir, 0777, true);
    }
    
    $file_extension = pathinfo($_FILES['media']['name'], PATHINFO_EXTENSION);
    $safe_filename = uniqid('media_', true) . '.' . $file_extension;
    $upload_path = $upload_dir . $safe_filename;

    if (move_uploaded_file($_FILES['media']['tmp_name'], $upload_path)) {
        // Store relative path for web access
        $media_url = '/lovable-uploads/gallery/' . $safe_filename;
    } else {
        echo json_encode(['success' => false, 'message' => 'Failed to upload media file.']);
        exit();
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Media file is required.']);
    exit();
}

// --- Database Interaction ---
// 1. Find student_id from student_code
$stmt = $conn->prepare("SELECT id FROM students WHERE student_code = ?");
$stmt->bind_param("s", $student_code);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    echo json_encode(['success' => false, 'message' => 'Student not found.']);
    $stmt->close();
    $conn->close();
    exit();
}
$student = $result->fetch_assoc();
$student_id = $student['id'];
$stmt->close();

// 2. Insert new attendance record
$class_date = date('Y-m-d');
$time = date('H:i:s');
$status = 'present';

$stmt = $conn->prepare("INSERT INTO attendance (student_id, class_date, subject, status, time, media_url, teacher_notes, recorded_by_teacher_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
$stmt->bind_param("issssssi", $student_id, $class_date, $subject, $status, $time, $media_url, $teacher_notes, $teacher_id);

if ($stmt->execute()) {
    echo json_encode(['success' => true, 'message' => 'Attendance recorded successfully.']);
} else {
    echo json_encode(['success' => false, 'message' => 'Database error: ' . $stmt->error]);
}

$stmt->close();
$conn->close();
?>
