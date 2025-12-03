<?php
// Database configuration for XAMPP
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', ''); // Default XAMPP password is empty
define('DB_NAME', 'lost_found_hub');

// Create connection
function getDBConnection() {
    $conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
    
    // Check connection
    if ($conn->connect_error) {
        die(json_encode([
            'success' => false,
            'message' => 'Database connection failed: ' . $conn->connect_error
        ]));
    }
    
    $conn->set_charset('utf8mb4');
    return $conn;
}

// Upload directory configuration
define('UPLOAD_DIR', '../uploads/');
define('ALLOWED_TYPES', ['image/jpeg', 'image/png', 'image/jpg', 'image/gif']);
define('MAX_FILE_SIZE', 2 * 1024 * 1024); // 2MB

// Helper function to sanitize input
function sanitizeInput($data) {
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data);
    return $data;
}

// Helper function to validate phone number (Bangladesh format)
function validatePhone($phone) {
    // Accepts formats: +880xxxxxxxxxx, 880xxxxxxxxxx, 01xxxxxxxxx
    $pattern = '/^(\+?880|0)?1[3-9]\d{8}$/';
    return preg_match($pattern, str_replace([' ', '-'], '', $phone));
}

// Helper function to handle file upload
function handleFileUpload($file) {
    if (!isset($file) || $file['error'] === UPLOAD_ERR_NO_FILE) {
        return null; // No file uploaded
    }
    
    if ($file['error'] !== UPLOAD_ERR_OK) {
        throw new Exception('File upload error: ' . $file['error']);
    }
    
    if ($file['size'] > MAX_FILE_SIZE) {
        throw new Exception('File size exceeds 2MB limit');
    }
    
    if (!in_array($file['type'], ALLOWED_TYPES)) {
        throw new Exception('Invalid file type. Only JPEG, PNG, and GIF allowed');
    }
    
    // Generate unique filename
    $extension = pathinfo($file['name'], PATHINFO_EXTENSION);
    $filename = uniqid('item_') . '_' . time() . '.' . $extension;
    $uploadPath = UPLOAD_DIR . $filename;
    
    if (!move_uploaded_file($file['tmp_name'], $uploadPath)) {
        throw new Exception('Failed to move uploaded file');
    }
    
    return 'uploads/' . $filename;
}
?>