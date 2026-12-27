<?php
/**
 * Shared HTML <head> and Google Tag Manager header.
 * Expected optional variables: $page_title, $page_description, $body_class
 */
$page_title = $page_title ?? ($SITE_CONFIG['program_title'] . ' | ' . $SITE_CONFIG['brand_name']);
$page_description = $page_description ?? 'Join the 3-Day Live Online Angel Reiki Healing Program by DivyaShakti Occult Sciences, mentored by Kkomal Gupta. Learn Angel Reiki, 15 Archangels, prayers, healing practices, and attunement. Early enrollment ' . format_inr($SITE_CONFIG['pricing']['early_enrollment']) . '.';
$gtm_id = trim($SITE_CONFIG['integrations']['gtm_id']);
$css_version = file_exists(__DIR__ . '/../assets/css/site.css') ? filemtime(__DIR__ . '/../assets/css/site.css') : time();
?>
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
<?php if ($gtm_id !== ''): ?>
    <!-- Google Tag Manager -->
    <script async src="https://www.googletagmanager.com/gtm.js?id=<?= e($gtm_id) ?>"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
    </script>
    <!-- End Google Tag Manager -->
<?php endif; ?>
    <title><?= e($page_title) ?></title>
    <meta name="description" content="<?= e($page_description) ?>" />
    <meta property="og:title" content="<?= e($page_title) ?>" />
    <meta property="og:description" content="<?= e($page_description) ?>" />
    <meta property="og:type" content="website" />
    <meta property="og:image" content="<?= e($SITE_CONFIG['assets']['social_logo']) ?>" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="<?= e($page_title) ?>" />
    <meta name="twitter:description" content="<?= e($page_description) ?>" />
    <meta name="theme-color" content="#050505" />
    <link rel="icon" type="image/png" href="<?= e($SITE_CONFIG['assets']['favicon']) ?>" />
    <link rel="apple-touch-icon" href="<?= e($SITE_CONFIG['assets']['favicon']) ?>" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700;800&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="assets/css/site.css?v=<?= e((string) $css_version) ?>" />
  </head>
  <body class="gow-body">
<?php if ($gtm_id !== ''): ?>
    <!-- Google Tag Manager (noscript) -->
    <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=<?= e($gtm_id) ?>" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
    <!-- End Google Tag Manager (noscript) -->
<?php endif; ?>
