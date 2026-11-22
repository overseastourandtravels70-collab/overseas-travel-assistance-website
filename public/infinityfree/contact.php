<?php
/**
 * InfinityFree PHP Contact & Inquiry Processor
 * Company: Overseas Travel Assistance Nepal
 * Govt. of India Regd: 10ICYPM6628G1Z4
 * Email: overseastourandtravels70@gmail.com
 * WhatsApp: +91 9157655752 (India) | +977 9812117278 (Nepal)
 */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    echo json_encode([
        'status' => 'online',
        'service' => 'Overseas Travel Assistance - InfinityFree Form Engine',
        'email' => 'overseastourandtravels70@gmail.com',
        'whatsappIndia' => '+91 9157655752',
        'whatsappNepal' => '+977 9812117278'
    ]);
    exit;
}

// Read JSON input or standard POST form data
$rawInput = file_get_contents('php://input');
$data = json_decode($rawInput, true);

if (!$data) {
    $data = $_POST;
}

$name = isset($data['name']) ? trim(strip_tags($data['name'])) : '';
$phone = isset($data['phone']) ? trim(strip_tags($data['phone'])) : '';
$email = isset($data['email']) ? trim(strip_tags($data['email'])) : 'Not provided';
$service = isset($data['service']) ? trim(strip_tags($data['service'])) : (isset($data['serviceInterest']) ? trim(strip_tags($data['serviceInterest'])) : 'General Himalayan Inquiry');
$notes = isset($data['notes']) ? trim(strip_tags($data['notes'])) : (isset($data['message']) ? trim(strip_tags($data['message'])) : '');

if (empty($name) || empty($phone)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'error' => 'Full Name and Phone Number are required fields.'
    ]);
    exit;
}

// Prepare email message
$to = 'overseastourandtravels70@gmail.com';
$subject = "Himalayan Expedition Inquiry: {$name} - {$service}";
$headers = "From: Overseas Portal <no-reply@" . ($_SERVER['HTTP_HOST'] ?? 'infinityfreeapp.com') . ">\r\n";
$headers .= "Reply-To: " . ($email !== 'Not provided' ? $email : 'overseastourandtravels70@gmail.com') . "\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=utf-8\r\n";

$body = "=================================================\n";
$body .= "NEW INQUIRY FROM " . ($_SERVER['HTTP_HOST'] ?? 'InfinityFree Website') . "\n";
$body .= "Overseas Travel Assistance Nepal\n";
$body .= "Govt. of India Regd: 10ICYPM6628G1Z4\n";
$body .= "=================================================\n\n";
$body .= "Name: {$name}\n";
$body .= "Phone / WhatsApp: {$phone}\n";
$body .= "Email: {$email}\n";
$body .= "Interested Service: {$service}\n";
$body .= "Special Requests / Notes: {$notes}\n";
$body .= "Submission Date: " . date('Y-m-d H:i:s T') . "\n";
$body .= "Visitor IP: " . ($_SERVER['REMOTE_ADDR'] ?? 'Unknown') . "\n";
$body .= "\n=================================================\n";

// Send notification email via PHP mail()
@mail($to, $subject, $body, $headers);

// Generate WhatsApp direct links for instant chat
$whatsappText = "Hello Overseas Travel Assistance!\nName: {$name}\nPhone: {$phone}\nEmail: {$email}\nService: {$service}\nNotes: {$notes}";
$encodedText = urlencode($whatsappText);
$whatsappIndia = "https://wa.me/9157655752?text={$encodedText}";
$whatsappNepal = "https://wa.me/9779812117278?text={$encodedText}";

echo json_encode([
    'success' => true,
    'message' => 'Your inquiry has been received! Our expedition team will connect with you within 15 minutes.',
    'inquiry' => [
        'name' => $name,
        'phone' => $phone,
        'email' => $email,
        'service' => $service,
        'timestamp' => date('c')
    ],
    'whatsappRedirectIndia' => $whatsappIndia,
    'whatsappRedirectNepal' => $whatsappNepal
]);
