<?php
// Authentication System - auth.php

session_start();
require_once 'db-connect.php';

class AuthSystem {
    private $db;
    
    public function __construct() {
        $this->db = Database::getInstance();
    }
    
    /**
     * Register a new user
     */
    public function register($userData) {
        try {
            // Check if user already exists
            $existingUser = $this->db->selectOne(
                "SELECT id FROM users WHERE email = ?", 
                [$userData['email']]
            );
            
            if ($existingUser) {
                throw new Exception('User with this email already exists');
            }
            
            // Hash password
            $passwordHash = password_hash($userData['password'], PASSWORD_DEFAULT);
            
            // Insert new user
            $userId = $this->db->insert('users', [
                'full_name' => $userData['full_name'],
                'email' => $userData['email'],
                'password_hash' => $passwordHash,
                'user_type' => $userData['user_type'],
                'department' => $userData['department'] ?? null,
                'phone' => $userData['phone'] ?? null
            ]);
            
            if ($userId) {
                return [
                    'success' => true,
                    'message' => 'Registration successful',
                    'user_id' => $userId
                ];
            } else {
                throw new Exception('Failed to create user account');
            }
            
        } catch (Exception $e) {
            return [
                'success' => false,
                'message' => $e->getMessage()
            ];
        }
    }
    
    /**
     * Login user
     */
    public function login($email, $password) {
        try {
            // Get user from database
            $user = $this->db->selectOne(
                "SELECT * FROM users WHERE email = ? AND is_active = 1", 
                [$email]
            );
            
            if (!$user) {
                throw new Exception('Invalid email or password');
            }
            
            // Verify password
            if (!password_verify($password, $user['password_hash'])) {
                throw new Exception('Invalid email or password');
            }
            
            // Create session
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['user_email'] = $user['email'];
            $_SESSION['user_name'] = $user['full_name'];
            $_SESSION['user_type'] = $user['user_type'];
            $_SESSION['logged_in'] = true;
            
            // Remove password hash from returned data
            unset($user['password_hash']);
            
            return [
                'success' => true,
                'message' => 'Login successful',
                'user' => $user
            ];
            
        } catch (Exception $e) {
            return [
                'success' => false,
                'message' => $e->getMessage()
            ];
        }
    }
    
    /**
     * Logout user
     */
    public function logout() {
        session_destroy();
        return [
            'success' => true,
            'message' => 'Logged out successfully'
        ];
    }
    
    /**
     * Check if user is authenticated
     */
    public function isAuthenticated() {
        return isset($_SESSION['logged_in']) && $_SESSION['logged_in'] === true;
    }
    
    /**
     * Get current user
     */
    public function getCurrentUser() {
        if (!$this->isAuthenticated()) {
            return null;
        }
        
        $user = $this->db->selectOne(
            "SELECT id, full_name, email, user_type, department, phone, created_at FROM users WHERE id = ?", 
            [$_SESSION['user_id']]
        );
        
        return $user;
    }
    
    /**
     * Check if user has specific role
     */
    public function hasRole($role) {
        return $this->isAuthenticated() && $_SESSION['user_type'] === $role;
    }
    
    /**
     * Require authentication
     */
    public function requireAuth() {
        if (!$this->isAuthenticated()) {
            http_response_code(401);
            echo json_encode([
                'success' => false,
                'message' => 'Authentication required'
            ]);
            exit;
        }
    }
    
    /**
     * Require specific role
     */
    public function requireRole($role) {
        $this->requireAuth();
        
        if (!$this->hasRole($role)) {
            http_response_code(403);
            echo json_encode([
                'success' => false,
                'message' => 'Insufficient permissions'
            ]);
            exit;
        }
    }
}

// Handle AJAX requests
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    header('Content-Type: application/json');
    
    $auth = new AuthSystem();
    $action = $_POST['action'] ?? '';
    
    switch ($action) {
        case 'register':
            $result = $auth->register($_POST);
            echo json_encode($result);
            break;
            
        case 'login':
            $result = $auth->login($_POST['email'], $_POST['password']);
            echo json_encode($result);
            break;
            
        case 'logout':
            $result = $auth->logout();
            echo json_encode($result);
            break;
            
        case 'check_auth':
            echo json_encode([
                'authenticated' => $auth->isAuthenticated(),
                'user' => $auth->getCurrentUser()
            ]);
            break;
            
        default:
            echo json_encode([
                'success' => false,
                'message' => 'Invalid action'
            ]);
    }
    exit;
}

// Handle GET requests for session check
if ($_SERVER['REQUEST_METHOD'] === 'GET' && isset($_GET['action'])) {
    header('Content-Type: application/json');
    
    $auth = new AuthSystem();
    
    if ($_GET['action'] === 'check_auth') {
        echo json_encode([
            'authenticated' => $auth->isAuthenticated(),
            'user' => $auth->getCurrentUser()
        ]);
    }
    exit;
}
?>

