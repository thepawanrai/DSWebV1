<?php
require_once __DIR__ . '/config.php';
require_once __DIR__ . '/includes/data.php';
require_once __DIR__ . '/includes/icons.php';

$early_price   = format_inr($SITE_CONFIG['pricing']['early_enrollment']);
$regular_price = format_inr($SITE_CONFIG['pricing']['regular_enrollment']);
$market_price  = format_inr($SITE_CONFIG['pricing']['market_reference']);
$bonus_value   = format_inr($SITE_CONFIG['early_bonus']['standalone_value']);
$core_total    = $SITE_CONFIG['pricing']['market_reference'] + $SITE_CONFIG['pricing']['archangels_value'] + $SITE_CONFIG['pricing']['cord_cutting_value'];
$grand_total   = $core_total + $SITE_CONFIG['early_bonus']['standalone_value'];
$whatsapp_url  = get_whatsapp_enquiry_url();

require_once __DIR__ . '/includes/header.php';
?>
    <a class="skip-link" href="#main-content">Skip to main content</a>

    <!-- CONTINUOUS MOVING ANNOUNCEMENT TICKER -->
    <div class="date-strip" role="region" aria-label="Program Highlights">
      <div class="date-marquee-track tabular-nums">
        <div class="date-marquee-group">
          <span class="date-marquee-item">DivyaShakti Occult Sciences Presents: Angel Reiki Healing Program</span>
          <span class="date-strip-sep" aria-hidden="true">·</span>
          <span class="date-marquee-item">3-Day Live Online Group Learning Program</span>
          <span class="date-strip-sep" aria-hidden="true">·</span>
          <span class="date-marquee-item">Mentored by Kkomal Gupta · Special Early Enrollment: <?= e($early_price) ?></span>
          <span class="date-strip-sep" aria-hidden="true">·</span>
          <span class="date-marquee-item">Includes Archangel Michael Cord-Cutting Meditation Bonus</span>
          <span class="date-strip-sep" aria-hidden="true">·</span>
        </div>
        <div class="date-marquee-group" aria-hidden="true">
          <span class="date-marquee-item">DivyaShakti Occult Sciences Presents: Angel Reiki Healing Program</span>
          <span class="date-strip-sep" aria-hidden="true">·</span>
          <span class="date-marquee-item">3-Day Live Online Group Learning Program</span>
          <span class="date-strip-sep" aria-hidden="true">·</span>
          <span class="date-marquee-item">Mentored by Kkomal Gupta · Special Early Enrollment: <?= e($early_price) ?></span>
          <span class="date-strip-sep" aria-hidden="true">·</span>
          <span class="date-marquee-item">Includes Archangel Michael Cord-Cutting Meditation Bonus</span>
          <span class="date-strip-sep" aria-hidden="true">·</span>
        </div>
      </div>
    </div>

    <!-- HEADER & NAVIGATION -->
    <header class="site-header" id="site-header">
      <div class="container header-inner">
        <a href="#home" aria-label="<?= e($SITE_CONFIG['brand_name']) ?> Home">
          <?= render_brand_mark('header') ?>
        </a>

        <nav class="main-nav" aria-label="Primary Navigation">
          <a href="#home" class="nav-link">Home</a>
          <a href="#about-program" class="nav-link">About</a>
          <a href="#curriculum" class="nav-link">What You Learn</a>
          <a href="#mentor" class="nav-link">Your Mentor</a>
          <a href="#program-benefits" class="nav-link">Benefits</a>
          <a href="#faqs" class="nav-link">FAQs</a>
        </nav>

        <div class="header-actions">
          <button type="button" class="btn btn-primary btn-sm header-cta tabular-nums" data-scroll-to="enrollment">
            ENROLL NOW – <?= e($early_price) ?>
          </button>
          <button
            type="button"
            class="mobile-menu-btn"
            id="mobile-menu-toggle"
            aria-expanded="false"
            aria-controls="mobile-nav-drawer"
            aria-label="Toggle menu"
          >
            <span class="menu-line"></span>
            <span class="menu-line"></span>
            <span class="menu-line"></span>
          </button>
        </div>
      </div>

      <div class="mobile-nav-drawer" id="mobile-nav-drawer" hidden>
        <nav class="container mobile-nav-links" aria-label="Mobile Navigation">
          <a href="#home" class="mobile-nav-link">Home</a>
          <a href="#about-program" class="mobile-nav-link">About the Program</a>
          <a href="#curriculum" class="mobile-nav-link">What You Will Learn</a>
          <a href="#mentor" class="mobile-nav-link">Your Mentor</a>
          <a href="#program-benefits" class="mobile-nav-link">Program Benefits</a>
          <a href="#faqs" class="mobile-nav-link">FAQs</a>
          <button type="button" class="btn btn-primary btn-block tabular-nums" data-scroll-to="enrollment">
            ENROLL NOW – <?= e($early_price) ?>
          </button>
        </nav>
      </div>
    </header>

    <main id="main-content">
      <!-- HERO SECTION -->
      <section class="hero-section" id="home">
        <img
          src="<?= e($SITE_CONFIG['assets']['favicon']) ?>"
          alt=""
          aria-hidden="true"
          class="ds-emblem-crest hero-emblem-watermark"
          referrerpolicy="no-referrer"
        />
        <div class="container">
          <div class="hero-split-grid">
            <div class="hero-head-block">
              <h1 class="hero-headline">
                Discover the World of Angels Through
                <span class="hero-headline-accent">Angel Reiki Healing</span>
              </h1>
              <p class="hero-subheadline">
                A 3-Day Live Learning Experience to Explore Angel Reiki,<br />
                Discover 15 Archangels and Learn Spiritual Healing Practices.
              </p>
            </div>

            <div class="hero-details-block">
              <ul class="hero-checklist">
<?php foreach ($HERO_HIGHLIGHTS as $item): ?>
                <li>
                  <?= render_icon('check', 16, '', 2.4) ?>
                  <span><?= e($item) ?></span>
                </li>
<?php endforeach; ?>
              </ul>

              <div class="hero-cta-group">
                <div class="hero-cta-row">
                  <button type="button" class="btn btn-primary btn-lg" data-open-modal="hero_cta">
                    SECURE YOUR ENROLLMENT NOW
                  </button>
                </div>
                <p class="hero-cta-note">Join the DivyaShakti Angel Reiki Learning Experience.</p>
              </div>
            </div>

            <div class="hero-art-col">
              <div class="hero-vsl-card">
                <div class="hero-art-frame">
                  <img
                    src="<?= e($SITE_CONFIG['assets']['hero_angel_art']) ?>"
                    alt="Classical fine-art painting of three serene luminous angels with golden wings in white robes"
                    class="hero-art-img"
                    referrerpolicy="no-referrer"
                    width="1280"
                    height="720"
                  />
                </div>
              </div>

              <div class="hero-offer-meta">
                <div class="hero-highlight-box tabular-nums">
                  <div class="hero-vsl-caption">
                    <span>Angel Reiki Healing Program</span>
                    <span style="color: var(--accent-orange)">3-Day Live</span>
                  </div>
                  <div class="hero-highlight-copy">
                    <p class="hero-highlight-title">
                      Special Early Enrollment Offer: <?= e($early_price) ?>
                      <span class="strike-price" style="font-weight: 500; font-size: 0.88em;">
                        Regular <?= e($regular_price) ?>
                      </span>
                    </p>
                    <p class="hero-highlight-sub">
                      Mentored by <strong><?= e($SITE_CONFIG['mentor_name']) ?></strong> · <?= e($SITE_CONFIG['tagline']) ?>
                    </p>
                  </div>
                </div>

                <div class="hero-meta-inline tabular-nums">
                  <span class="hero-meta-item">
                    <?= render_icon('calendar', 16) ?>
                    3-Day Group Program
                  </span>
                  <span class="hero-meta-item">
                    <?= render_icon('users', 16) ?>
                    Live Online
                  </span>
                  <span class="hero-meta-item">
                    <?= render_icon('feather', 16) ?>
                    Guided by <?= e($SITE_CONFIG['mentor_name']) ?>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- INTRODUCTION -->
      <section class="section" id="about-program">
        <div class="container">
          <div class="section-header">
            <span class="section-kicker">Program Introduction</span>
            <h2 class="section-title">What Is Angel Reiki?</h2>
            <p class="section-lead">Explore the Connection Between Angels, Spiritual Energy and Healing Practices.</p>
          </div>

          <div class="intro-card">
            <div class="intro-prose">
              <p>
                Within spiritual healing traditions, Angel Reiki is presented as a contemplative practice involving Reiki principles and a mindful connection with angelic energies. It is taught strictly as a spiritual learning and personal practice modality without scientific or medical claims.
              </p>
              <p>
                Across three structured live days with DivyaShakti Occult Sciences, learners explore the traditional foundations of angelic prayer, invocations, Reiki energy intentions, quiet meditation, and structured frameworks for self-healing and distance healing.
              </p>
              <div class="intro-pillars" style="margin-top: 22px;">
<?php foreach ($INTRO_PILLARS as $pillar): ?>
                <div class="intro-pillar-item">
                  <span class="intro-pillar-num tabular-nums"><?= e($pillar['num']) ?></span>
                  <span><?= e($pillar['text']) ?></span>
                </div>
<?php endforeach; ?>
              </div>
            </div>

            <div>
              <div class="intro-art-wrap">
                <img
                  src="<?= e($SITE_CONFIG['assets']['intro_angelic_art']) ?>"
                  alt="Classical fine-art oil painting of serene hands held gently open beneath warm natural golden light"
                  class="intro-art-img"
                  referrerpolicy="no-referrer"
                  width="640"
                  height="480"
                />
              </div>
              <p style="margin: 0; font-size: 13.5px; color: var(--ink-muted); text-align: center;">
                A calm, structured spiritual education approach focused on understanding, prayer, meditation, and disciplined practice.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- WHY LEARN ANGEL REIKI -->
      <section class="section section-dark" id="program-benefits">
        <div class="container">
          <div class="section-header">
            <span class="section-kicker">Why Learn Angel Reiki</span>
            <h2 class="section-title">Discover a New Dimension of Spiritual Learning</h2>
            <p class="section-lead">Six foundational pillars explored throughout the 3-day live online program.</p>
          </div>

          <div class="why-grid-6">
<?php foreach ($WHY_LEARN_CARDS as $card): ?>
            <article class="pain-card">
              <span class="pain-icon-box" aria-hidden="true">
                <?= render_icon($card['icon'], 22, '', 1.8) ?>
              </span>
              <div>
                <h3 class="pain-title"><?= e($card['title']) ?></h3>
                <p class="pain-desc"><?= e($card['description']) ?></p>
              </div>
            </article>
<?php endforeach; ?>
          </div>

          <p class="pain-transition">Explore structured Angel Reiki learning guided live by <?= e($SITE_CONFIG['mentor_name']) ?>.</p>

          <div class="section-cta-wrap" style="margin-top: 20px;">
            <button type="button" class="btn btn-primary btn-lg tabular-nums" data-open-modal="benefits_cta">
              SECURE YOUR ENROLLMENT – <?= e($early_price) ?>
            </button>
          </div>
        </div>
      </section>

      <!-- 8-MODULE CURRICULUM -->
      <section class="section section-alt" id="curriculum">
        <div class="container">
          <div class="section-header">
            <span class="section-kicker">Complete 8-Module Syllabus</span>
            <h2 class="section-title">What Will You Learn in the 3-Day Angel Reiki Program?</h2>
            <p class="section-lead">A Structured Learning Experience with <?= e($SITE_CONFIG['mentor_name']) ?>.</p>
          </div>

          <div class="timeline-list">
<?php foreach ($LEARNING_TIMELINE as $phase): ?>
            <div class="timeline-step">
              <span class="timeline-node tabular-nums"><?= e($phase['step']) ?></span>
              <div class="timeline-body">
                <h3 class="timeline-title"><?= e($phase['title']) ?></h3>
                <p class="timeline-desc"><?= e($phase['desc']) ?></p>
              </div>
            </div>
<?php endforeach; ?>
          </div>

          <div class="curriculum-toggle-row">
            <button type="button" class="btn btn-outline-dark btn-sm" id="toggle-all-modules">Expand All Modules</button>
          </div>

          <div class="curriculum-grid">
<?php foreach ($CURRICULUM_MODULES as $m_idx => $mod): $is_open = ($m_idx === 0 || $mod['id'] === 'module-6'); ?>
            <article class="curriculum-card">
              <header class="curriculum-card-head <?= $is_open ? 'curriculum-card-head-open' : 'curriculum-card-head-collapsible' ?>">
                <button
                  type="button"
                  class="curriculum-card-btn"
                  data-module-toggle="<?= e($mod['id']) ?>"
                  aria-expanded="<?= $is_open ? 'true' : 'false' ?>"
                  aria-controls="curriculum-panel-<?= e($mod['id']) ?>"
                >
                  <span style="display: flex; align-items: center; gap: 12px;">
                    <span class="curriculum-badge tabular-nums"><?= $m_idx + 1 ?></span>
                    <span>
                      <span style="display: block; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--accent-orange);">
                        <?= e($mod['number']) ?>
                      </span>
                      <h3 class="curriculum-card-title"><?= e($mod['title']) ?></h3>
                    </span>
                  </span>
                  <span class="curriculum-card-chevron<?= $is_open ? ' is-open' : '' ?>" aria-hidden="true">
                    <?= render_icon('chevron-down', 16, '', 2.2) ?>
                  </span>
                </button>
              </header>

              <div id="curriculum-panel-<?= e($mod['id']) ?>"<?= $is_open ? '' : ' hidden' ?>>
                <ol class="curriculum-list">
<?php foreach ($mod['points'] as $p_idx => $point): ?>
                  <li class="curriculum-item">
                    <span class="curriculum-num tabular-nums"><?= str_pad((string) ($p_idx + 1), 2, '0', STR_PAD_LEFT) ?>.</span>
                    <span class="curriculum-name"><?= e($point) ?></span>
                  </li>
<?php endforeach; ?>
                </ol>

<?php if ($mod['is_archangel']): ?>
                <div class="archangel-showcase">
                  <div class="archangel-showcase-head">
                    <h4 class="archangel-showcase-title">15 Archangels – Complete Guided Introduction</h4>
                    <p class="archangel-showcase-note">Traditional roles &amp; associations explored in depth during live class</p>
                  </div>
                  <div class="archangel-grid">
<?php foreach ($ARCHANGEL_STUDY_SLOTS as $slot): ?>
                    <div class="archangel-card">
                      <div class="archangel-thumb-wrap">
                        <img
                          src="<?= e($slot['image']) ?>"
                          alt="<?= e($slot['label']) ?> classical portrait"
                          class="archangel-thumb"
                          loading="lazy"
                          referrerpolicy="no-referrer"
                          width="480"
                          height="480"
                        />
                      </div>
                      <span class="archangel-num tabular-nums"><?= e($slot['index']) ?></span>
                      <p class="archangel-label"><?= e($slot['label']) ?></p>
                      <p class="archangel-meta"><?= e($slot['topics']) ?></p>
                    </div>
<?php endforeach; ?>
                  </div>
                </div>
<?php endif; ?>
              </div>
            </article>
<?php endforeach; ?>
          </div>

          <div class="section-cta-wrap">
            <button type="button" class="btn btn-primary btn-lg tabular-nums" data-open-modal="curriculum_cta">
              ENROLL NOW – <?= e($early_price) ?>
            </button>
          </div>
        </div>
      </section>

      <!-- EXCLUSIVE BONUS -->
      <section class="section section-booster" id="exclusive-bonus">
        <div class="container">
          <div class="section-header">
            <span class="section-kicker">Exclusive Program Bonus</span>
            <h2 class="section-title">Your Enrollment Comes With an Exclusive Bonus</h2>
            <p class="section-lead">Included with your Angel Reiki Healing Program enrollment.</p>
          </div>

          <div class="bonus-split-card">
            <div class="bonus-art-wrap">
              <img
                src="<?= e($SITE_CONFIG['assets']['archangel_michael']) ?>"
                alt="Classical fine-art painting of a dignified protective archangel with sweeping feathered wings holding a ceremonial sword in calm stillness"
                class="bonus-art-img"
                referrerpolicy="no-referrer"
                width="520"
                height="420"
              />
            </div>

            <div class="bonus-content">
              <span class="bonus-label">EXCLUSIVE PROGRAM BONUS</span>
              <h3 class="bonus-title">Archangel Michael Cord-Cutting Meditation</h3>
              <p class="bonus-desc">
                A guided meditation designed around the traditional spiritual practice of releasing perceived negative energetic attachments and cultivating emotional clarity.
              </p>
              <ul class="bonus-highlights">
<?php foreach ($MICHAEL_BONUS_HIGHLIGHTS as $hl): ?>
                <li>
                  <?= render_icon('check', 16, '', 2.4) ?>
                  <span><?= e($hl) ?></span>
                </li>
<?php endforeach; ?>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <!-- EARLY ENROLLMENT OFFER -->
      <section class="section section-dark offer-bg-section" id="early-offer">
        <img
          src="<?= e($SITE_CONFIG['assets']['offer_wings_art']) ?>"
          alt="Classical fine-art angel wing feathers on dark background"
          class="offer-bg-art"
          referrerpolicy="no-referrer"
          aria-hidden="true"
        />
        <div class="container offer-bg-content">
          <div class="section-header">
            <span class="section-kicker">Exclusive Early Enrollment Offer</span>
            <h2 class="section-title">Join Angel Reiki and Receive an Exclusive Masterclass as a Gift!</h2>
            <p class="section-lead">
              Take action on your Angel Reiki learning journey before <?= e($SITE_CONFIG['early_bonus']['deadline_label']) ?> to receive complimentary access to the bonus Masterclass.
            </p>
          </div>

          <div class="offer-grid-2">
            <article class="offer-dark-card">
              <span class="section-kicker" style="margin-bottom: 4px;">Main Program</span>
              <h3 class="pain-title" style="font-size: 22px; margin-bottom: 6px;"><?= e($SITE_CONFIG['program_title']) ?></h3>
              <p class="pain-desc"><?= e($SITE_CONFIG['duration']) ?> Live Group Learning Program · Mentored by <?= e($SITE_CONFIG['mentor_name']) ?></p>

              <div class="offer-price-rows tabular-nums">
                <div class="offer-price-row">
                  <span>Market Price</span>
                  <span class="strike-price"><?= e($market_price) ?></span>
                </div>
                <div class="offer-price-row">
                  <span>Regular Enrollment Price</span>
                  <span class="strike-price"><?= e($regular_price) ?></span>
                </div>
                <div class="offer-price-row offer-price-row-main">
                  <span>Early Enrollment Price</span>
                  <span class="offer-price-big"><?= e($early_price) ?></span>
                </div>
              </div>
            </article>

            <article class="offer-dark-card offer-dark-card-gift">
              <span class="section-kicker" style="margin-bottom: 4px;">Complimentary With Qualifying Early Enrollment</span>
              <h3 class="pain-title" style="font-size: 22px; color: var(--accent-amber); margin-bottom: 6px;"><?= e($SITE_CONFIG['early_bonus']['title']) ?></h3>
              <p class="pain-desc tabular-nums" style="color: #FFFFFF; margin-bottom: 12px;">
                Standalone value: <strong><?= e($bonus_value) ?></strong>
              </p>
              <p class="pain-desc" style="margin-bottom: 14px;">
                Available strictly for qualifying enrollments completed before
                <strong style="color: var(--accent-amber);"><?= e($SITE_CONFIG['early_bonus']['deadline_label']) ?></strong>.
                Enrollments completed after this date do not automatically include this bonus.
              </p>
            </article>
          </div>

          <div class="section-cta-wrap">
            <button type="button" class="btn btn-primary btn-lg" data-open-modal="early_offer_cta">
              CLAIM YOUR EARLY ENROLLMENT BENEFITS
            </button>
          </div>
        </div>
      </section>

      <!-- MEET YOUR MENTOR & PLATFORM -->
      <section class="section section-alt" id="mentor">
        <div class="container">
          <div class="section-header">
            <span class="section-kicker">Meet Your Mentor</span>
            <h2 class="section-title">Learn Under the Guidance of <?= e($SITE_CONFIG['mentor_name']) ?></h2>
          </div>

          <div class="mentor-platform-grid">
            <article class="trainer-card mentor-featured-card">
              <div class="trainer-photo-wrap">
                <img
                  src="<?= e($SITE_CONFIG['assets']['mentor_photo']) ?>"
                  alt="<?= e($SITE_CONFIG['mentor_name']) ?> - Mentor at <?= e($SITE_CONFIG['brand_name']) ?>"
                  class="trainer-photo-img"
                  referrerpolicy="no-referrer"
                  width="148"
                  height="148"
                />
              </div>
              <div>
                <h3 class="trainer-name" style="font-size: 24px;"><?= e($SITE_CONFIG['mentor_name']) ?></h3>
                <p class="trainer-designation"><?= e($SITE_CONFIG['mentor_roles']) ?></p>
                <p class="trainer-bio">
                  Kkomal Gupta has been teaching Occult Sciences since 2026 and has helped thousands of people explore and learn through different spiritual and Occult Science modalities over the years.
                </p>
              </div>
            </article>

            <div class="platform-card" id="about-platform">
              <div>
                <?= render_brand_mark('platform') ?>
              </div>
              <div>
                <span class="section-kicker">About The Platform</span>
                <h2 class="section-title" style="font-size: 24px; margin-bottom: 8px;"><?= e($SITE_CONFIG['brand_name']) ?></h2>
                <p class="section-lead" style="margin: 0; font-size: 15px;">
                  <strong><?= e($SITE_CONFIG['tagline']) ?></strong> DivyaShakti Occult Sciences brings together structured live education across Astrology, Numerology, Tarot Reading, Healing, and traditional Occult Science practices.
                </p>
              </div>
            </div>
          </div>

          <div class="platform-pillars-grid" aria-label="DivyaShakti Platform Features">
<?php foreach ($PLATFORM_PILLARS as $pillar):
  $icon = $pillar['id'] === 'recordings' ? 'video' : ($pillar['id'] === 'certification' ? 'award' : 'headphones');
?>
            <article class="platform-pillar-card">
              <div class="platform-pillar-icon" aria-hidden="true">
                <?= render_icon($icon, 20, '', 2) ?>
              </div>
              <h3 class="platform-pillar-title"><?= e($pillar['title']) ?></h3>
              <p class="platform-pillar-desc"><?= e($pillar['description']) ?></p>
            </article>
<?php endforeach; ?>
          </div>
        </div>
      </section>

      <!-- WHO SHOULD JOIN -->
      <section class="section" id="who-should-join">
        <div class="container">
          <div class="section-header">
            <span class="section-kicker">Who Should Join</span>
            <h2 class="section-title">Is This Program Right for You?</h2>
          </div>

          <div class="booster-grid">
<?php foreach ($AUDIENCE_CARDS as $card): ?>
            <article class="booster-card">
              <div class="booster-head">
                <span class="booster-num tabular-nums"><?= e($card['num']) ?></span>
                <h3 class="booster-title"><?= e($card['title']) ?></h3>
              </div>
              <p class="booster-desc"><?= e($card['description']) ?></p>
            </article>
<?php endforeach; ?>
          </div>
        </div>
      </section>

      <!-- WHAT YOU RECEIVE -->
      <section class="section section-alt" id="what-you-receive">
        <div class="container">
          <div class="section-header">
            <span class="section-kicker">Included With Enrollment</span>
            <h2 class="section-title">What You Receive</h2>
          </div>

          <div class="checklist-box">
            <ul class="checklist-items">
<?php foreach ($INCLUDED_CHECKLIST as $item): ?>
              <li class="checklist-item<?= $item['is_bonus'] ? ' checklist-item-bonus' : '' ?>">
                <?= render_icon('check', 18, '', 2.4) ?>
                <div>
                  <span><?= e($item['text']) ?></span>
<?php if ($item['note'] !== ''): ?>
                  <p class="checklist-item-note tabular-nums"><?= e($item['note']) ?></p>
<?php endif; ?>
                </div>
              </li>
<?php endforeach; ?>
            </ul>
          </div>
        </div>
      </section>

      <!-- LEARNER TESTIMONIALS CAROUSEL (6 ITEMS, 3 VISIBLE) -->
      <section class="section" id="testimonials">
        <div class="container">
          <div class="section-header">
            <span class="section-kicker">Learner Reflections</span>
            <h2 class="section-title">What Past Learners Share About the Experience</h2>
            <p class="section-lead">Honest reflections from spiritual seekers and practitioners who explored Angel Reiki with Kkomal Gupta.</p>
          </div>

          <div
            class="testimonials-carousel"
            id="testimonials-carousel"
            role="region"
            aria-roledescription="carousel"
            aria-label="Learner Testimonials"
            tabindex="0"
          >
            <div class="testimonials-viewport" id="testimonials-viewport">
              <div class="testimonials-track" id="testimonials-track">
<?php foreach ($TESTIMONIAL_ITEMS as $item): ?>
                <article class="testimonial-card testimonial-slide-card">
                  <div class="testimonial-top">
                    <div class="testimonial-stars" aria-label="<?= (int) $item['rating'] ?> out of 5 stars">
<?php for ($s = 0; $s < (int) $item['rating']; $s++): ?>
                      <?= render_icon('star', 15) ?>
<?php endfor; ?>
                    </div>
                    <p class="testimonial-quote">&ldquo;<?= e($item['quote']) ?>&rdquo;</p>
                  </div>

                  <div class="testimonial-author">
                    <div class="testimonial-avatar">
                      <img
                        src="<?= e($item['photo']) ?>"
                        alt="<?= e($item['name']) ?> portrait"
                        class="testimonial-avatar-img"
                        loading="eager"
                        draggable="false"
                        referrerpolicy="no-referrer"
                        width="52"
                        height="52"
                      />
                    </div>
                    <div>
                      <h3 class="testimonial-name"><?= e($item['name']) ?></h3>
                      <p class="testimonial-meta"><?= e($item['role']) ?> <span aria-hidden="true">·</span> <?= e($item['city']) ?></p>
                    </div>
                  </div>
                </article>
<?php endforeach; ?>
              </div>
            </div>

            <div class="testimonials-controls" id="testimonials-controls">
              <button type="button" class="testimonials-nav-btn" id="testimonials-prev" aria-label="Show previous testimonials">
                <?= render_icon('chevron-left', 18, '', 2.2) ?>
              </button>
              <div class="testimonials-dots-wrap">
                <div class="testimonials-dots" id="testimonials-dots" role="tablist" aria-label="Testimonial slides"></div>
                <span class="testimonials-counter tabular-nums" id="testimonials-counter"></span>
              </div>
              <button type="button" class="testimonials-nav-btn" id="testimonials-next" aria-label="Show next testimonials">
                <?= render_icon('chevron-right', 18, '', 2.2) ?>
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- PROGRAM INVESTMENT & ENROLLMENT -->
      <section class="section section-alt" id="enrollment">
        <div class="container">
          <div class="section-header">
            <span class="section-kicker">Program Investment &amp; Enrollment</span>
            <h2 class="section-title">Begin Your Angel Reiki Learning Journey</h2>
          </div>

          <div class="schedule-grid">
            <div class="schedule-box">
              <span class="schedule-label">Duration</span>
              <strong class="schedule-value"><?= e($SITE_CONFIG['duration']) ?></strong>
            </div>
            <div class="schedule-box">
              <span class="schedule-label">Format</span>
              <strong class="schedule-value">Live Online Group</strong>
            </div>
            <div class="schedule-box">
              <span class="schedule-label">Market Price</span>
              <strong class="schedule-value strike-price tabular-nums"><?= e(format_inr($grand_total)) ?></strong>
            </div>
            <div class="schedule-box">
              <span class="schedule-label">Early Offer Price</span>
              <strong class="schedule-value schedule-value-highlight tabular-nums"><?= e($early_price) ?></strong>
            </div>
          </div>

          <div class="value-compare-card tabular-nums" aria-label="Program Value Comparison">
            <div class="value-compare-head">
              <span class="section-kicker" style="margin-bottom: 4px;">Complete Value Comparison</span>
              <h3 class="value-compare-title">Everything Included With Your Enrollment</h3>
            </div>

            <div class="value-compare-list">
              <div class="value-compare-row">
                <div class="value-compare-item">
                  <span class="value-compare-num">01</span>
                  <div>
                    <p class="value-compare-name">Angel Reiki Healing Program (3 Days Live)</p>
                    <p class="value-compare-sub">Complete live online guided training &amp; attunement</p>
                  </div>
                </div>
                <div class="value-compare-price-col">
                  <span class="value-compare-amount strike-price"><?= e(format_inr($SITE_CONFIG['pricing']['market_reference'])) ?></span>
                  <span class="value-compare-tag">Included</span>
                </div>
              </div>

              <div class="value-compare-row">
                <div class="value-compare-item">
                  <span class="value-compare-num">02</span>
                  <div>
                    <p class="value-compare-name">Archangels Healing (15 Archangels)</p>
                    <p class="value-compare-sub">Guided study of all 15 Archangels &amp; healing associations</p>
                  </div>
                </div>
                <div class="value-compare-price-col">
                  <span class="value-compare-amount strike-price"><?= e(format_inr($SITE_CONFIG['pricing']['archangels_value'])) ?></span>
                  <span class="value-compare-tag">Included</span>
                </div>
              </div>

              <div class="value-compare-row">
                <div class="value-compare-item">
                  <span class="value-compare-num">03</span>
                  <div>
                    <p class="value-compare-name">Archangel Michael Cord-Cutting Meditation</p>
                    <p class="value-compare-sub">Guided meditation for releasing energetic attachments</p>
                  </div>
                </div>
                <div class="value-compare-price-col">
                  <span class="value-compare-amount strike-price"><?= e(format_inr($SITE_CONFIG['pricing']['cord_cutting_value'])) ?></span>
                  <span class="value-compare-tag">Included</span>
                </div>
              </div>

              <div class="value-compare-row value-compare-row-bonus">
                <div class="value-compare-item">
                  <span class="value-compare-num">+</span>
                  <div>
                    <p class="value-compare-name"><?= e($SITE_CONFIG['early_bonus']['title']) ?></p>
                    <p class="value-compare-sub">Complimentary bonus for enrollments before <?= e($SITE_CONFIG['early_bonus']['deadline_label']) ?></p>
                  </div>
                </div>
                <div class="value-compare-price-col">
                  <span class="value-compare-amount strike-price"><?= e($bonus_value) ?></span>
                  <span class="value-compare-tag value-compare-tag-free">FREE</span>
                </div>
              </div>
            </div>

            <div class="value-compare-summary">
              <div class="value-compare-total-row">
                <span>Core Program &amp; Healing Value (Items 01–03)</span>
                <span class="strike-price"><?= e(format_inr($core_total)) ?></span>
              </div>
              <div class="value-compare-total-row">
                <span>Total Combined Real Value (Including <?= e($SITE_CONFIG['early_bonus']['title']) ?>)</span>
                <span class="strike-price value-compare-grand"><?= e(format_inr($grand_total)) ?></span>
              </div>
              <div class="value-compare-final-row">
                <span>Today&apos;s Early Enrollment Price</span>
                <strong><?= e($early_price) ?> Only</strong>
              </div>
            </div>
          </div>

          <div class="enrol-summary-banner">
            <div style="max-width: 620px;">
              <span class="section-kicker" style="margin-bottom: 4px;">Special Early Enrollment</span>
              <div class="enrol-summary-price tabular-nums"><?= e($early_price) ?> Only</div>
              <p class="enrol-summary-note">
                Includes the 3-Day Live Group Learning Program mentored by Kkomal Gupta, Archangel Michael Cord-Cutting Meditation, and the complimentary <?= e($SITE_CONFIG['early_bonus']['title']) ?> for qualifying early enrollments completed before <?= e($SITE_CONFIG['early_bonus']['deadline_label']) ?>.
              </p>
              <p class="enrol-summary-note" style="margin-top: 6px; font-size: 12.5px;">
                Secure your enrollment and receive the official program instructions from <?= e($SITE_CONFIG['brand_name']) ?>.
              </p>
            </div>

            <button type="button" class="btn btn-primary btn-lg tabular-nums" data-open-modal="pricing_cta">
              ENROLL NOW – <?= e($early_price) ?>
            </button>
          </div>
        </div>
      </section>

      <!-- FREQUENTLY ASKED QUESTIONS -->
      <section class="section" id="faqs">
        <div class="container">
          <div class="section-header">
            <span class="section-kicker">Program Questions</span>
            <h2 class="section-title">Frequently Asked Questions</h2>
          </div>

          <div class="faq-list">
<?php foreach ($FAQ_ITEMS as $idx => $faq): ?>
            <div class="faq-item">
              <button
                type="button"
                class="faq-question"
                data-faq-toggle="<?= $idx ?>"
                aria-expanded="<?= $idx === 0 ? 'true' : 'false' ?>"
                aria-controls="faq-panel-<?= $idx ?>"
              >
                <span><?= ($idx + 1) ?>. <?= e($faq['question']) ?></span>
                <span class="faq-icon" aria-hidden="true"><?= render_icon('chevron-down', 16, '', 2.2) ?></span>
              </button>
              <div class="faq-answer" id="faq-panel-<?= $idx ?>"<?= $idx === 0 ? '' : ' hidden' ?>>
                <p><?= e($faq['answer']) ?></p>
              </div>
            </div>
<?php endforeach; ?>
          </div>
        </div>
      </section>

      <!-- FINAL CTA -->
      <section class="final-cta-section final-cta-bg-wrap" id="final-cta">
        <img
          src="<?= e($SITE_CONFIG['assets']['final_cta_sanctuary']) ?>"
          alt="Classical sanctuary illuminated by golden light"
          class="final-cta-bg-img"
          referrerpolicy="no-referrer"
          aria-hidden="true"
        />
        <div class="container">
          <div class="final-cta-inner">
            <img
              src="<?= e($SITE_CONFIG['assets']['favicon']) ?>"
              alt=""
              aria-hidden="true"
              class="ds-emblem-crest final-cta-emblem"
              referrerpolicy="no-referrer"
            />
            <span class="section-kicker" style="color: var(--accent-amber);"><?= e($SITE_CONFIG['brand_name']) ?></span>
            <h2 class="section-title">Your Journey Into the World of Angels Begins Here.</h2>
            <p class="section-lead">Explore Angel Reiki, discover the 15 Archangels and learn spiritual practices under the guidance of <?= e($SITE_CONFIG['mentor_name']) ?>.</p>

            <div class="final-cta-meta tabular-nums">
              <span>SPECIAL ENROLLMENT <?= e($early_price) ?></span>
              <span aria-hidden="true">·</span>
              <span>3-Day Live Online</span>
              <span aria-hidden="true">·</span>
              <span>Mentored by <?= e($SITE_CONFIG['mentor_name']) ?></span>
            </div>

            <button type="button" class="btn btn-primary btn-lg" data-open-modal="final_cta">
              SECURE YOUR SEAT NOW
            </button>
          </div>
        </div>
      </section>
    </main>

<?php require_once __DIR__ . '/includes/footer.php'; ?>

    <!-- WHATSAPP FLOAT -->
<?php if ($whatsapp_url !== null): ?>
    <a href="<?= e($whatsapp_url) ?>" target="_blank" rel="noopener noreferrer" class="whatsapp-float-btn" aria-label="WhatsApp Enquiry" title="WhatsApp Enquiry">
      <?= render_icon('whatsapp', 28) ?>
    </a>
<?php else: ?>
    <button type="button" class="whatsapp-float-btn" aria-label="Program Enquiry" title="Program Enquiry" data-open-modal="enquiry_float">
      <?= render_icon('whatsapp', 28) ?>
    </button>
<?php endif; ?>

    <!-- STICKY MOBILE CONVERSION BAR -->
    <div class="mobile-sticky-cta" id="mobile-sticky-cta">
      <div class="mobile-sticky-inner">
        <div class="mobile-sticky-price">
          <span class="mobile-sticky-label">3-Day Live · Early Offer</span>
          <strong class="mobile-sticky-amount tabular-nums"><?= e($early_price) ?> Only</strong>
        </div>
        <button type="button" class="btn btn-primary mobile-sticky-btn" data-open-modal="mobile_sticky">
          ENROLL NOW
        </button>
      </div>
    </div>

    <!-- SOCIAL PROOF TOAST -->
    <aside class="social-proof-toast" id="social-proof-toast" aria-live="polite" aria-label="Recent Program Enrollment" hidden>
      <div class="social-proof-avatar-wrap">
        <img src="" alt="" class="social-proof-avatar" id="sp-photo" width="46" height="46" loading="lazy" referrerpolicy="no-referrer" />
        <span class="social-proof-dot" aria-hidden="true"></span>
      </div>
      <div class="social-proof-body">
        <p class="social-proof-name" id="sp-name"></p>
        <p class="social-proof-action" id="sp-action"></p>
        <p class="social-proof-time" id="sp-time"></p>
      </div>
      <button type="button" class="social-proof-close" id="sp-close" aria-label="Dismiss notification">&times;</button>
    </aside>

<?php require_once __DIR__ . '/includes/modals.php'; ?>

    <script>
      window.DS_SOCIAL_PROOF = <?= json_encode($SOCIAL_PROOF_ITEMS, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) ?>;
    </script>
    <script src="assets/js/app.js"></script>
  </body>
</html>
