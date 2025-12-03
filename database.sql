-- Lost & Found Hub Database Schema
-- Run this in phpMyAdmin to create the database and tables

CREATE DATABASE IF NOT EXISTS lost_found_hub;
USE lost_found_hub;

-- Table for lost items
CREATE TABLE IF NOT EXISTS lost_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    item_name VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    location VARCHAR(255) NOT NULL,
    date_lost DATE NOT NULL,
    contact VARCHAR(100) NOT NULL,
    image_path VARCHAR(255),
    status ENUM('lost', 'returned') DEFAULT 'lost',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_item_name (item_name),
    INDEX idx_status (status),
    INDEX idx_date (date_lost)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Table for found items
CREATE TABLE IF NOT EXISTS found_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    item_name VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    location VARCHAR(255) NOT NULL,
    date_found DATE NOT NULL,
    contact VARCHAR(100) NOT NULL,
    image_path VARCHAR(255),
    status ENUM('found', 'returned') DEFAULT 'found',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_item_name (item_name),
    INDEX idx_status (status),
    INDEX idx_date (date_found)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Demo data for lost items
INSERT INTO lost_items (item_name, description, location, date_lost, contact, status) VALUES
('Blue Backpack', 'Navy blue backpack with Nike logo, contains laptop and textbooks', 'University Library, 3rd Floor', '2025-11-25', '+880 1712-345678', 'lost'),
('iPhone 13 Pro', 'Black iPhone 13 Pro with cracked screen protector, blue case', 'Dhanmondi Lake Area', '2025-11-26', '+880 1823-456789', 'lost'),
('Gold Ring', 'Women\'s gold engagement ring with small diamond', 'Bashundhara City Mall', '2025-11-24', '+880 1934-567890', 'lost'),
('Black Wallet', 'Leather wallet with ID cards and cash, contains university ID', 'Uttara Sector 7', '2025-11-23', '+880 1645-678901', 'returned'),
('Gray Cat', 'Persian gray cat, very friendly, answers to "Mimi"', 'Gulshan 2 Circle', '2025-11-22', '+880 1756-789012', 'lost'),
('Car Keys', 'Toyota car keys with red keychain', 'Jamuna Future Park Parking', '2025-11-27', '+880 1867-890123', 'lost');

-- Demo data for found items
INSERT INTO found_items (item_name, description, location, date_found, contact, status) VALUES
('Blue Backpack', 'Blue backpack found near study area, has some books inside', 'University Library, 2nd Floor', '2025-11-25', '+880 1978-901234', 'found'),
('Silver Watch', 'Men\'s silver wristwatch, needs battery replacement', 'Bangladesh Bank Area', '2025-11-26', '+880 1589-012345', 'found'),
('Red Umbrella', 'Large red umbrella, automatic opening', 'Motijheel Bus Stand', '2025-11-24', '+880 1690-123456', 'found'),
('Student ID Card', 'BUET student ID card with photo', 'TSC Area, Dhaka University', '2025-11-26', '+880 1701-234567', 'found'),
('House Keys', 'Set of 4 keys with blue keyring', 'Mirpur 10 Metro Station', '2025-11-23', '+880 1812-345678', 'returned'),
('Brown Wallet', 'Brown leather wallet, empty but has some cards', 'Uttara Sector 11', '2025-11-27', '+880 1923-456789', 'found');