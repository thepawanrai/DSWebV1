<?php
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/includes/icons.php';

$early_price = format_inr($SITE_CONFIG['pricing']['early_enrollment']);
$regular_price = format_inr($SITE_CONFIG['pricing']['regular_enrollment']);
$bonus_value = format_inr($SITE_CONFIG['early_bonus']['standalone_value']);

$page_title = 'Terms and Conditions | ' . $SITE_CONFIG['brand_name'];
$page_description = 'Terms and Conditions for the Angel Reiki Healing Program offered by DivyaShakti Occult Sciences.';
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
              <a href="terms-and-conditions.php" class="policy-nav-link is-active">Terms &amp; Conditions</a>
              <a href="refund-policy.php" class="policy-nav-link">Refund Policy</a>
            </nav>

            <span class="section-kicker">Program Governance</span>
            <h1 class="subpage-title">Terms and Conditions</h1>
            <p class="legal-org-line">
              <strong>Organization:</strong> <?= e($SITE_CONFIG['brand_name']) ?> &middot; <strong>Program:</strong> <?= e($SITE_CONFIG['program_title']) ?>
            </p>
            <h2>1. Enrollment &amp; Confirmation</h2>
            <p>
              Submitting the registration or callback form records your interest in the program. Enrollment is confirmed strictly after verified payment of the applicable program fee (<?= e($early_price) ?> early enrollment; <?= e($regular_price) ?> regular enrollment).
            </p>
            <h2>2. Early Enrollment Bonus Condition</h2>
            <p>
              The complimentary <?= e($SITE_CONFIG['early_bonus']['title']) ?> (standalone value <?= e($bonus_value) ?>) applies strictly to qualifying enrollments completed before <?= e($SITE_CONFIG['early_bonus']['deadline_label']) ?>. Enrollments completed after this deadline do not automatically include this bonus.
            </p>
            <h2>3. Digital Product &amp; Access</h2>
            <p>
              All live online sessions, teachings, and bonus resources are digital educational offerings intended for personal learning by the enrolled student. Sharing, recording for redistribution, or reselling program content is not permitted.
            </p>
            <h2>4. Educational &amp; Spiritual Nature</h2>
            <p>
              Angel Reiki is presented as a spiritual learning and personal practice modality. It is educational in nature and does not replace medical, psychological, or legal advice, nor guarantee specific external outcomes.
            </p>
          </article>
        </div>
      </main>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
    </div>
  </body>
</html>
