DivyaShakti Occult Sciences — Standalone PHP Deployment Package
==============================================================

HOW TO GO LIVE (cPanel / Shared Hosting File Manager)
-----------------------------------------------------
1. Open cPanel -> File Manager -> open your `public_html` folder
   (or the subfolder/addon domain folder where you want the site live).
2. Upload `divyashakti-php-deploy.zip`.
3. Right-click the zip file -> Extract (directly into `public_html`).
4. Delete the `.zip` file after extracting. Done! Your site is live.

INCLUDED PHP PAGES
------------------
- index.php                 Main Angel Reiki landing page
- thank-you.php             Animated Thank You page (clean URL: /thank-you)
- privacy-policy.php        Privacy Policy (clean URL: /privacy-policy)
- terms-and-conditions.php  Terms & Conditions (clean URL: /terms-and-conditions)
- refund-policy.php         Digital Product No-Refund Policy (clean URL: /refund-policy)
- submit-lead.php           Server-side form handler (Web3Forms + Google Sheets)
- config.php                Central config (pricing, dates, keys, links, GTM ID)

PRE-CONFIGURED INTEGRATIONS
---------------------------
- Google Tag Manager: GTM-T69Z8H4T
- Web3Forms Access Key: configured in config.php
- Google Sheets Apps Script URL: configured in config.php
- Social Links: Facebook, Instagram, YouTube configured in config.php

OPTIONAL SETTINGS (edit `config.php`)
-------------------------------------
- `whatsapp_community_url`  Add your WhatsApp Community invite URL
- `whatsapp_number`         Add your WhatsApp number (e.g. 919876543210)
- `payment_gateway_url`     Add your checkout URL when ready

REQUIREMENTS
------------
- PHP 7.4, 8.0, 8.1, 8.2, or 8.3 (cURL recommended; automatic fallback included).
- Apache with mod_rewrite enabled (standard on cPanel) for clean URLs.
