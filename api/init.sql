-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jul 28, 2024 at 02:00 PM
-- Server version: 10.4.28-MariaDB
-- PHP Version: 8.2.4

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

--
-- Database: `vocal_app_db`
--
CREATE DATABASE IF NOT EXISTS `vocal_app_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `vocal_app_db`;

-- --------------------------------------------------------

--
-- Table structure for table `teachers`
--

CREATE TABLE `teachers` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `teachers`
--

INSERT INTO `teachers` (`id`, `name`, `email`, `password`) VALUES
(1, 'Mr. David', 'david.teacher@email.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'),
(2, 'Ms. Anastasya', 'anastasya.teacher@email.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi');

-- --------------------------------------------------------

--
-- Table structure for table `students`
--

CREATE TABLE `students` (
  `id` int(11) NOT NULL,
  `student_code` varchar(20) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `profile_photo` varchar(255) DEFAULT 'assets/student-avatar.png',
  `start_date` date NOT NULL,
  `duration` varchar(50) NOT NULL,
  `course_end_date` date NOT NULL,
  `date_of_birth` date DEFAULT NULL,
  `address` text DEFAULT NULL,
  `emergency_contact_name` varchar(100) DEFAULT NULL,
  `emergency_contact_phone` varchar(20) DEFAULT NULL,
  `modules_completed` int(11) DEFAULT 0,
  `assignments_done` int(11) DEFAULT 0,
  `total_modules` int(11) DEFAULT 12
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `students`
--

INSERT INTO `students` (`id`, `student_code`, `name`, `email`, `password`, `phone`, `profile_photo`, `start_date`, `duration`, `course_end_date`, `date_of_birth`, `address`, `emergency_contact_name`, `emergency_contact_phone`, `modules_completed`, `assignments_done`, `total_modules`) VALUES
(1, 'AVA-2024-001', 'Sarah Wijaya', 'sarah.wijaya@email.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '+62 812-3456-7890', 'assets/student-avatar.png', '2023-09-15', '12 months', '2024-09-15', '1998-05-15', 'Jl. Sudirman No. 123, Jakarta Selatan', 'Budi Wijaya (Father)', '+62 811-2233-4455', 8, 4, 12);

-- --------------------------------------------------------

--
-- Table structure for table `attendance`
--

CREATE TABLE `attendance` (
  `id` int(11) NOT NULL,
  `student_id` int(11) NOT NULL,
  `class_date` date NOT NULL,
  `subject` varchar(100) NOT NULL,
  `status` enum('present','absent') NOT NULL,
  `time` time NOT NULL,
  `media_url` varchar(255) DEFAULT NULL,
  `teacher_notes` text DEFAULT NULL,
  `recorded_by_teacher_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `attendance`
--

INSERT INTO `attendance` (`id`, `student_id`, `class_date`, `subject`, `status`, `time`, `media_url`, `teacher_notes`, `recorded_by_teacher_id`) VALUES
(1, 1, '2024-07-28', 'Teknik Vokal Dasar', 'present', '09:00:00', '/lovable-uploads/gallery/sample1.jpg', 'Great progress on scales today!', 2),
(2, 1, '2024-07-26', 'Breathing Exercise', 'present', '14:00:00', '/lovable-uploads/gallery/sample2.jpg', 'Practicing diaphragmatic breathing.', 1),
(3, 1, '2024-07-25', 'Music Theory', 'absent', '10:00:00', NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `ebooks`
--

CREATE TABLE `ebooks` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `author` varchar(100) NOT NULL,
  `cover_image` varchar(255) NOT NULL,
  `category` varchar(50) NOT NULL,
  `description` text NOT NULL,
  `content` longtext NOT NULL,
  `release_date` date NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `ebooks`
--

INSERT INTO `ebooks` (`id`, `title`, `author`, `cover_image`, `category`, `description`, `content`, `release_date`) VALUES
(1, 'The Art of Breathing', 'Dr. Anya Sharma', '/lovable-uploads/c9590fe1-3199-401a-933a-1131824313a9.png', 'Teknik', 'A comprehensive guide to mastering breath control for singers.', 'Chapter 1: ...', '2023-05-20'),
(2, 'Vocal Warm-ups for Champions', 'David Lee', '/lovable-uploads/c9590fe1-3199-401a-933a-1131824313a9.png', 'Latihan', 'Effective warm-up exercises to prepare your voice for any performance.', 'Introduction: ...', '2023-08-11'),
(3, 'Music Theory for Singers', 'Clara Schumann', '/lovable-uploads/c9590fe1-3199-401a-933a-1131824313a9.png', 'Teori', 'Understand the music you sing. A practical approach to music theory.', 'Part I: ...', '2022-11-01');

-- --------------------------------------------------------

--
-- Table structure for table `leave_requests`
--

CREATE TABLE `leave_requests` (
  `id` int(11) NOT NULL,
  `student_id` int(11) NOT NULL,
  `request_date` date NOT NULL,
  `reason` varchar(100) NOT NULL,
  `description` text NOT NULL,
  `status` enum('approved','rejected','pending') NOT NULL DEFAULT 'pending'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `leave_requests`
--

INSERT INTO `leave_requests` (`id`, `student_id`, `request_date`, `reason`, `description`, `status`) VALUES
(1, 1, '2024-01-15', 'Sakit', 'Demam tinggi', 'approved'),
(2, 1, '2024-01-08', 'Keperluan Keluarga', 'Acara keluarga', 'approved'),
(3, 1, '2024-01-02', 'Sakit', 'Flu ringan', 'rejected');

-- --------------------------------------------------------

--
-- Table structure for table `notifications`
--

CREATE TABLE `notifications` (
  `id` int(11) NOT NULL,
  `student_id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `message` text NOT NULL,
  `type` varchar(50) NOT NULL,
  `is_read` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `notifications`
--

INSERT INTO `notifications` (`id`, `student_id`, `title`, `message`, `type`, `is_read`, `created_at`) VALUES
(1, 1, 'Jadwal Baru Tersedia', 'Jadwal kelas untuk bulan depan sudah tersedia. Silakan cek di halaman jadwal Anda.', 'schedule', 0, '2024-07-28 08:00:00'),
(2, 1, 'Pembayaran Jatuh Tempo', 'Tagihan bulan ini akan jatuh tempo dalam 3 hari. Segera lakukan pembayaran.', 'payment', 0, '2024-07-27 08:00:00'),
(3, 1, 'Ebook Baru Ditambahkan', 'Ebook "Advanced Vocal Techniques" telah ditambahkan ke perpustakaan. Selamat membaca!', 'ebook', 1, '2024-07-26 08:00:00');

-- --------------------------------------------------------

--
-- Table structure for table `payments`
--

CREATE TABLE `payments` (
  `id` int(11) NOT NULL,
  `student_id` int(11) NOT NULL,
  `invoice_id` varchar(50) NOT NULL,
  `description` varchar(255) NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `due_date` date NOT NULL,
  `status` enum('paid','unpaid','overdue') NOT NULL,
  `payment_date` date DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `payments`
--

INSERT INTO `payments` (`id`, `student_id`, `invoice_id`, `description`, `amount`, `due_date`, `status`, `payment_date`) VALUES
(1, 1, 'INV-2024-07-001', 'Biaya Kursus Vokal - Juli 2024', 1500000.00, '2024-07-10', 'paid', '2024-07-05'),
(2, 1, 'INV-2024-08-001', 'Biaya Kursus Vokal - Agustus 2024', 1500000.00, '2024-08-10', 'unpaid', NULL),
(3, 1, 'INV-2024-06-001', 'Biaya Kursus Vokal - Juni 2024', 1500000.00, '2024-06-10', 'paid', '2024-06-08');

-- --------------------------------------------------------

--
-- Table structure for table `schedules`
--

CREATE TABLE `schedules` (
  `id` int(11) NOT NULL,
  `student_id` int(11) NOT NULL,
  `day` varchar(10) NOT NULL,
  `time` varchar(20) NOT NULL,
  `subject` varchar(100) NOT NULL,
  `instructor` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `schedules`
--

INSERT INTO `schedules` (`id`, `student_id`, `day`, `time`, `subject`, `instructor`) VALUES
(1, 1, 'Monday', '09:00 - 10:30', 'Teknik Vokal Dasar', 'Ms. Anastasya'),
(2, 1, 'Wednesday', '14:00 - 15:30', 'Breathing Exercise', 'Mr. David'),
(3, 1, 'Friday', '10:00 - 11:30', 'Song Interpretation', 'Ms. Anastasya');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `teachers`
--
ALTER TABLE `teachers`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `students`
--
ALTER TABLE `students`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `student_code` (`student_code`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `attendance`
--
ALTER TABLE `attendance`
  ADD PRIMARY KEY (`id`),
  ADD KEY `student_id` (`student_id`),
  ADD KEY `recorded_by_teacher_id` (`recorded_by_teacher_id`);

--
-- Indexes for table `ebooks`
--
ALTER TABLE `ebooks`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `leave_requests`
--
ALTER TABLE `leave_requests`
  ADD PRIMARY KEY (`id`),
  ADD KEY `student_id` (`student_id`);

--
-- Indexes for table `notifications`
--
ALTER TABLE `notifications`
  ADD PRIMARY KEY (`id`),
  ADD KEY `student_id` (`student_id`);

--
-- Indexes for table `payments`
--
ALTER TABLE `payments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `student_id` (`student_id`);

--
-- Indexes for table `schedules`
--
ALTER TABLE `schedules`
  ADD PRIMARY KEY (`id`),
  ADD KEY `student_id` (`student_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `teachers`
--
ALTER TABLE `teachers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `students`
--
ALTER TABLE `students`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `attendance`
--
ALTER TABLE `attendance`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT for table `ebooks`
--
ALTER TABLE `ebooks`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `leave_requests`
--
ALTER TABLE `leave_requests`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `notifications`
--
ALTER TABLE `notifications`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `payments`
--
ALTER TABLE `payments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `schedules`
--
ALTER TABLE `schedules`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `attendance`
--
ALTER TABLE `attendance`
  ADD CONSTRAINT `attendance_ibfk_1` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`),
  ADD CONSTRAINT `attendance_ibfk_2` FOREIGN KEY (`recorded_by_teacher_id`) REFERENCES `teachers` (`id`);

--
-- Constraints for table `leave_requests`
--
ALTER TABLE `leave_requests`
  ADD CONSTRAINT `leave_requests_ibfk_1` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`);

--
-- Constraints for table `notifications`
--
ALTER TABLE `notifications`
  ADD CONSTRAINT `notifications_ibfk_1` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`);

--
-- Constraints for table `payments`
--
ALTER TABLE `payments`
  ADD CONSTRAINT `payments_ibfk_1` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`);

--
-- Constraints for table `schedules`
--
ALTER TABLE `schedules`
  ADD CONSTRAINT `schedules_ibfk_1` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`);
COMMIT;
