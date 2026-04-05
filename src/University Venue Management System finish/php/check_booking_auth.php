<?php
// Booking Authentication Check - check_booking_auth.php

session_start();
require_once 'auth.php';

header('Content-Type: application/json');

$auth = new AuthSystem();

// Check if user is authenticated
if (!$auth->isAuthenticated()) {
    echo json_encode([
        'authenticated' => false,
        'message' => 'Please login to book venues'
    ]);
    exit;
}

// Return user info if authenticated
echo json_encode([
    'authenticated' => true,
    'user' => $auth->getCurrentUser()
]);
?>

