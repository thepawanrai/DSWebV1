<?php
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/includes/icons.php';

$last = $_SESSION['ds_last_submission'] ?? null;
$submission_type = ($last['submissionType'] ?? 'enrollment') === 'callback' ? 'callback' : 'enrollment';
$full_name = trim((string) ($last['fullName'] ?? ''));

$early_price = format_inr($SITE_CONFIG['pricing']['early_enrollment']);
$payment_url = trim($SITE_CONFIG['integrations']['payment_gateway_url']);
$wa_community_url = trim($SITE_CONFIG['integrations']['whatsapp_community_url']);
if ($wa_community_url === '') {
    $wa_community_url = get_whatsapp_enquiry_url() ?? '';
}

$page_title = 'Thank You | ' . $SITE_CONFIG['brand_name'];
$page_description = 'Thank you for submitting your interest in the Angel Reiki Healing Program by DivyaShakti Occult Sciences.';
require_once __DIR__ . '/includes/header.php';
?>
    <div class="subpage-shell">
      <header class="site-header subpage-header">
        <div class="container header-inner subpage-header-centered">
          <a href="index.php" aria-label="<?= e($SITE_CONFIG['brand_name']) ?> Home">
            <?= render_brand_mark('header') ?>
          </a>
        </div>
      </header>

      <main class="subpage-main">
        <div class="container">
          <section class="subpage-card thankyou-card">
            <div class="thankyou-icon-wrap" aria-hidden="true">
              <?= render_icon('check-circle', 38, '', 2) ?>
            </div>

            <span class="section-kicker">
              <?= $submission_type === 'callback' ? 'Request Received' : 'Thank You' ?>
            </span>
            <h1 class="subpage-title">
              Thank You<?= $full_name !== '' ? ', ' . e($full_name) : '' ?>!
            </h1>
            <p class="subpage-lead">
              <?php if ($submission_type === 'callback'): ?>
                Your callback request has been received. Our DivyaShakti team will connect with you shortly with complete program details.
              <?php else: ?>
                We have received your enrollment interest for the Angel Reiki Healing Program. Our DivyaShakti team will reach out to you with the next steps.
              <?php endif; ?>
            </p>

<?php if ($payment_url !== ''): ?>
            <div class="subpage-actions" style="margin-bottom: 28px;">
              <a href="<?= e($payment_url) ?>" target="_top" rel="noopener noreferrer" class="btn btn-primary btn-lg">
                PROCEED TO PAYMENT - <?= e($early_price) ?>
                <?= render_icon('arrow-right', 17, '', 2.3) ?>
              </a>
            </div>
<?php endif; ?>

            <div class="thankyou-community-card">
              <div class="thankyou-wa-icon" aria-hidden="true">
                <?= render_icon('whatsapp', 26) ?>
              </div>
              <h2 class="thankyou-community-title">Join DivyaShakti WhatsApp Community</h2>
              <p class="thankyou-community-sub">
                Get spiritual updates, upcoming live session reminders, and guided insights directly from <?= e($SITE_CONFIG['brand_name']) ?>.
              </p>
<?php if ($wa_community_url !== ''): ?>
              <a href="<?= e($wa_community_url) ?>" target="_blank" rel="noopener noreferrer" class="btn thankyou-wa-btn">
                <span>Join WhatsApp Community</span>
                <?= render_icon('external-link', 16) ?>
              </a>
<?php else: ?>
              <button type="button" class="btn thankyou-wa-btn" id="wa-community-trigger">
                <span>Join WhatsApp Community</span>
                <?= render_icon('external-link', 16) ?>
              </button>
              <p class="thankyou-wa-pending" id="wa-community-notice" role="status" hidden>
                The official DivyaShakti WhatsApp community invite link will be shared with you directly by our team.
              </p>
<?php endif; ?>
            </div>

            <div class="thankyou-social-block">
              <h2 class="thankyou-social-heading">Connect With DivyaShakti</h2>
              <p class="thankyou-social-sub">
                Follow our official channels for daily spiritual insights, updates, and live sessions.
              </p>
              <div class="thankyou-social-grid">
                <a href="<?= e($SITE_CONFIG['socials']['facebook']) ?>" target="_blank" rel="noopener noreferrer" class="thankyou-social-card is-facebook">
                  <span class="thankyou-social-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.2h2.8V22h3.4z" />
                    </svg>
                  </span>
                  <span class="thankyou-social-text">
                    <strong>Facebook</strong>
                    <span>@discoverdivyashakti</span>
                  </span>
                </a>

                <a href="<?= e($SITE_CONFIG['socials']['instagram']) ?>" target="_blank" rel="noopener noreferrer" class="thankyou-social-card is-instagram">
                  <span class="thankyou-social-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                      <circle cx="12" cy="12" r="4.2" />
                      <circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none" />
                    </svg>
                  </span>
                  <span class="thankyou-social-text">
                    <strong>Instagram</strong>
                    <span>@discoverdivyashakti</span>
                  </span>
                </a>

                <a href="<?= e($SITE_CONFIG['socials']['youtube']) ?>" target="_blank" rel="noopener noreferrer" class="thankyou-social-card is-youtube">
                  <span class="thankyou-social-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.1V8.9l5.2 3.1-5.2 3.1z" />
                    </svg>
                  </span>
                  <span class="thankyou-social-text">
                    <strong>YouTube</strong>
                    <span>@DiscoverDivyaShakti</span>
                  </span>
                </a>
              </div>
            </div>

            <div class="subpage-actions">
              <a href="index.php" class="btn btn-outline-dark subpage-back-link">
                <?= render_icon('arrow-left', 16) ?>
                <span>Back to Home</span>
              </a>
            </div>
          </section>
        </div>
      </main>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
    </div>
    <script>
      (function () {
        var btn = document.getElementById('wa-community-trigger');
        var notice = document.getElementById('wa-community-notice');
        if (btn && notice) {
          btn.addEventListener('click', function () {
            notice.hidden = false;
          });
        }
      })();
    </script>
  </body>
</html>
