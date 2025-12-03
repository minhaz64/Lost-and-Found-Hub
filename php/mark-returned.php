<?php
header('Content-Type: application/json');
require_once 'config.php';

try {
    // Validate request method
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        throw new Exception('Invalid request method');
    }
    
    $id = intval($_POST['id'] ?? 0);
    $type = sanitizeInput($_POST['type'] ?? '');
    
    if ($id <= 0) {
        throw new Exception('Invalid item ID');
    }
    
    if (!in_array($type, ['lost', 'found'])) {
        throw new Exception('Invalid item type');
    }
    
    $conn = getDBConnection();
    
    // Update the appropriate table
    if ($type === 'lost') {
        $stmt = $conn->prepare("UPDATE lost_items SET status = 'returned' WHERE id = ?");
    } else {
        $stmt = $conn->prepare("UPDATE found_items SET status = 'returned' WHERE id = ?");
    }
    
    $stmt->bind_param("i", $id);
    
    if (!$stmt->execute()) {
        throw new Exception('Failed to update item status');
    }
    
    $affectedRows = $stmt->affected_rows;
    $stmt->close();
    $conn->close();
    
    if ($affectedRows === 0) {
        throw new Exception('Item not found or already marked as returned');
    }
    
    echo json_encode([
        'success' => true,
        'message' => 'Item marked as returned successfully'
    ]);
    
} catch (Exception $e) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => $e->getMessage()
    ]);
}
?>