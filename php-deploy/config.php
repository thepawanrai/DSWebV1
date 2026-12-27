<?php
/**
 * DivyaShakti Occult Sciences — Central PHP Configuration
 * Update values here anytime without touching template files.
 */

if (session_status() === PHP_SESSION_NONE) {
    session_set_cookie_params([
        'httponly' => true,
        'samesite' => 'Lax',
        'secure'   => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
    ]);
    session_start();
}

$SITE_CONFIG = [
    'brand_name'          => 'DivyaShakti Occult Sciences',
    'tagline'             => 'Discover the Divine Power.',
    'program_title'       => 'Angel Reiki Healing Program',
    'program_short_title' => 'Angel Reiki',
    'mentor_name'         => 'Kkomal Gupta',
    'mentor_roles'        => 'Astrologer | Numerologist | Tarot Reader | Healer | 100+ Occult Modalities Coach',
    'duration'            => '3 Days',
    'format'              => 'Live Online Group Learning Program',

    'pricing' => [
        'early_enrollment'   => 1555,
        'regular_enrollment' => 2555,
        'market_reference'   => 3555,
        'archangels_value'   => 2555,
        'cord_cutting_value' => 1555,
        'currency_symbol'    => '₹',
        'currency_code'      => 'INR',
    ],

    'early_bonus' => [
        'title'            => 'Angel Nitika Masterclass',
        'standalone_value' => 888,
        'deadline_label'   => '30 December 2026',
        'cutoff_iso'       => '2026-12-30T23:59:59+05:30',
    ],

    'assets' => [
        'logo'                => 'assets/images/divyashakti-logo.png',
        'favicon'             => 'assets/images/divyashakti-favicon.png',
        'social_logo'         => 'assets/images/divyashakti-social-logo.png',
        'mentor_photo'        => 'assets/images/mentor-kkomal-gupta.jpg',
        'hero_angel_art'      => 'assets/images/hero_three_angels_1798342683781.jpg',
        'intro_angelic_art'   => 'assets/images/intro_angelic_light_1798339625257.jpg',
        'archangel_michael'   => 'assets/images/bonus_archangel_michael_1798339629037.jpg',
        'offer_wings_art'     => 'assets/images/offer_celestial_gold_1798339627661.jpg',
        'final_cta_sanctuary' => 'assets/images/final_cta_sanctuary_1798339627700.jpg',
    ],

    'integrations' => [
        'gtm_id'                    => 'GTM-T69Z8H4T',
        'web3forms_access_key'      => 'a0cc3171-f83b-4abc-96c0-495cd50a8392',
        'google_sheets_webhook_url' => 'https://script.google.com/macros/s/AKfycbwLRKw_0fvhFEiSAH4SWQkqsWYVfDuaq-IclxVhFg25cNKzyC26w-dB_r328dYoEruz/exec',
        'payment_gateway_url'       => '', // Optional: add official checkout URL when ready
        'whatsapp_number'           => '', // Optional: e.g. '919876543210'
        'whatsapp_community_url'    => '', // Optional: e.g. 'https://chat.whatsapp.com/...'
        'support_email'             => 'discoverdivyashakti@gmail.com',
        'meta_pixel_id'             => '', // Optional
        'ga_measurement_id'         => '', // Optional
    ],

    'socials' => [
        'facebook'  => 'https://www.facebook.com/discoverdivyashakti/',
        'instagram' => 'https://www.instagram.com/discoverdivyashakti/',
        'youtube'   => 'https://www.youtube.com/@DiscoverDivyaShakti',
    ],
];

/**
 * Safely escape output for HTML contexts.
 */
function e(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

/**
 * Format Indian Rupee amount with Indian comma grouping (e.g., 8553 -> ₹8,553).
 */
function format_inr(int $amount): string
{
    global $SITE_CONFIG;
    $num = (string) abs($amount);
    $len = strlen($num);
    if ($len > 3) {
        $last3 = substr($num, -3);
        $rest = substr($num, 0, -3);
        $rest = preg_replace('/\B(?=(\d{2})+(?!\d))/', ',', $rest);
        $formatted = $rest . ',' . $last3;
    } else {
        $formatted = $num;
    }
    return ($amount < 0 ? '-' : '') . $SITE_CONFIG['pricing']['currency_symbol'] . $formatted;
}

/**
 * Build WhatsApp enquiry link when whatsapp_number is configured.
 */
function get_whatsapp_enquiry_url(): ?string
{
    global $SITE_CONFIG;
    $digits = preg_replace('/\D+/', '', $SITE_CONFIG['integrations']['whatsapp_number']);
    if (strlen($digits) < 10) {
        return null;
    }
    $full = strlen($digits) === 10 ? '91' . $digits : $digits;
    $msg = rawurlencode(
        'Hello ' . $SITE_CONFIG['brand_name'] . ', I have an enquiry regarding the ' .
        $SITE_CONFIG['program_title'] . ' mentored by ' . $SITE_CONFIG['mentor_name'] . '.'
    );
    return 'https://wa.me/' . $full . '?text=' . $msg;
}

/**
 * CSRF token helper for lead forms.
 */
function get_csrf_token(): string
{
    if (empty($_SESSION['ds_csrf_token'])) {
        $_SESSION['ds_csrf_token'] = bin2hex(random_bytes(24));
    }
    return $_SESSION['ds_csrf_token'];
}
