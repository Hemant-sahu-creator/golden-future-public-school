-- Golden Future Public School Database Schema
-- Compatible with MySQL 5.7+ / MariaDB / PHP 8.0+

CREATE DATABASE IF NOT EXISTS `golden_future_school` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `golden_future_school`;

-- 1. Admin Users Table
CREATE TABLE IF NOT EXISTS `admin_users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `username` VARCHAR(50) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `full_name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(100) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `admin_users` (`username`, `password_hash`, `full_name`, `email`) 
VALUES ('admin', '$2y$10$e0MYzXyjpJS7Pd0RVvHwHe11y.4GZ7zU9mS1m.mH1n0I.y7dI4P5m', 'Administrator', 'goldenfuturesschool@gmail.com')
ON DUPLICATE KEY UPDATE `id`=`id`;

-- 2. Hero Slider Table
CREATE TABLE IF NOT EXISTS `hero_slides` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `subtitle` TEXT NOT NULL,
  `badge` VARCHAR(100) DEFAULT NULL,
  `image_url` VARCHAR(500) NOT NULL,
  `cta_text` VARCHAR(100) DEFAULT NULL,
  `cta_link` VARCHAR(255) DEFAULT NULL,
  `sort_order` INT DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. News & Notices Table
CREATE TABLE IF NOT EXISTS `news_notices` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `notice_date` DATE NOT NULL,
  `category` ENUM('Circular', 'Important Notice', 'Examination', 'General', 'Event Alert') DEFAULT 'General',
  `description` TEXT NOT NULL,
  `is_important` TINYINT(1) DEFAULT 0,
  `pdf_url` VARCHAR(500) DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. School Events Table
CREATE TABLE IF NOT EXISTS `school_events` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `event_date` DATE NOT NULL,
  `event_time` VARCHAR(100) NOT NULL,
  `venue` VARCHAR(255) NOT NULL,
  `description` TEXT NOT NULL,
  `category` ENUM('Annual Function', 'Sports Day', 'Celebrations', 'Exhibition', 'Academic') DEFAULT 'Academic',
  `image_url` VARCHAR(500) NOT NULL,
  `is_upcoming` TINYINT(1) DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 5. Gallery Table
CREATE TABLE IF NOT EXISTS `gallery_items` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `category` ENUM('Annual Function', 'Sports Day', 'Celebrations', 'Science Fair', 'Campus Life') DEFAULT 'Campus Life',
  `item_type` ENUM('photo', 'video') DEFAULT 'photo',
  `media_url` VARCHAR(500) NOT NULL,
  `thumbnail_url` VARCHAR(500) DEFAULT NULL,
  `item_date` DATE NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 6. Career Openings Table
CREATE TABLE IF NOT EXISTS `career_jobs` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `department` VARCHAR(100) NOT NULL,
  `qualification` VARCHAR(255) NOT NULL,
  `experience` VARCHAR(255) NOT NULL,
  `last_date` DATE NOT NULL,
  `status` ENUM('Open', 'Closed') DEFAULT 'Open',
  `description` TEXT NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 7. Admission Enquiries Table
CREATE TABLE IF NOT EXISTS `admission_enquiries` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `student_name` VARCHAR(150) NOT NULL,
  `parent_name` VARCHAR(150) NOT NULL,
  `email` VARCHAR(150) NOT NULL,
  `phone` VARCHAR(20) NOT NULL,
  `grade` VARCHAR(50) NOT NULL,
  `message` TEXT DEFAULT NULL,
  `status` ENUM('Pending', 'Contacted', 'Admitted', 'Closed') DEFAULT 'Pending',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 8. Contact Messages Table
CREATE TABLE IF NOT EXISTS `contact_messages` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(150) NOT NULL,
  `email` VARCHAR(150) NOT NULL,
  `phone` VARCHAR(20) NOT NULL,
  `subject` VARCHAR(255) NOT NULL,
  `message` TEXT NOT NULL,
  `is_read` TINYINT(1) DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 9. Downloadable Resources Table
CREATE TABLE IF NOT EXISTS `downloads` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `category` ENUM('Prospectus', 'Syllabus', 'Sample Papers', 'Homework', 'Forms', 'Date Sheet') DEFAULT 'Forms',
  `file_size` VARCHAR(50) NOT NULL,
  `file_url` VARCHAR(500) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
