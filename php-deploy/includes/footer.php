      <footer class="site-footer" id="site-footer">
        <div class="container">
          <div style="display: flex; flex-direction: column; align-items: center; margin-bottom: 20px;">
            <?= render_brand_mark('footer') ?>
          </div>

          <div class="footer-disclaimer-band">
            <p>
              Angel Reiki is offered by <?= e($SITE_CONFIG['brand_name']) ?> as a spiritual learning and personal practice modality. Content is educational in nature and does not constitute medical, psychological, or legal advice, nor does it guarantee specific external or healing outcomes. This site is not part of and/or endorsed by Meta&trade; or Facebook&trade;.
            </p>
          </div>

          <div class="footer-bottom">
            <nav class="footer-links-row" aria-label="Legal Pages">
              <a href="privacy-policy.php" class="footer-link">Privacy Policy</a>
              <span class="footer-link-sep" aria-hidden="true">&middot;</span>
              <a href="terms-and-conditions.php" class="footer-link">Terms and Conditions</a>
              <span class="footer-link-sep" aria-hidden="true">&middot;</span>
              <a href="refund-policy.php" class="footer-link">Refund Policy</a>
            </nav>
            <p class="footer-copyright">
              &copy; <?= date('Y') ?> <?= e($SITE_CONFIG['brand_name']) ?>. All Rights Reserved. Developed by
              <a
                href="https://www.astroexperts.online"
                target="_blank"
                rel="noopener noreferrer"
                style="color: var(--ds-gold-champagne); text-decoration: none; font-weight: 500;"
              >Astro Experts</a>.
            </p>
          </div>
        </div>
      </footer>
