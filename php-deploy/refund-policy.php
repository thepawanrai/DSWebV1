<?php
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/includes/icons.php';

$support_email = $SITE_CONFIG['integrations']['support_email'] !== ''
    ? $SITE_CONFIG['integrations']['support_email']
    : 'our official DivyaShakti support channel';

$page_title = 'Refund Policy | ' . $SITE_CONFIG['brand_name'];
$page_description = 'No-Refund policy for digital educational products offered by DivyaShakti Occult Sciences.';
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
              <a href="privacy-policy.php" class="policy-nav-link">Privacy Policy</a>
              <a href="terms-and-conditions.php" class="policy-nav-link">Terms &amp; Conditions</a>
              <a href="refund-policy.php" class="policy-nav-link is-active">Refund Policy</a>
            </nav>

            <span class="section-kicker">Enrollment Policy</span>
            <h1 class="subpage-title">Refund Policy</h1>
            <p class="legal-org-line">
              <strong>Organization:</strong> <?= e($SITE_CONFIG['brand_name']) ?> &middot; <strong>Program:</strong> <?= e($SITE_CONFIG['program_title']) ?>
            </p>
            <h2>1. No-Refund Policy (Digital Product)</h2>
            <p>
              The <?= e($SITE_CONFIG['program_title']) ?>, along with all live online sessions, guided practices, and associated bonuses offered by <?= e($SITE_CONFIG['brand_name']) ?>, is a digital educational product. Due to the nature of the business, we do not offer any refund after we receive the payment or funds from the student.
            </p>
            <p>
              We encourage all prospective learners to carefully review the complete program syllabus, schedule information, and frequently asked questions on our landing page before completing payment.
            </p>
            <h2>2. Duplicate or Failed Transactions</h2>
            <p>
              If a payment is debited more than once due to a technical or banking error, please reach out via <?= e($support_email) ?> with your transaction details so our team can verify and reconcile the duplicate charge.
            </p>
          </article>
        </div>
      </main>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
    </div>
  </body>
</html>
