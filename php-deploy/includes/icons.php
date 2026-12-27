<?php
/**
 * Crisp inline SVG icon helpers matching Lucide stroke icons.
 */

function render_icon(string $name, int $size = 18, string $class = '', float $stroke = 2.0): string
{
    $cls = $class !== '' ? ' class="' . e($class) . '"' : '';
    $base = '<svg width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' . $stroke . '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' . $cls . '>';

    switch ($name) {
        case 'check':
            return $base . '<path d="M20 6 9 17l-5-5"/></svg>';
        case 'chevron-down':
            return $base . '<path d="m6 9 6 6 6-6"/></svg>';
        case 'chevron-left':
            return $base . '<path d="m15 18-6-6 6-6"/></svg>';
        case 'chevron-right':
            return $base . '<path d="m9 18 6-6-6-6"/></svg>';
        case 'arrow-left':
            return $base . '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>';
        case 'arrow-right':
            return $base . '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
        case 'calendar':
            return $base . '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>';
        case 'users':
            return $base . '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>';
        case 'feather':
            return $base . '<path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/></svg>';
        case 'heart':
            return $base . '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>';
        case 'compass':
            return $base . '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>';
        case 'book':
            return $base . '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>';
        case 'eye':
            return $base . '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>';
        case 'layers':
            return $base . '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>';
        case 'video':
            return $base . '<path d="m22 8-6 4 6 4V8Z"/><rect x="2" y="6" width="14" height="12" rx="2"/></svg>';
        case 'award':
            return $base . '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>';
        case 'headphones':
            return $base . '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/></svg>';
        case 'user':
            return $base . '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';
        case 'phone':
            return $base . '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
        case 'mail':
            return $base . '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>';
        case 'map-pin':
            return $base . '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>';
        case 'external-link':
            return $base . '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>';
        case 'check-circle':
            return $base . '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>';
        case 'star':
            return '<svg width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"' . $cls . '><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
        case 'whatsapp':
            return '<svg width="' . $size . '" height="' . $size . '" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"' . $cls . '><path d="M16.004 2.667C8.64 2.667 2.671 8.636 2.671 16c0 2.347.614 4.642 1.779 6.662L2.667 29.333l6.835-1.751A13.27 13.27 0 0 0 16.004 29.333c7.363 0 13.33-5.969 13.33-13.333 0-7.364-5.967-13.333-13.33-13.333zm7.768 18.884c-.328.922-1.912 1.766-2.643 1.874-.675.1-1.529.142-2.469-.156-.569-.181-1.3-.423-2.238-.828-3.936-1.7-6.506-5.656-6.703-5.918-.196-.262-1.6-2.129-1.6-4.06 0-1.93 1.012-2.878 1.371-3.27.36-.393.784-.491 1.046-.491.262 0 .523.003.752.014.241.012.565-.092.884.674.328.786 1.113 2.716 1.211 2.912.098.196.163.425.033.687-.131.262-.196.425-.393.654-.196.229-.413.512-.589.687-.196.196-.4.409-.172.801.229.393 1.018 1.678 2.186 2.72 1.502 1.339 2.768 1.754 3.16 1.95.393.196.622.164.851-.098.229-.262.982-1.146 1.244-1.539.262-.393.523-.327.883-.196.36.131 2.29 1.08 2.683 1.276.393.196.654.294.752.458.098.164.098.949-.23 1.871z"/></svg>';
        default:
            return '';
    }
}

function render_brand_mark(string $variant = 'header'): string
{
    global $SITE_CONFIG;
    $logo = e($SITE_CONFIG['assets']['logo']);
    $social_logo = e($SITE_CONFIG['assets']['social_logo']);
    $brand = e($SITE_CONFIG['brand_name']);

    if ($variant === 'platform') {
        return '<div class="ds-social-logo-frame"><img src="' . $social_logo . '" alt="' . $brand . ' Official Logo" class="ds-social-logo-img" referrerpolicy="no-referrer" width="156" height="156" /></div>';
    }
    if ($variant === 'footer') {
        return '<img src="' . $logo . '" alt="' . $brand . '" class="ds-web-logo ds-web-logo-footer" referrerpolicy="no-referrer" />';
    }
    return '<span class="brand-lockup"><img src="' . $logo . '" alt="' . $brand . '" class="ds-web-logo ds-web-logo-header" referrerpolicy="no-referrer" /></span>';
}
