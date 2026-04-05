<?php
// save_booking.php - Handle venue booking submissions

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once 'config.php';
require_once 'db-connect.php';

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit();
}

try {
    // Get JSON input
    $input = file_get_contents('php://input');
    $data = json_decode($input, true);
    
    // Validate required fields
    $required_fields = ['venueId', 'eventName', 'date', 'startTime', 'endTime', 'attendees'];
    foreach ($required_fields as $field) {
        if (!isset($data[$field]) || empty($data[$field])) {
            throw new Exception("Missing required field: $field");
        }
    }
    
    // Sanitize and validate data
    $venue_id = (int) $data['venueId'];
    $event_name = sanitize($data['eventName']);
    $booking_date = $data['date'];
    $start_time = $data['startTime'];
    $end_time = $data['endTime'];
    $attendees = (int) $data['attendees'];
    $requirements = isset($data['requirements']) ? sanitize($data['requirements']) : '';
    
    // Validate date format
    if (!DateTime::createFromFormat('Y-m-d', $booking_date)) {
        throw new Exception('Invalid date format');
    }
    
    // Validate time format
    if (!DateTime::createFromFormat('H:i', $start_time) || !DateTime::createFromFormat('H:i', $end_time)) {
        throw new Exception('Invalid time format');
    }
    
    // Check if end time is after start time
    if (strtotime($end_time) <= strtotime($start_time)) {
        throw new Exception('End time must be after start time');
    }
    
    // Check if booking date is not in the past
    if (strtotime($booking_date) < strtotime(date('Y-m-d'))) {
        throw new Exception('Cannot book venues for past dates');
    }
    
    // Get database instance
    $db = Database::getInstance();
    
    // Check if venue exists
    $venue = $db->selectOne("SELECT * FROM venues WHERE id = ? AND status = 'available'", [$venue_id]);
    if (!$venue) {
        throw new Exception('Venue not found or not available');
    }
    
    // Check venue capacity
    if ($attendees > $venue['capacity']) {
        throw new Exception("Number of attendees ({$attendees}) exceeds venue capacity ({$venue['capacity']})");
    }
    
    // Check for booking conflicts
    $conflict_check = $db->selectOne("
        SELECT COUNT(*) as conflicts 
        FROM bookings 
        WHERE venue_id = ? 
        AND booking_date = ? 
        AND status IN ('confirmed', 'pending')
        AND (
            (start_time <= ? AND end_time > ?) OR
            (start_time < ? AND end_time >= ?) OR
            (start_time >= ? AND end_time <= ?)
        )
    ", [
        $venue_id, $booking_date, 
        $start_time, $start_time,
        $end_time, $end_time,
        $start_time, $end_time
    ]);
    
    if ($conflict_check && $conflict_check['conflicts'] > 0) {
        throw new Exception('This time slot is already booked');
    }
    
    // Calculate total cost (simplified calculation)
    $hours = (strtotime($end_time) - strtotime($start_time)) / 3600;
    $total_cost = $hours * $venue['price_per_hour'];
    
    // Since we removed authentication, we'll use a default user_id of 1 (admin)
    // In a real scenario, you might want to collect user information in the booking form
    $user_id = 1;
    
    // Prepare booking data
    $booking_data = [
        'user_id' => $user_id,
        'venue_id' => $venue_id,
        'event_name' => $event_name,
        'booking_date' => $booking_date,
        'start_time' => $start_time,
        'end_time' => $end_time,
        'attendees' => $attendees,
        'requirements' => $requirements,
        'status' => 'confirmed', // Auto-confirm since no authentication
        'total_cost' => $total_cost,
        'payment_status' => 'pending'
    ];
    
    // Insert booking into database
    $booking_id = $db->insert('bookings', $booking_data);
    
    if ($booking_id) {
        // Success response
        echo json_encode([
            'success' => true,
            'message' => 'Booking confirmed successfully!',
            'booking_id' => $booking_id,
            'booking_details' => [
                'venue_name' => $venue['name'],
                'event_name' => $event_name,
                'date' => $booking_date,
                'start_time' => $start_time,
                'end_time' => $end_time,
                'attendees' => $attendees,
                'total_cost' => $total_cost
            ]
        ]);
    } else {
        throw new Exception('Failed to save booking to database');
    }
    
} catch (Exception $e) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => $e->getMessage()
    ]);
}
?>

