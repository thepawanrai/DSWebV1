<?php
/**
 * Server-side PHP Lead Processor
 * Validates form input, forwards to Web3Forms + Google Sheets Apps Script,
 * stores minimal session greeting for thank-you.php, and supports AJAX or standard POST.
 */

require_once __DIR__ . '/config.php';

$is_ajax = (
    !empty($_SERVER['HTTP_X_REQUESTED_WITH']) &&
    strtolower($_SERVER['HTTP_X_REQUESTED_WITH']) === 'xmlhttprequest'
) || (
    isset($_SERVER['HTTP_ACCEPT']) &&
    strpos($_SERVER['HTTP_ACCEPT'], 'application/json') !== false
);

function respond(bool $ok, string $message = '', array $extra = [], int $status = 200): void
{
    global $is_ajax;
    if ($is_ajax) {
        http_response_code($status);
        header('Content-Type: application/json; charset=UTF-8');
        echo json_encode(array_merge(['ok' => $ok, 'message' => $message], $extra));
        exit;
    }

    if ($ok) {
        header('Location: thank-you.php');
        exit;
    }

    $_SESSION['ds_form_error'] = $message !== '' ? $message : 'Unable to submit your request right now. Please try again.';
    header('Location: index.php');
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(false, 'Method not allowed.', [], 405);
}

// Honeypot check (silent success for bots)
if (!empty($_POST['botcheck'])) {
    respond(true, 'Submitted.', ['redirect' => 'thank-you.php']);
}

// Read JSON or form-encoded body
$raw_input = $_POST;
if (empty($raw_input)) {
    $json = json_decode(file_get_contents('php://input') ?: '{}', true);
    if (is_array($json)) {
        $raw_input = $json;
    }
}

$submission_type = ($raw_input['submission_type'] ?? 'enrollment') === 'callback' ? 'callback' : 'enrollment';
$full_name       = trim((string) ($raw_input['fullName'] ?? ''));
$phone_raw       = preg_replace('/\D+/', '', (string) ($raw_input['phone'] ?? ''));
$email           = trim((string) ($raw_input['email'] ?? ''));
$city            = trim((string) ($raw_input['city'] ?? ''));
$background      = trim((string) ($raw_input['background'] ?? ''));
$source          = trim((string) ($raw_input['source'] ?? 'landing_page'));

// Normalize Indian mobile number
if (strlen($phone_raw) === 12 && strpos($phone_raw, '91') === 0) {
    $phone_norm = substr($phone_raw, 2);
} elseif (strlen($phone_raw) === 11 && strpos($phone_raw, '0') === 0) {
    $phone_norm = substr($phone_raw, 1);
} else {
    $phone_norm = $phone_raw;
}

// Validation
$errors = [];
if (mb_strlen($full_name) < 2) {
    $errors['fullName'] = 'Please enter your name.';
}
if (!preg_match('/^[6-9]\d{9}$/', $phone_norm)) {
    $errors['phone'] = 'Enter a valid 10-digit Indian mobile number.';
}
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = 'Please enter a valid email address or leave blank.';
}
if ($city !== '' && mb_strlen($city) < 2) {
    $errors['city'] = 'Please enter a valid city or leave blank.';
}
if ($submission_type === 'enrollment' && $background === '') {
    $errors['background'] = 'Please select one option.';
}

if (!empty($errors)) {
    respond(false, 'Please check the highlighted fields and try again.', ['errors' => $errors], 422);
}

$submitted_at = gmdate('c');
$form_type_label = $submission_type === 'callback' ? 'Callback Request' : 'Enrollment Request';
$fee_label = format_inr($SITE_CONFIG['pricing']['early_enrollment']);

$utm = [
    'utm_source'   => substr(trim((string) ($raw_input['utm_source'] ?? '')), 0, 250),
    'utm_medium'   => substr(trim((string) ($raw_input['utm_medium'] ?? '')), 0, 250),
    'utm_campaign' => substr(trim((string) ($raw_input['utm_campaign'] ?? '')), 0, 250),
    'utm_content'  => substr(trim((string) ($raw_input['utm_content'] ?? '')), 0, 250),
    'utm_term'     => substr(trim((string) ($raw_input['utm_term'] ?? '')), 0, 250),
    'fbclid'       => substr(trim((string) ($raw_input['fbclid'] ?? '')), 0, 250),
];

/**
 * Helper to POST JSON using cURL with file_get_contents fallback.
 */
function post_json(string $url, array $payload, bool $follow_redirects = true): array
{
    $body = json_encode($payload);
    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [
            CURLOPT_POST           => true,
            CURLOPT_POSTFIELDS     => $body,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_FOLLOWLOCATION => $follow_redirects,
            CURLOPT_TIMEOUT        => 12,
            CURLOPT_HTTPHEADER     => [
                'Content-Type: application/json',
                'Accept: application/json',
            ],
        ]);
        $resp = curl_exec($ch);
        $code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
        $err  = curl_error($ch);
        curl_close($ch);
        return ['code' => $code, 'body' => $resp !== false ? (string) $resp : '', 'error' => $err];
    }

    $ctx = stream_context_create([
        'http' => [
            'method'        => 'POST',
            'header'        => "Content-Type: application/json\r\nAccept: application/json\r\n",
            'content'       => $body,
            'timeout'       => 12,
            'ignore_errors' => true,
        ],
    ]);
    $resp = @file_get_contents($url, false, $ctx);
    return ['code' => $resp !== false ? 200 : 0, 'body' => $resp !== false ? $resp : '', 'error' => $resp === false ? 'HTTP request failed' : ''];
}

// 1. Forward to Web3Forms
$web3_key = trim($SITE_CONFIG['integrations']['web3forms_access_key']);
$web3_ok = true;
if ($web3_key !== '') {
    $summary_lines = array_filter([
        'Form Type: ' . $form_type_label,
        'Program: ' . $SITE_CONFIG['program_title'],
        'Early Offer Fee: ' . $fee_label,
        'Name: ' . $full_name,
        'Mobile / WhatsApp: +91 ' . $phone_norm,
        $email !== '' ? 'Email: ' . $email : null,
        $city !== '' ? 'City: ' . $city : null,
        $background !== '' ? 'Background: ' . $background : null,
        'Source: ' . $source,
        'Submitted At: ' . $submitted_at,
    ]);

    $web3_payload = array_merge([
        'access_key' => $web3_key,
        'subject'    => $form_type_label . ' - ' . $full_name . ' | ' . $SITE_CONFIG['program_title'],
        'from_name'  => $SITE_CONFIG['brand_name'],
        'name'       => $full_name,
        'phone'      => '+91 ' . $phone_norm,
        'program'    => $SITE_CONFIG['program_title'],
        'fee'        => $fee_label,
        'form_type'  => $form_type_label,
        'source'     => $source,
        'message'    => implode("\n", $summary_lines),
        'botcheck'   => false,
    ], array_filter($utm));

    if ($email !== '') {
        $web3_payload['email'] = $email;
    }
    if ($city !== '') {
        $web3_payload['city'] = $city;
    }
    if ($background !== '') {
        $web3_payload['background'] = $background;
    }

    $web3_res = post_json('https://api.web3forms.com/submit', $web3_payload, true);
    $web3_data = json_decode($web3_res['body'], true);
    $web3_ok = ($web3_res['code'] >= 200 && $web3_res['code'] < 300) && !empty($web3_data['success']);
}

// 2. Forward to Google Sheets Apps Script Web App
$sheets_url = trim($SITE_CONFIG['integrations']['google_sheets_webhook_url']);
$sheets_ok = false;
if ($sheets_url !== '') {
    $sheets_payload = array_merge([
        'submittedAt' => $submitted_at,
        'formType'    => $form_type_label,
        'name'        => $full_name,
        'phone'       => '+91 ' . $phone_norm,
        'email'       => $email,
        'city'        => $city,
        'background'  => $background,
        'program'     => $SITE_CONFIG['program_title'],
        'fee'         => $fee_label,
        'source'      => $source,
    ], $utm);

    $sheets_res = post_json($sheets_url, $sheets_payload, true);
    $sheets_ok = ($sheets_res['code'] >= 200 && $sheets_res['code'] < 400);
}

if (!$web3_ok && !$sheets_ok) {
    respond(false, 'Unable to submit your request right now. Please try again in a moment.', [], 502);
}

// Store only non-sensitive greeting metadata in session
$_SESSION['ds_last_submission'] = [
    'submissionType' => $submission_type,
    'fullName'       => $full_name,
];

respond(true, 'Submitted successfully.', [
    'redirect' => 'thank-you.php',
]);
