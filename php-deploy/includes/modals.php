<?php
$csrf_token = get_csrf_token();
$early_price = format_inr($SITE_CONFIG['pricing']['early_enrollment']);
$has_gateway = trim($SITE_CONFIG['integrations']['payment_gateway_url']) !== '';
?>
      <!-- Enrollment Modal -->
      <div
        class="enrol-modal-backdrop"
        id="enrol-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="enrol-modal-title"
        hidden
      >
        <div class="enrol-modal-dialog split-modal-dialog">
          <div class="split-modal-media" aria-hidden="true">
            <img
              src="<?= e($SITE_CONFIG['assets']['hero_angel_art']) ?>"
              alt="Three serene luminous angels representing Angel Reiki Healing"
              class="split-modal-img"
              referrerpolicy="no-referrer"
            />
          </div>

          <div class="split-modal-content">
            <button type="button" class="enrol-modal-close" data-modal-close="enrol-modal" aria-label="Close enrollment form"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>

            <div class="modal-logo-wrap">
              <?= render_brand_mark('header') ?>
            </div>
            <h3 class="split-modal-title" id="enrol-modal-title">Secure Your Enrollment</h3>
            <p class="split-modal-sub">
              <?= e($SITE_CONFIG['program_title']) ?> · <?= e($SITE_CONFIG['duration']) ?> Live Online · Early Offer <?= e($early_price) ?>
            </p>

            <form action="submit-lead.php" method="POST" id="enrol-form" novalidate>
              <input type="hidden" name="csrf_token" value="<?= e($csrf_token) ?>" />
              <input type="hidden" name="submission_type" value="enrollment" />
              <input type="hidden" name="source" id="enrol-source" value="landing_page" />
              <input type="hidden" name="utm_source" value="" />
              <input type="hidden" name="utm_medium" value="" />
              <input type="hidden" name="utm_campaign" value="" />
              <input type="hidden" name="utm_content" value="" />
              <input type="hidden" name="utm_term" value="" />
              <input type="hidden" name="fbclid" value="" />
              <input type="checkbox" name="botcheck" class="hp-field" tabindex="-1" autocomplete="off" aria-hidden="true" value="1" />

              <div class="split-form-stack">
                <div class="form-field">
                  <div class="split-input-wrap" data-wrap="fullName">
                    <?= render_icon('user', 17, 'split-input-icon', 1.9) ?>
                    <input type="text" id="enrol-full-name" name="fullName" aria-label="Name" class="split-input" placeholder="Name" required />
                  </div>
                  <span class="field-error" data-error="fullName"></span>
                </div>

                <div class="form-field">
                  <div class="split-input-wrap split-phone-wrap" data-wrap="phone">
                    <span class="split-phone-prefix">
                      <?= render_icon('phone', 16, '', 1.9) ?>
                      <span>+91</span>
                    </span>
                    <input type="tel" id="enrol-whatsapp" name="phone" aria-label="Mobile / WhatsApp Number" class="split-input" placeholder="Mobile / WhatsApp Number" required />
                  </div>
                  <span class="field-error" data-error="phone"></span>
                </div>

                <div class="form-field">
                  <div class="split-input-wrap" data-wrap="email">
                    <?= render_icon('mail', 17, 'split-input-icon', 1.9) ?>
                    <input type="email" id="enrol-email" name="email" aria-label="Email ID (optional)" class="split-input" placeholder="Email ID (optional)" />
                  </div>
                  <span class="field-error" data-error="email"></span>
                </div>

                <div class="form-field">
                  <div class="split-input-wrap" data-wrap="city">
                    <?= render_icon('map-pin', 17, 'split-input-icon', 1.9) ?>
                    <input type="text" id="enrol-city" name="city" aria-label="City (optional)" class="split-input" placeholder="City (optional)" />
                  </div>
                  <span class="field-error" data-error="city"></span>
                </div>

                <div class="form-field">
                  <select id="enrol-background" name="background" aria-label="What best describes you?" class="form-select split-select" data-wrap="background" required>
                    <option value="">What best describes you?</option>
<?php foreach ($BACKGROUND_OPTIONS as $opt): ?>
                    <option value="<?= e($opt) ?>"><?= e($opt) ?></option>
<?php endforeach; ?>
                  </select>
                  <span class="field-error" data-error="background"></span>
                </div>

                <div class="form-alert form-alert-error" data-submit-error role="alert" hidden></div>

                <button type="submit" class="btn btn-primary btn-lg btn-block split-modal-cta" data-default-label="<?= e($has_gateway ? 'Proceed to Payment - ' . $early_price : 'Submit Enrollment Request - ' . $early_price) ?>">
                  <span data-btn-label><?= e($has_gateway ? 'Proceed to Payment - ' . $early_price : 'Submit Enrollment Request - ' . $early_price) ?></span>
                  <?= render_icon('arrow-right', 17, '', 2.3) ?>
                </button>
              </div>
            </form>

            <ul class="split-trust-list">
              <li>
                <span>Teaching Occult Sciences since 2026 (100+ Modalities)</span>
              </li>
            </ul>

            <button type="button" class="split-dismiss-link" data-modal-close="enrol-modal">
              Not now? Close this, you can fill it anytime later.
            </button>
          </div>
        </div>
      </div>

      <!-- Exit-Intent Callback Modal -->
      <div
        class="enrol-modal-backdrop"
        id="exit-intent-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="exit-intent-title"
        hidden
      >
        <div class="enrol-modal-dialog split-modal-dialog exit-modal-dialog">
          <div class="split-modal-media" aria-hidden="true">
            <img
              src="<?= e($SITE_CONFIG['assets']['hero_angel_art']) ?>"
              alt="Three serene luminous angels representing Angel Reiki Healing"
              class="split-modal-img"
              referrerpolicy="no-referrer"
            />
          </div>

          <div class="split-modal-content">
            <button type="button" class="enrol-modal-close" data-modal-close="exit-intent-modal" aria-label="Close popup"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>

            <div class="modal-logo-wrap">
              <?= render_brand_mark('header') ?>
            </div>

            <h3 class="split-modal-title" id="exit-intent-title">Before You Leave - Get Program Details</h3>
            <p class="split-modal-sub">Share your details and our team will get in touch with you.</p>

            <form action="submit-lead.php" method="POST" id="exit-form" novalidate>
              <input type="hidden" name="csrf_token" value="<?= e($csrf_token) ?>" />
              <input type="hidden" name="submission_type" value="callback" />
              <input type="hidden" name="source" value="exit_intent_popup" />
              <input type="hidden" name="utm_source" value="" />
              <input type="hidden" name="utm_medium" value="" />
              <input type="hidden" name="utm_campaign" value="" />
              <input type="hidden" name="utm_content" value="" />
              <input type="hidden" name="utm_term" value="" />
              <input type="hidden" name="fbclid" value="" />
              <input type="checkbox" name="botcheck" class="hp-field" tabindex="-1" autocomplete="off" aria-hidden="true" value="1" />

              <div class="split-form-stack">
                <div class="form-field">
                  <div class="split-input-wrap" data-wrap="fullName">
                    <?= render_icon('user', 17, 'split-input-icon', 1.9) ?>
                    <input type="text" id="exit-full-name" name="fullName" aria-label="Name" class="split-input" placeholder="Name" required />
                  </div>
                  <span class="field-error" data-error="fullName"></span>
                </div>

                <div class="form-field">
                  <div class="split-input-wrap" data-wrap="email">
                    <?= render_icon('mail', 17, 'split-input-icon', 1.9) ?>
                    <input type="email" id="exit-email" name="email" aria-label="Email address (optional)" class="split-input" placeholder="Email address (optional)" />
                  </div>
                  <span class="field-error" data-error="email"></span>
                </div>

                <div class="form-field">
                  <div class="split-input-wrap split-phone-wrap" data-wrap="phone">
                    <span class="split-phone-prefix">
                      <?= render_icon('phone', 16, '', 1.9) ?>
                      <span>+91</span>
                    </span>
                    <input type="tel" id="exit-phone" name="phone" aria-label="Mobile number" class="split-input" placeholder="Mobile number" required />
                  </div>
                  <span class="field-error" data-error="phone"></span>
                </div>

                <div class="form-alert form-alert-error" data-submit-error role="alert" hidden></div>

                <button type="submit" class="btn btn-primary btn-lg btn-block split-modal-cta" data-default-label="Request a Call Back">
                  <span data-btn-label>Request a Call Back</span>
                  <?= render_icon('arrow-right', 17, '', 2.3) ?>
                </button>
              </div>
            </form>

            <ul class="split-trust-list">
              <li>
                <span>Teaching Occult Sciences since 2026 (100+ Modalities)</span>
              </li>
            </ul>

            <button type="button" class="split-dismiss-link" data-modal-close="exit-intent-modal">
              Not now? Close this, you can fill it anytime later.
            </button>
          </div>
        </div>
      </div>
