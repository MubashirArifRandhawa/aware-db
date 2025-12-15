-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 15, 2025 at 10:52 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `aware_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `comments`
--

CREATE TABLE `comments` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `post_id` int(11) NOT NULL,
  `content` text NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `likes`
--

CREATE TABLE `likes` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `post_id` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `posts`
--

CREATE TABLE `posts` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `content` text NOT NULL,
  `category` enum('Warning','Story','Tip') NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `title` varchar(100) DEFAULT NULL,
  `tags` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`tags`)),
  `threat_level` enum('Low','Medium','High') DEFAULT NULL,
  `screenshot_url` varchar(255) DEFAULT NULL,
  `is_anonymous` tinyint(1) DEFAULT 0,
  `comments_count` int(11) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `posts`
--

INSERT INTO `posts` (`id`, `user_id`, `content`, `category`, `created_at`, `title`, `tags`, `threat_level`, `screenshot_url`, `is_anonymous`, `comments_count`) VALUES
(1, 1, 'TestsadasdTestsadasdTestsadasdTestsadasd', 'Warning', '2025-12-14 08:14:16', 'TestsadasdTestsadasdTestsadasd', '[\"#cyberm\"]', 'Low', '/uploads/1765700056829-jdeq2t.png', 0, 3);

-- --------------------------------------------------------

--
-- Table structure for table `post_reports`
--

CREATE TABLE `post_reports` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `post_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `reason` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `threat_reports`
--

CREATE TABLE `threat_reports` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `threat_type` varchar(255) NOT NULL,
  `reason` varchar(100) NOT NULL,
  `status` enum('Pending','Reviewed','Resolved','Dismissed') DEFAULT 'Pending',
  `admin_notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `reviewed_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `full_name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `experience_type` enum('professional','engaging') DEFAULT NULL,
  `custom_feed` tinyint(1) DEFAULT 0,
  `profile_visibility` enum('Public','Friends Only','Private') DEFAULT 'Public',
  `show_posts_to` varchar(50) DEFAULT 'Everyone',
  `who_can_contact` varchar(50) DEFAULT 'Everyone',
  `show_activity_status` tinyint(1) DEFAULT 1,
  `data_sharing` tinyint(1) DEFAULT 0,
  `feed_news_updates` tinyint(1) DEFAULT 1,
  `feed_scam_alerts` tinyint(1) DEFAULT 1,
  `feed_tips_advice` tinyint(1) DEFAULT 1,
  `feed_questions` tinyint(1) DEFAULT 0,
  `feed_phishing` tinyint(1) DEFAULT 1,
  `feed_financial_scams` tinyint(1) DEFAULT 1,
  `feed_malware` tinyint(1) DEFAULT 1,
  `feed_social_engineering` tinyint(1) DEFAULT 0,
  `feed_sorting` varchar(50) DEFAULT 'Most Recent',
  `country` varchar(100) DEFAULT 'United Kingdom',
  `city` varchar(100) DEFAULT 'London',
  `app_language` varchar(50) DEFAULT 'English',
  `content_language` varchar(50) DEFAULT 'English',
  `time_zone` varchar(100) DEFAULT 'GMT (London)',
  `use_24_hour` tinyint(1) DEFAULT 0,
  `location_services` tinyint(1) DEFAULT 1,
  `notif_critical_alerts` tinyint(1) DEFAULT 1,
  `notif_new_posts` tinyint(1) DEFAULT 1,
  `notif_comments_replies` tinyint(1) DEFAULT 0,
  `notif_likes_reactions` tinyint(1) DEFAULT 0,
  `notif_weekly_summary` tinyint(1) DEFAULT 1,
  `notif_badge_achievements` tinyint(1) DEFAULT 1,
  `notif_trending_threats` tinyint(1) DEFAULT 0,
  `notif_enable_quiet_hours` tinyint(1) DEFAULT 0,
  `notif_quiet_hours_from` varchar(20) DEFAULT '10:00 PM',
  `notif_quiet_hours_to` varchar(20) DEFAULT '7:00 AM',
  `notif_sound` varchar(50) DEFAULT 'Default',
  `experience_mode` enum('Professional','Engaging') DEFAULT 'Professional',
  `acc_text_size` varchar(20) DEFAULT 'Medium',
  `acc_high_contrast` tinyint(1) DEFAULT 0,
  `acc_enhanced_focus` tinyint(1) DEFAULT 1,
  `acc_increased_spacing` tinyint(1) DEFAULT 0,
  `acc_screen_reader` tinyint(1) DEFAULT 0,
  `acc_color_blind_mode` varchar(50) DEFAULT 'None'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `full_name`, `email`, `password`, `created_at`, `updated_at`, `experience_type`, `custom_feed`, `profile_visibility`, `show_posts_to`, `who_can_contact`, `show_activity_status`, `data_sharing`, `feed_news_updates`, `feed_scam_alerts`, `feed_tips_advice`, `feed_questions`, `feed_phishing`, `feed_financial_scams`, `feed_malware`, `feed_social_engineering`, `feed_sorting`, `country`, `city`, `app_language`, `content_language`, `time_zone`, `use_24_hour`, `location_services`, `notif_critical_alerts`, `notif_new_posts`, `notif_comments_replies`, `notif_likes_reactions`, `notif_weekly_summary`, `notif_badge_achievements`, `notif_trending_threats`, `notif_enable_quiet_hours`, `notif_quiet_hours_from`, `notif_quiet_hours_to`, `notif_sound`, `experience_mode`, `acc_text_size`, `acc_high_contrast`, `acc_enhanced_focus`, `acc_increased_spacing`, `acc_screen_reader`, `acc_color_blind_mode`) VALUES
(1, 'Mubashir Arif', 'mubashir@gmail.com', '$2b$10$5lz1yaJuAo2R97j3QrAVc.Bam3SKUbuYiplpEZTseUf5Rxee1rDRy', '2025-12-13 13:06:15', '2025-12-15 16:21:07', 'professional', 1, 'Public', 'Everyone', 'Everyone', 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 'Most Recent', 'United Kingdom', 'London', 'English', 'English', 'GMT (London)', 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, '10:00 PM', '7:00 AM', 'Default', 'Professional', 'Medium', 0, 0, 0, 0, 'Tritanopia');

-- --------------------------------------------------------

--
-- Table structure for table `user_activities`
--

CREATE TABLE `user_activities` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `activity_type` varchar(50) NOT NULL,
  `activity_details` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `comments`
--
ALTER TABLE `comments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `post_id` (`post_id`);

--
-- Indexes for table `likes`
--
ALTER TABLE `likes`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_like` (`user_id`,`post_id`),
  ADD KEY `post_id` (`post_id`);

--
-- Indexes for table `posts`
--
ALTER TABLE `posts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `post_reports`
--
ALTER TABLE `post_reports`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `post_id` (`post_id`,`user_id`),
  ADD KEY `idx_post_reports_post_id` (`post_id`),
  ADD KEY `idx_post_reports_user_id` (`user_id`);

--
-- Indexes for table `threat_reports`
--
ALTER TABLE `threat_reports`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_threat_reports` (`threat_type`,`status`),
  ADD KEY `idx_user_reports` (`user_id`,`created_at`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `user_activities`
--
ALTER TABLE `user_activities`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_user_activities` (`user_id`,`created_at`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `comments`
--
ALTER TABLE `comments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `likes`
--
ALTER TABLE `likes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `posts`
--
ALTER TABLE `posts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `post_reports`
--
ALTER TABLE `post_reports`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `threat_reports`
--
ALTER TABLE `threat_reports`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `user_activities`
--
ALTER TABLE `user_activities`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `comments`
--
ALTER TABLE `comments`
  ADD CONSTRAINT `comments_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `comments_ibfk_2` FOREIGN KEY (`post_id`) REFERENCES `posts` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `likes`
--
ALTER TABLE `likes`
  ADD CONSTRAINT `likes_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `likes_ibfk_2` FOREIGN KEY (`post_id`) REFERENCES `posts` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `posts`
--
ALTER TABLE `posts`
  ADD CONSTRAINT `posts_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `threat_reports`
--
ALTER TABLE `threat_reports`
  ADD CONSTRAINT `threat_reports_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `user_activities`
--
ALTER TABLE `user_activities`
  ADD CONSTRAINT `user_activities_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
