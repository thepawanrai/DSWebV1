<?php
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/includes/icons.php';

$early_price = format_inr($SITE_CONFIG['pricing']['early_enrollment']);
$support_email = $SITE_CONFIG['integrations']['support_email'] !== ''
    ? $SITE_CONFIG['integrations']['support_email']
    : 'our official DivyaShakti support channel';

$page_title = 'Privacy Policy | ' . $SITE_CONFIG['brand_name'];
$page_description = 'Privacy Policy for the Angel Reiki Healing Program offered by DivyaShakti Occult Sciences.';
require_once __DIR__ . '/includes/header.php';
?>
    <div class="subpage-shell">
      <header class="site-header subpage-header">
        <div class="container header-inner">
          <a href="index.php" aria-label="<?= e($SITE_CONFIG['brand_name']) ?> Home">
            <?= render_brand_mark('header') ?>
          </a>
          <a href="index.php" class="btn btn-outline-dark btn-sm subpage-back-link">
            <?= render_icon('arrow-left', 15) ?>
            <span>Back to Home</span>
          </a>
        </div>
      </header>

      <main class="subpage-main">
        <div class="container">
          <article class="subpage-card legal-prose">
            <nav class="policy-nav-links" aria-label="Legal policies">
              <a href="privacy-policy.php" class="policy-nav-link is-active">Privacy Policy</a>
              <a href="terms-and-conditions.php" class="policy-nav-link">Terms &amp; Conditions</a>
              <a href="refund-policy.php" class="policy-nav-link">Refund Policy</a>
            </nav>

            <span class="section-kicker">Legal &amp; Compliance</span>
            <h1 class="subpage-title">Privacy Policy</h1>
            <p class="legal-org-line">
              <strong>Organization:</strong> <?= e($SITE_CONFIG['brand_name']) ?>
            </p>
            <h2>1. Information We Collect</h2>
            <p>
              When you register or request a callback for the <?= e($SITE_CONFIG['program_title']) ?>, we collect the information you voluntarily provide, including your full name, mobile/WhatsApp number, city, email ID, and learning background.
            </p>
            <h2>2. How We Use Your Information</h2>
            <p>
              Your details are used strictly to process your program enrollment, verify your <?= e($early_price) ?> fee payment once checkout is connected, respond to your enquiries, and share official program instructions from <?= e($SITE_CONFIG['brand_name']) ?>. We do not sell or rent personal contact details to third parties.
            </p>
            <h2>3. Data Protection &amp; Retention</h2>
            <p>
              We take reasonable administrative and technical measures to safeguard your personal information and retain it only as long as necessary to deliver the program, fulfill support requests, or meet applicable legal requirements.
            </p>
            <h2>4. Contact</h2>
            <p>For privacy inquiries or data requests, please reach out via <?= e($support_email) ?>.</p>
          </article>
        </div>
      </main>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
    </div>
  </body>
</html>
