<?php
/**
 * Golden Future Public School - Database Connection & Security Helper
 */

$host = 'localhost';
$dbname = 'golden_future_school';
$username = 'root';
$password = '';
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$dbname;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
    $pdo = new PDO($dsn, $username, $password, $options);
} catch (\PDOException $e) {
    // In production, do not echo raw error details
    error_log("Database Connection Error: " . $e->getMessage());
}

/**
 * XSS Cleaning Helper
 */
function sanitize_input($data) {
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data, ENT_QUOTES, 'UTF-8');
    return $data;
}

/**
 * CSRF Token Generator
 */
function generate_csrf_token() {
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

/**
 * CSRF Token Verification
 */
function verify_csrf_token($token) {
    if (isset($_SESSION['csrf_token']) && hash_equals($_SESSION['csrf_token'], $token)) {
        return true;
    }
    return false;
}

/**
 * Send Admission Enquiry Notification Email
 */
function send_admission_email_notification($studentName, $parentName, $phone, $grade, $email, $message) {
    $to = "hsahu8061@gmail.com";
    $subject = "New Admission Enquiry: " . $studentName . " (" . $grade . ")";
    
    $body = "New Admission Enquiry Received:\n\n";
    $body .= "Student Name: " . $studentName . "\n";
    $body .= "Parent Name: " . $parentName . "\n";
    $body .= "Phone: " . $phone . "\n";
    $body .= "Seeking Grade: " . $grade . "\n";
    $body .= "Email: " . $email . "\n";
    $body .= "Message: " . $message . "\n";
    $body .= "Date: " . date("Y-m-d H:i:s") . "\n";
    
    $headers = "From: no-reply@goldenfutureschool.com\r\n";
    $headers .= "Reply-To: " . ($email ? $email : "no-reply@goldenfutureschool.com") . "\r\n";
    
    return mail($to, $subject, $body, $headers);
}
?>
