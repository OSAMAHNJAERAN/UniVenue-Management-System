-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jul 09, 2025 at 09:35 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `univenue_db`
--
CREATE DATABASE IF NOT EXISTS `univenue_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `univenue_db`;

DELIMITER $$
--
-- Procedures
--
CREATE DEFINER=`root`@`localhost` PROCEDURE `CheckVenueAvailability` (IN `p_venue_id` INT, IN `p_date` DATE, IN `p_start_time` TIME, IN `p_end_time` TIME)   BEGIN
    SELECT COUNT(*) as conflicts
    FROM bookings
    WHERE venue_id = p_venue_id
    AND booking_date = p_date
    AND status IN ('confirmed', 'pending')
    AND (
        (start_time <= p_start_time AND end_time > p_start_time) OR
        (start_time < p_end_time AND end_time >= p_end_time) OR
        (start_time >= p_start_time AND end_time <= p_end_time)
    );
END$$

CREATE DEFINER=`root`@`localhost` PROCEDURE `GetVenueStatistics` (IN `p_venue_id` INT)   BEGIN
    SELECT 
        COUNT(*) as total_bookings,
        SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed_bookings,
        SUM(CASE WHEN booking_date >= CURDATE() THEN 1 ELSE 0 END) as upcoming_bookings,
        AVG(attendees) as avg_attendees,
        SUM(total_cost) as total_revenue
    FROM bookings
    WHERE venue_id = p_venue_id;
END$$

DELIMITER ;

-- --------------------------------------------------------

--
-- Stand-in structure for view `available_venues`
-- (See below for the actual view)
--
CREATE TABLE `available_venues` (
`id` int(11)
,`name` varchar(100)
,`venue_type` enum('auditorium','classroom','laboratory','conference')
,`capacity` int(11)
,`location` varchar(100)
,`building` varchar(50)
,`floor` varchar(10)
,`description` text
,`price_per_hour` decimal(10,2)
,`status` enum('available','maintenance','reserved')
,`created_at` timestamp
,`updated_at` timestamp
,`total_bookings` bigint(21)
,`average_rating` decimal(14,4)
);

-- --------------------------------------------------------

--
-- Table structure for table `bookings`
--

CREATE TABLE `bookings` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `venue_id` int(11) NOT NULL,
  `event_name` varchar(200) NOT NULL,
  `booking_date` date NOT NULL,
  `start_time` time NOT NULL,
  `end_time` time NOT NULL,
  `attendees` int(11) NOT NULL,
  `requirements` text DEFAULT NULL,
  `status` enum('pending','confirmed','cancelled','completed') DEFAULT 'pending',
  `total_cost` decimal(10,2) DEFAULT NULL,
  `payment_status` enum('pending','paid','refunded') DEFAULT 'pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `bookings`
--

INSERT INTO `bookings` (`id`, `user_id`, `venue_id`, `event_name`, `booking_date`, `start_time`, `end_time`, `attendees`, `requirements`, `status`, `total_cost`, `payment_status`, `created_at`, `updated_at`) VALUES
(1, 1, 2, 'zxzcx', '2025-07-24', '11:00:00', '11:30:00', 12, '', 'confirmed', 100.00, 'pending', '2025-07-06 13:46:49', '2025-07-06 13:46:49'),
(2, 1, 2, 'asdasd', '2025-07-18', '11:00:00', '11:30:00', 11, '', 'confirmed', 100.00, 'pending', '2025-07-06 14:35:40', '2025-07-06 14:35:40'),
(3, 1, 2, 'tkfa', '2025-07-17', '10:00:00', '11:30:00', 11, '', 'confirmed', 300.00, 'pending', '2025-07-06 14:36:26', '2025-07-06 14:36:26'),
(4, 1, 2, 'mnmnb', '2025-07-14', '10:00:00', '11:00:00', 15, '', 'confirmed', 200.00, 'pending', '2025-07-09 05:54:01', '2025-07-09 05:54:01'),
(5, 1, 3, 'asdas', '2025-07-23', '10:00:00', '12:00:00', 11, '', 'confirmed', 600.00, 'pending', '2025-07-09 06:17:41', '2025-07-09 06:17:41'),
(6, 1, 1, 'sdsdsd', '2025-07-31', '10:00:00', '11:03:00', 11, '', 'confirmed', 525.00, 'pending', '2025-07-09 06:23:00', '2025-07-09 06:23:00'),
(7, 1, 6, 'dfghjk', '2025-07-24', '10:00:00', '11:00:00', 11, '', 'confirmed', 200.00, 'pending', '2025-07-09 06:51:14', '2025-07-09 06:51:14');

-- --------------------------------------------------------

--
-- Table structure for table `booking_approvals`
--

CREATE TABLE `booking_approvals` (
  `id` int(11) NOT NULL,
  `booking_id` int(11) NOT NULL,
  `approved_by` int(11) DEFAULT NULL,
  `approval_status` enum('pending','approved','rejected') DEFAULT 'pending',
  `approval_comments` text DEFAULT NULL,
  `approved_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `demo_requests`
--

CREATE TABLE `demo_requests` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `university` varchar(200) NOT NULL,
  `email` varchar(255) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `preferred_date` date DEFAULT NULL,
  `status` enum('pending','scheduled','completed') DEFAULT 'pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `notifications`
--

CREATE TABLE `notifications` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `type` enum('booking_confirmation','booking_reminder','booking_cancelled','payment_due','system') NOT NULL,
  `title` varchar(200) NOT NULL,
  `message` text NOT NULL,
  `is_read` tinyint(1) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `payments`
--

CREATE TABLE `payments` (
  `id` int(11) NOT NULL,
  `booking_id` int(11) NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `payment_method` enum('credit_card','debit_card','bank_transfer','cash') NOT NULL,
  `transaction_id` varchar(100) DEFAULT NULL,
  `payment_status` enum('pending','completed','failed','refunded') DEFAULT 'pending',
  `payment_date` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `reviews`
--

CREATE TABLE `reviews` (
  `id` int(11) NOT NULL,
  `venue_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `booking_id` int(11) NOT NULL,
  `rating` int(11) NOT NULL CHECK (`rating` >= 1 and `rating` <= 5),
  `comment` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `system_settings`
--

CREATE TABLE `system_settings` (
  `id` int(11) NOT NULL,
  `setting_key` varchar(100) NOT NULL,
  `setting_value` text DEFAULT NULL,
  `description` text DEFAULT NULL,
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `system_settings`
--

INSERT INTO `system_settings` (`id`, `setting_key`, `setting_value`, `description`, `updated_at`) VALUES
(1, 'booking_advance_days', '30', 'Number of days in advance bookings can be made', '2025-07-06 06:18:36'),
(2, 'max_booking_hours', '8', 'Maximum hours per booking', '2025-07-06 06:18:36'),
(3, 'require_approval', 'true', 'Whether bookings require admin approval', '2025-07-06 06:18:36'),
(4, 'currency', 'USD', 'System currency', '2025-07-06 06:18:36');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `full_name` varchar(100) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `user_type` enum('student','faculty','admin') NOT NULL,
  `department` varchar(100) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `full_name`, `email`, `password_hash`, `user_type`, `department`, `phone`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'Admin User', 'admin@university.edu', '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9', 'admin', NULL, NULL, 1, '2025-07-06 06:18:36', '2025-07-06 06:18:36'),
(2, 'tester3', 'tester3@mmu.edu.my', '$2y$10$xmtE4s7Opg1.Az.wMGGw/Oo83fMMF7gHCvats6Zj.ImWqlQj2nLI2', 'student', '', '', 1, '2025-07-06 06:20:09', '2025-07-06 06:20:09'),
(3, 'mewo1', 'mewo1@mmu.edu.my', '$2y$10$uEY/fTwmkQqpOeaEdXfsoevGtVBpgMOTrbEv282dFazXQkE2aoqgK', 'student', '', '', 1, '2025-07-06 10:48:28', '2025-07-06 10:48:28'),
(4, 'asim iyad', 'doctor.jones@mmu.edu.my', '$2y$10$28FSfTnAyv18Je.Y9K4dCOM1DHqScQDP6bVCuEvv8dB/W5Vyty6qO', 'student', '', '', 1, '2025-07-09 06:02:10', '2025-07-09 06:02:10');

-- --------------------------------------------------------

--
-- Stand-in structure for view `user_booking_history`
-- (See below for the actual view)
--
CREATE TABLE `user_booking_history` (
`id` int(11)
,`user_id` int(11)
,`venue_id` int(11)
,`event_name` varchar(200)
,`booking_date` date
,`start_time` time
,`end_time` time
,`attendees` int(11)
,`requirements` text
,`status` enum('pending','confirmed','cancelled','completed')
,`total_cost` decimal(10,2)
,`payment_status` enum('pending','paid','refunded')
,`created_at` timestamp
,`updated_at` timestamp
,`venue_name` varchar(100)
,`venue_location` varchar(100)
,`user_name` varchar(100)
,`user_email` varchar(255)
);

-- --------------------------------------------------------

--
-- Table structure for table `venues`
--

CREATE TABLE `venues` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `venue_type` enum('auditorium','classroom','laboratory','conference') NOT NULL,
  `capacity` int(11) NOT NULL,
  `location` varchar(100) NOT NULL,
  `building` varchar(50) DEFAULT NULL,
  `floor` varchar(10) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `price_per_hour` decimal(10,2) DEFAULT 0.00,
  `status` enum('available','maintenance','reserved') DEFAULT 'available',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `venues`
--

INSERT INTO `venues` (`id`, `name`, `venue_type`, `capacity`, `location`, `building`, `floor`, `description`, `price_per_hour`, `status`, `created_at`, `updated_at`) VALUES
(1, 'Grand Auditorium', 'auditorium', 500, 'Building A', NULL, NULL, 'State-of-the-art auditorium with advanced audio-visual equipment', 500.00, 'available', '2025-07-06 06:18:36', '2025-07-06 06:18:36'),
(2, 'Lecture Hall 101', 'classroom', 150, 'Building B', NULL, NULL, 'Modern lecture hall with tiered seating', 200.00, 'available', '2025-07-06 06:18:36', '2025-07-06 06:18:36'),
(3, 'Computer Lab A', 'laboratory', 40, 'Tech Center', NULL, NULL, 'Fully equipped computer laboratory', 300.00, 'available', '2025-07-06 06:18:36', '2025-07-06 06:18:36'),
(4, 'Conference Room 201', 'conference', 30, 'Admin Building', NULL, NULL, 'Professional conference room', 150.00, 'available', '2025-07-06 06:18:36', '2025-07-06 06:18:36'),
(5, 'MMU Grand Auditorium', 'auditorium', 1200, 'Main Campus Block A', NULL, NULL, 'Premier auditorium with state-of-the-art audio-visual equipment, perfect for graduations, large conferences, and university events.', 800.00, 'available', '2025-07-09 06:50:14', '2025-07-09 06:50:14'),
(6, 'Engineering Lecture Hall A', 'classroom', 250, 'Faculty of Engineering Block', NULL, NULL, 'Large tiered lecture hall designed for engineering courses with advanced presentation capabilities.', 200.00, 'available', '2025-07-09 06:50:14', '2025-07-09 06:50:14'),
(7, 'Computer Science Lab 1', 'laboratory', 50, 'IT & Computing Block', NULL, NULL, 'High-spec computer laboratory equipped with latest development tools and software for programming courses.', 300.00, 'available', '2025-07-09 06:50:14', '2025-07-09 06:50:14'),
(8, 'Executive Conference Room', 'conference', 30, 'Administration Building', NULL, NULL, 'Premium conference room with executive furnishing for high-level meetings and board discussions.', 150.00, 'available', '2025-07-09 06:50:14', '2025-07-09 06:50:14'),
(9, 'Biotechnology Lab', 'laboratory', 40, 'Science Complex', NULL, NULL, 'Advanced biotechnology laboratory with specialized equipment for life sciences research and experiments.', 250.00, 'available', '2025-07-09 06:50:14', '2025-07-09 06:50:14'),
(10, 'Creative Arts Studio', 'classroom', 35, 'Faculty of Creative Multimedia', NULL, NULL, 'Flexible creative space for multimedia, design, and arts courses with professional equipment.', 180.00, 'available', '2025-07-09 06:50:14', '2025-07-09 06:50:14'),
(11, 'MMU Sports Complex', '', 500, 'Sports & Recreation Center', NULL, NULL, 'Multi-purpose sports hall suitable for basketball, volleyball, badminton, and large sporting events.', 200.00, 'available', '2025-07-09 06:50:14', '2025-07-09 06:50:14'),
(12, 'Library Discussion Room', '', 25, 'Tan Sri Dato Loh Boon Siew Library', NULL, NULL, 'Quiet discussion room perfect for group study sessions, research meetings, and academic discussions.', 50.00, 'available', '2025-07-09 06:50:14', '2025-07-09 06:50:14'),
(13, 'Business School Amphitheater', 'classroom', 180, 'Faculty of Business', NULL, NULL, 'Modern amphitheater-style classroom ideal for business presentations and case study discussions.', 160.00, '', '2025-07-09 06:50:14', '2025-07-09 06:50:14'),
(14, 'MMU Theater', '', 400, 'Cultural Center', NULL, NULL, 'Professional theater space for drama productions, cultural events, and performing arts showcases.', 400.00, 'available', '2025-07-09 06:50:14', '2025-07-09 06:50:14'),
(15, 'Electronics Engineering Lab', 'laboratory', 45, 'Faculty of Engineering', NULL, NULL, 'Specialized electronics laboratory with oscilloscopes, function generators, and circuit design tools.', 220.00, 'available', '2025-07-09 06:50:14', '2025-07-09 06:50:14'),
(16, 'Seminar Room Beta', '', 60, 'Academic Block B', NULL, NULL, 'Flexible seminar room with modular furniture arrangement for workshops and interactive sessions.', 100.00, 'available', '2025-07-09 06:50:14', '2025-07-09 06:50:14'),
(17, 'Innovation Hub', 'laboratory', 35, 'Innovation & Entrepreneurship Center', NULL, NULL, 'Collaborative innovation space with prototyping tools, 3D printers, and startup incubation facilities.', 180.00, 'available', '2025-07-09 06:50:14', '2025-07-09 06:50:14'),
(18, 'Medical Simulation Lab', 'laboratory', 30, 'Faculty of Medicine', NULL, NULL, 'Advanced medical simulation laboratory with high-fidelity mannequins and clinical training equipment.', 300.00, 'available', '2025-07-09 06:50:14', '2025-07-09 06:50:14'),
(19, 'International Conference Hall', 'conference', 150, 'International Office Building', NULL, NULL, 'Professional conference hall equipped for international meetings with multi-language support.', 350.00, 'available', '2025-07-09 06:50:14', '2025-07-09 06:50:14'),
(20, 'Digital Media Lab', 'laboratory', 40, 'Faculty of Creative Multimedia', NULL, NULL, 'Professional digital media laboratory with video editing suites and motion capture technology.', 280.00, 'available', '2025-07-09 06:50:14', '2025-07-09 06:50:14'),
(21, 'Lecture Hall C', 'classroom', 120, 'Academic Block C', NULL, NULL, 'Medium-sized lecture hall with excellent acoustics and modern teaching facilities.', 140.00, 'available', '2025-07-09 06:50:14', '2025-07-09 06:50:14'),
(22, 'Robotics Laboratory', 'laboratory', 35, 'Faculty of Engineering', NULL, NULL, 'Advanced robotics lab with industrial robots, sensors, and automation equipment.', 320.00, 'available', '2025-07-09 06:50:14', '2025-07-09 06:50:14'),
(23, 'Student Activity Center', 'conference', 200, 'Student Affairs Building', NULL, NULL, 'Versatile space for student organizations, cultural events, and recreational activities.', 120.00, 'available', '2025-07-09 06:50:14', '2025-07-09 06:50:14'),
(24, 'Executive Boardroom', 'conference', 20, 'Administration Building - Top Floor', NULL, NULL, 'Premium boardroom for high-level university meetings with panoramic campus views.', 200.00, 'available', '2025-07-09 06:50:14', '2025-07-09 06:50:14'),
(25, 'Chemistry Research Lab', 'laboratory', 30, 'Faculty of Science', NULL, NULL, 'Specialized chemistry research laboratory with fume hoods and analytical instruments.', 280.00, 'available', '2025-07-09 06:50:14', '2025-07-09 06:50:14'),
(26, 'MMU Mini Auditorium', 'auditorium', 350, 'Student Center', NULL, NULL, 'Compact auditorium perfect for departmental events, guest lectures, and cultural programs.', 300.00, 'available', '2025-07-09 06:50:14', '2025-07-09 06:50:14'),
(27, 'VR/AR Development Lab', 'laboratory', 25, 'Faculty of Creative Multimedia', NULL, NULL, 'Cutting-edge virtual and augmented reality development laboratory with latest VR equipment.', 350.00, 'available', '2025-07-09 06:50:14', '2025-07-09 06:50:14'),
(28, 'Multi-Purpose Hall', '', 300, 'Recreation Complex', NULL, NULL, 'Large multi-purpose hall suitable for sports, exhibitions, and large gatherings.', 180.00, 'available', '2025-07-09 06:50:14', '2025-07-09 06:50:14');

-- --------------------------------------------------------

--
-- Table structure for table `venue_amenities`
--

CREATE TABLE `venue_amenities` (
  `id` int(11) NOT NULL,
  `venue_id` int(11) NOT NULL,
  `amenity_name` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `venue_amenities`
--

INSERT INTO `venue_amenities` (`id`, `venue_id`, `amenity_name`) VALUES
(1, 1, 'Projector'),
(2, 1, 'Sound System'),
(3, 1, 'Air Conditioning'),
(4, 1, 'WiFi'),
(5, 2, 'Projector'),
(6, 2, 'Whiteboard'),
(7, 3, '40 Computers'),
(8, 3, 'Software Suite'),
(9, 4, 'Video Conferencing');

-- --------------------------------------------------------

--
-- Table structure for table `venue_availability_rules`
--

CREATE TABLE `venue_availability_rules` (
  `id` int(11) NOT NULL,
  `venue_id` int(11) NOT NULL,
  `day_of_week` tinyint(4) NOT NULL CHECK (`day_of_week` >= 0 and `day_of_week` <= 6),
  `start_time` time NOT NULL,
  `end_time` time NOT NULL,
  `is_available` tinyint(1) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `venue_images`
--

CREATE TABLE `venue_images` (
  `id` int(11) NOT NULL,
  `venue_id` int(11) NOT NULL,
  `image_url` varchar(500) NOT NULL,
  `is_primary` tinyint(1) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Stand-in structure for view `venue_utilization`
-- (See below for the actual view)
--
CREATE TABLE `venue_utilization` (
`id` int(11)
,`name` varchar(100)
,`total_bookings` bigint(21)
,`completed_bookings` decimal(22,0)
,`cancelled_bookings` decimal(22,0)
,`avg_booking_hours` decimal(24,8)
);

-- --------------------------------------------------------

--
-- Structure for view `available_venues`
--
DROP TABLE IF EXISTS `available_venues`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `available_venues`  AS SELECT `v`.`id` AS `id`, `v`.`name` AS `name`, `v`.`venue_type` AS `venue_type`, `v`.`capacity` AS `capacity`, `v`.`location` AS `location`, `v`.`building` AS `building`, `v`.`floor` AS `floor`, `v`.`description` AS `description`, `v`.`price_per_hour` AS `price_per_hour`, `v`.`status` AS `status`, `v`.`created_at` AS `created_at`, `v`.`updated_at` AS `updated_at`, count(distinct `b`.`id`) AS `total_bookings`, avg(`r`.`rating`) AS `average_rating` FROM ((`venues` `v` left join `bookings` `b` on(`v`.`id` = `b`.`venue_id`)) left join `reviews` `r` on(`v`.`id` = `r`.`venue_id`)) WHERE `v`.`status` = 'available' GROUP BY `v`.`id` ;

-- --------------------------------------------------------

--
-- Structure for view `user_booking_history`
--
DROP TABLE IF EXISTS `user_booking_history`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `user_booking_history`  AS SELECT `b`.`id` AS `id`, `b`.`user_id` AS `user_id`, `b`.`venue_id` AS `venue_id`, `b`.`event_name` AS `event_name`, `b`.`booking_date` AS `booking_date`, `b`.`start_time` AS `start_time`, `b`.`end_time` AS `end_time`, `b`.`attendees` AS `attendees`, `b`.`requirements` AS `requirements`, `b`.`status` AS `status`, `b`.`total_cost` AS `total_cost`, `b`.`payment_status` AS `payment_status`, `b`.`created_at` AS `created_at`, `b`.`updated_at` AS `updated_at`, `v`.`name` AS `venue_name`, `v`.`location` AS `venue_location`, `u`.`full_name` AS `user_name`, `u`.`email` AS `user_email` FROM ((`bookings` `b` join `venues` `v` on(`b`.`venue_id` = `v`.`id`)) join `users` `u` on(`b`.`user_id` = `u`.`id`)) ORDER BY `b`.`booking_date` DESC ;

-- --------------------------------------------------------

--
-- Structure for view `venue_utilization`
--
DROP TABLE IF EXISTS `venue_utilization`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `venue_utilization`  AS SELECT `v`.`id` AS `id`, `v`.`name` AS `name`, count(`b`.`id`) AS `total_bookings`, sum(case when `b`.`status` = 'completed' then 1 else 0 end) AS `completed_bookings`, sum(case when `b`.`status` = 'cancelled' then 1 else 0 end) AS `cancelled_bookings`, avg(time_to_sec(timediff(`b`.`end_time`,`b`.`start_time`)) / 3600) AS `avg_booking_hours` FROM (`venues` `v` left join `bookings` `b` on(`v`.`id` = `b`.`venue_id`)) GROUP BY `v`.`id` ;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `bookings`
--
ALTER TABLE `bookings`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_booking_date` (`booking_date`),
  ADD KEY `idx_user_bookings` (`user_id`),
  ADD KEY `idx_venue_bookings` (`venue_id`),
  ADD KEY `idx_status` (`status`),
  ADD KEY `idx_booking_datetime` (`booking_date`,`start_time`,`end_time`);

--
-- Indexes for table `booking_approvals`
--
ALTER TABLE `booking_approvals`
  ADD PRIMARY KEY (`id`),
  ADD KEY `approved_by` (`approved_by`),
  ADD KEY `idx_booking_approval` (`booking_id`);

--
-- Indexes for table `demo_requests`
--
ALTER TABLE `demo_requests`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `notifications`
--
ALTER TABLE `notifications`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_user_notifications` (`user_id`),
  ADD KEY `idx_unread` (`user_id`,`is_read`);

--
-- Indexes for table `payments`
--
ALTER TABLE `payments`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `transaction_id` (`transaction_id`),
  ADD KEY `idx_booking_payment` (`booking_id`),
  ADD KEY `idx_transaction` (`transaction_id`);

--
-- Indexes for table `reviews`
--
ALTER TABLE `reviews`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_booking_review` (`booking_id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `idx_venue_reviews` (`venue_id`);

--
-- Indexes for table `system_settings`
--
ALTER TABLE `system_settings`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `setting_key` (`setting_key`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`),
  ADD KEY `idx_email` (`email`),
  ADD KEY `idx_user_type` (`user_type`);

--
-- Indexes for table `venues`
--
ALTER TABLE `venues`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_venue_type` (`venue_type`),
  ADD KEY `idx_capacity` (`capacity`),
  ADD KEY `idx_status` (`status`),
  ADD KEY `idx_venue_type_status` (`venue_type`,`status`);

--
-- Indexes for table `venue_amenities`
--
ALTER TABLE `venue_amenities`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_venue_amenities` (`venue_id`);

--
-- Indexes for table `venue_availability_rules`
--
ALTER TABLE `venue_availability_rules`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_venue_availability` (`venue_id`);

--
-- Indexes for table `venue_images`
--
ALTER TABLE `venue_images`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_venue_images` (`venue_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `bookings`
--
ALTER TABLE `bookings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `booking_approvals`
--
ALTER TABLE `booking_approvals`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `demo_requests`
--
ALTER TABLE `demo_requests`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `notifications`
--
ALTER TABLE `notifications`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `payments`
--
ALTER TABLE `payments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `reviews`
--
ALTER TABLE `reviews`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `system_settings`
--
ALTER TABLE `system_settings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `venues`
--
ALTER TABLE `venues`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=29;

--
-- AUTO_INCREMENT for table `venue_amenities`
--
ALTER TABLE `venue_amenities`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `venue_availability_rules`
--
ALTER TABLE `venue_availability_rules`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `venue_images`
--
ALTER TABLE `venue_images`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `bookings`
--
ALTER TABLE `bookings`
  ADD CONSTRAINT `bookings_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `bookings_ibfk_2` FOREIGN KEY (`venue_id`) REFERENCES `venues` (`id`);

--
-- Constraints for table `booking_approvals`
--
ALTER TABLE `booking_approvals`
  ADD CONSTRAINT `booking_approvals_ibfk_1` FOREIGN KEY (`booking_id`) REFERENCES `bookings` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `booking_approvals_ibfk_2` FOREIGN KEY (`approved_by`) REFERENCES `users` (`id`);

--
-- Constraints for table `notifications`
--
ALTER TABLE `notifications`
  ADD CONSTRAINT `notifications_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `payments`
--
ALTER TABLE `payments`
  ADD CONSTRAINT `payments_ibfk_1` FOREIGN KEY (`booking_id`) REFERENCES `bookings` (`id`);

--
-- Constraints for table `reviews`
--
ALTER TABLE `reviews`
  ADD CONSTRAINT `reviews_ibfk_1` FOREIGN KEY (`venue_id`) REFERENCES `venues` (`id`),
  ADD CONSTRAINT `reviews_ibfk_2` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `reviews_ibfk_3` FOREIGN KEY (`booking_id`) REFERENCES `bookings` (`id`);

--
-- Constraints for table `venue_amenities`
--
ALTER TABLE `venue_amenities`
  ADD CONSTRAINT `venue_amenities_ibfk_1` FOREIGN KEY (`venue_id`) REFERENCES `venues` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `venue_availability_rules`
--
ALTER TABLE `venue_availability_rules`
  ADD CONSTRAINT `venue_availability_rules_ibfk_1` FOREIGN KEY (`venue_id`) REFERENCES `venues` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `venue_images`
--
ALTER TABLE `venue_images`
  ADD CONSTRAINT `venue_images_ibfk_1` FOREIGN KEY (`venue_id`) REFERENCES `venues` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
