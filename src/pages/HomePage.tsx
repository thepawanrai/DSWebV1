import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Layers,
  ShieldCheck,
  Video,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  LEARNING_CATEGORIES,
  LIVE_BATCH_SLOTS,
  MODALITY_CATEGORIES,
  PROGRAMS,
  WHY_DIVYASHAKTI_ITEMS,
} from '../data/siteData';
import { DigitalProductsShowcase } from '../components/DigitalProductsShowcase';
import {
  BrandImage,
  CredentialsBand,
  makeNavHandler,
  ProgramCard,
  Reveal,
  type NavigateFn,
} from '../components/SharedUI';

interface HomePageProps {
  onNavigate: NavigateFn;
  onOpenEnquiry: (itemTitle: string, source: string) => void;
}

interface HeroSlide {
  id: string;
  kicker: string;
  headline: string;
  lead: string;
  body: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  image: string;
  imageAlt: string;
  objectPosition: string;
  captionLabel: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'occult-sciences',
    kicker: SITE_CONFIG.philosophy,
    headline: 'Discover the World of Occult Sciences',
    lead: 'Explore Ancient Wisdom, Rare Occult Modalities and Transformative Spiritual Learning Experiences.',
    body: 'Step into a world of specialised Occult Sciences with DivyaShakti. Discover unique learning experiences, live masterclasses and specialised programs designed to introduce you to rare modalities and deeper spiritual knowledge.',
    primaryCta: { label: 'Explore Our Programs', href: '/programs' },
    secondaryCta: { label: 'Discover DivyaShakti', href: '/about' },
    image: SITE_CONFIG.assets.heroMainArt,
    imageAlt: 'Classical three angels artwork representing DivyaShakti Occult Sciences',
    objectPosition: 'center 18%',
    captionLabel: SITE_CONFIG.brandName,
  },
  {
    id: 'live-programs',
    kicker: 'Signature Live Programs',
    headline: 'Experience Structured Spiritual Learning',
    lead: 'Live online masterclasses and multi-day programs across angelic and healing traditions.',
    body: 'Join focused 1-day masterclasses and immersive multi-day programs including Angel Nitika Activation and Angel Reiki Healing—crafted for curious beginners and dedicated practitioners alike.',
    primaryCta: { label: 'View Live Workshops', href: '/live-workshops' },
    secondaryCta: { label: 'Browse Programs', href: '/programs' },
    image: SITE_CONFIG.assets.heroSecondaryArt,
    imageAlt: 'Classical angel holding an olive branch representing live healing programs',
    objectPosition: 'center 20%',
    captionLabel: 'Live Online Learning',
  },
  {
    id: 'rare-modalities',
    kicker: 'A World of 100+ Occult Modalities',
    headline: 'Explore Rare Modalities From Ancient Traditions',
    lead: 'Discover a growing ecosystem spanning angelic systems, energy healing, sacred symbols and spiritual wisdom.',
    body: 'DivyaShakti brings together diverse, specialised modalities into one refined learning destination—guiding you beyond conventional learning toward deeper practice and understanding.',
    primaryCta: { label: 'Explore Our Modalities', href: '/modalities' },
    secondaryCta: { label: 'Connect With Us', href: '/contact' },
    image: SITE_CONFIG.assets.offerCelestialArt,
    imageAlt: 'Celestial golden angel wing symbolizing rare spiritual modalities',
    objectPosition: 'right center',
    captionLabel: '100+ Modalities Ecosystem',
  },
];

const HERO_AUTOPLAY_MS = 6500;

function renderWhyIcon(icon: (typeof WHY_DIVYASHAKTI_ITEMS)[number]['icon']) {
  const props = { size: 20, strokeWidth: 1.9, 'aria-hidden': true as const };
  switch (icon) {
    case 'compass':
      return <Compass {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'video':
      return <Video {...props} />;
    case 'clock':
      return <Clock {...props} />;
    case 'book':
      return <BookOpen {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
  }
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenEnquiry }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goToSlide = useCallback((index: number) => {
    setActiveSlide((index + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  const handleNext = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, HERO_AUTOPLAY_MS);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentSlide = HERO_SLIDES[activeSlide];

  return (
    <div className="ds-home">
      {/* SECTION 1: HERO (3-SLIDE CAROUSEL) */}
      <section
        className="hero-section ds-hero ds-hero-carousel"
        aria-roledescription="carousel"
        aria-label="Featured DivyaShakti highlights"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={() => setIsPaused(false)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') handleNext();
          if (e.key === 'ArrowLeft') handlePrev();
        }}
      >
        <img
          src={SITE_CONFIG.assets.faviconUrl}
          alt=""
          className="ds-emblem-crest hero-emblem-watermark"
          aria-hidden="true"
        />
        <div className="container">
          <div className="ds-hero-grid" aria-live="polite" aria-atomic="true">
            <div className="ds-hero-copy" key={currentSlide.id}>
              <div className="ds-hero-slide-enter">
                <span className="section-kicker">{currentSlide.kicker}</span>
                <h1 className="hero-headline ds-hero-title" id="hero-headline">
                  {currentSlide.headline}
                </h1>
                <p className="ds-hero-lead">{currentSlide.lead}</p>
                <p className="ds-hero-body">{currentSlide.body}</p>

                <div className="ds-hero-cta-row">
                  <a
                    href={currentSlide.primaryCta.href}
                    onClick={makeNavHandler(onNavigate, currentSlide.primaryCta.href)}
                    className="btn btn-primary btn-lg"
                  >
                    <span>{currentSlide.primaryCta.label}</span>
                    <ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />
                  </a>
                  <a
                    href={currentSlide.secondaryCta.href}
                    onClick={makeNavHandler(onNavigate, currentSlide.secondaryCta.href)}
                    className="btn btn-outline-dark btn-lg"
                  >
                    <span>{currentSlide.secondaryCta.label}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="ds-hero-visual">
              <div className="ds-hero-frame ds-hero-stage">
                {HERO_SLIDES.map((slide, idx) => (
                  <div
                    key={slide.id}
                    className={`ds-hero-slide-media${idx === activeSlide ? ' is-active' : ''}`}
                    aria-hidden={idx !== activeSlide}
                  >
                    <BrandImage
                      src={slide.image}
                      alt={idx === activeSlide ? slide.imageAlt : ''}
                      className="ds-hero-img"
                      objectPosition={slide.objectPosition}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                    />
                  </div>
                ))}

                <div className="ds-hero-frame-nav">
                  <button
                    type="button"
                    className="ds-hero-arrow"
                    aria-label="Previous slide"
                    onClick={handlePrev}
                  >
                    <ChevronLeft size={18} strokeWidth={2.2} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="ds-hero-arrow"
                    aria-label="Next slide"
                    onClick={handleNext}
                  >
                    <ChevronRight size={18} strokeWidth={2.2} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="ds-hero-controls-bar">
                <div className="ds-hero-dots" role="tablist" aria-label="Hero slides">
                  {HERO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeSlide}
                      aria-label={`Slide ${idx + 1} of ${HERO_SLIDES.length}: ${slide.headline}`}
                      className={`ds-hero-dot${idx === activeSlide ? ' is-active' : ''}`}
                      onClick={() => goToSlide(idx)}
                    />
                  ))}
                </div>
                <span className="ds-hero-counter" aria-hidden="true">
                  {String(activeSlide + 1).padStart(2, '0')} / {String(HERO_SLIDES.length).padStart(2, '0')}
                </span>
              </div>

              <div className="ds-hero-caption">
                <span>{currentSlide.captionLabel}</span>
                <span aria-hidden="true">&middot;</span>
                <span>{SITE_CONFIG.location}</span>
                <span aria-hidden="true">&middot;</span>
                <span>{SITE_CONFIG.tagline}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: INTRODUCING DIVYASHAKTI */}
      <section className="section-pad ds-section-alt" aria-labelledby="intro-heading">
        <div className="container ds-intro-grid">
          <Reveal className="ds-intro-media">
            <div className="ds-framed-media">
              <BrandImage
                src={SITE_CONFIG.assets.introAngelicArt}
                alt="Serene golden angelic illumination reflecting ancient spiritual wisdom"
                className="ds-framed-img"
              />
            </div>
          </Reveal>

          <Reveal className="ds-intro-copy" delayMs={80}>
            <span className="section-kicker">Introducing DivyaShakti</span>
            <h2 className="section-title ds-left-title" id="intro-heading">
              More Than Learning. A Journey Into the World of Occult Sciences.
            </h2>
            <p className="ds-prose">
              DivyaShakti Occult Sciences is a specialised learning platform dedicated to bringing together rare, authentic and specialised Occult Modalities.
            </p>
            <p className="ds-prose">
              We believe that the world of Occult Sciences extends far beyond conventional learning. Our platform introduces learners to specialised spiritual practices, angelic modalities, healing systems and ancient wisdom through structured online programs and mentor-led learning experiences.
            </p>
            <p className="ds-prose">
              We aim to make specialised Occult knowledge accessible to curious learners, spiritual seekers and practitioners.
            </p>
            <div className="ds-section-cta-left">
              <a
                href="/about"
                onClick={makeNavHandler(onNavigate, '/about')}
                className="btn btn-outline-dark"
              >
                <span>Know Our Story</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 3: EXPLORE OUR LEARNING EXPERIENCES */}
      <section className="section-pad" aria-labelledby="experiences-heading">
        <div className="container">
          <Reveal className="section-header-center">
            <span className="section-kicker">Structured Learning Paths</span>
            <h2 className="section-title" id="experiences-heading">
              Learn. Explore. Discover.
            </h2>
            <p className="section-lead">
              Choose the learning depth that suits your schedule and curiosity across focused masterclasses, multi-day workshops and extended tracks.
            </p>
          </Reveal>

          <div className="ds-category-grid">
            {LEARNING_CATEGORIES.map((cat, idx) => (
              <Reveal key={cat.id} delayMs={idx * 70}>
                <article className="ds-category-card">
                  <div className="ds-category-media">
                    <BrandImage
                      src={cat.image}
                      alt={`${cat.title} — ${cat.durationLabel}`}
                      className="ds-category-img"
                      fallbackTitle={cat.title}
                    />
                  </div>
                  <div className="ds-category-body">
                    <span className="ds-meta-line">
                      <span>{cat.index}.</span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{cat.durationLabel}</span>
                    </span>
                    <h3 className="ds-card-title">{cat.title}</h3>
                    <p className="ds-card-desc">{cat.description}</p>
                    <a
                      href={`/programs?duration=${cat.filterParam}`}
                      onClick={makeNavHandler(onNavigate, `/programs?duration=${cat.filterParam}`)}
                      className="ds-text-link"
                    >
                      <span>Explore {cat.title}</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="ds-section-cta-center">
            <a
              href="/programs"
              onClick={makeNavHandler(onNavigate, '/programs')}
              className="btn btn-primary"
            >
              <span>Explore All Programs</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 4: FEATURED PROGRAMS */}
      <section className="section-pad ds-section-alt" aria-labelledby="featured-programs-heading">
        <div className="container">
          <Reveal className="section-header-center">
            <span className="section-kicker">Signature Offerings</span>
            <h2 className="section-title" id="featured-programs-heading">
              Explore Our Signature Programs
            </h2>
            <p className="section-lead">
              Dedicated programs bringing together angelic learning, healing practices and specialised spiritual modalities.
            </p>
          </Reveal>

          <div className="ds-programs-grid">
            {PROGRAMS.map((program, idx) => (
              <Reveal key={program.slug} delayMs={idx * 75}>
                <ProgramCard program={program} onNavigate={onNavigate} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4B: DIGITAL PRODUCTS & REMEDY GUIDES */}
      <section className="section-pad" aria-labelledby="digital-products-heading">
        <div className="container">
          <Reveal className="section-header-center">
            <span className="section-kicker">Digital Products</span>
            <h2 className="section-title" id="digital-products-heading">
              Everyday Remedies &amp; Digital Guides
            </h2>
            <p className="section-lead">
              Explore practical remedy PDFs featuring cumin seeds, camphor, coriander, cinnamon, New Year rituals, and switch words &amp; codes — all at ₹99 each.
            </p>
          </Reveal>

          <DigitalProductsShowcase
            onOpenEnquiry={onOpenEnquiry}
            sourcePrefix="home_digital_products"
          />

          <div className="ds-section-cta-center">
            <a
              href="/digital-products"
              onClick={makeNavHandler(onNavigate, '/digital-products')}
              className="btn btn-outline-dark"
            >
              <span>View All Digital Products</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 5: 100+ OCCULT MODALITIES */}
      <section className="section-pad" aria-labelledby="modalities-heading">
        <div className="container">
          <Reveal className="section-header-center">
            <span className="section-kicker">A World of 100+ Occult Modalities</span>
            <h2 className="section-title" id="modalities-heading">
              Explore Beyond the Ordinary.
            </h2>
            <p className="section-lead">
              Discover a diverse learning ecosystem of specialised Occult Modalities, bringing together knowledge, practices and traditions from different parts of the world.
            </p>
          </Reveal>

          <div className="ds-modality-cat-grid">
            {MODALITY_CATEGORIES.map((cat, idx) => (
              <Reveal key={cat.id} delayMs={idx * 45}>
                <a
                  href={`/modalities?category=${cat.id}`}
                  onClick={makeNavHandler(onNavigate, `/modalities?category=${cat.id}`)}
                  className="ds-modality-cat-card"
                >
                  <span className="ds-modality-cat-num">{cat.index}</span>
                  <h3 className="ds-modality-cat-title">{cat.title}</h3>
                  <p className="ds-modality-cat-desc">{cat.description}</p>
                </a>
              </Reveal>
            ))}
          </div>

          <div className="ds-section-cta-center">
            <a
              href="/modalities"
              onClick={makeNavHandler(onNavigate, '/modalities')}
              className="btn btn-outline-dark"
            >
              <span>Explore Our Modalities</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 6: LIVE LEARNING EXPERIENCE */}
      <section className="section-pad ds-section-alt" aria-labelledby="live-learning-heading">
        <div className="container ds-live-grid">
          <Reveal>
            <span className="section-kicker">Live Online Format</span>
            <h2 className="section-title ds-left-title" id="live-learning-heading">
              Learn Live. Connect. Experience.
            </h2>
            <p className="ds-prose">
              DivyaShakti conducts live online learning experiences with flexible batches designed to make specialised learning accessible.
            </p>
            <p className="ds-note-line">
              <Calendar size={15} aria-hidden="true" />
              <span>Batch availability depends on the individual program.</span>
            </p>
            <div className="ds-section-cta-left">
              <a
                href="/live-workshops"
                onClick={makeNavHandler(onNavigate, '/live-workshops')}
                className="btn btn-primary"
              >
                <span>Explore Live Programs</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div className="ds-schedule-panel">
              {LIVE_BATCH_SLOTS.map((slot, index) => (
                <div key={slot.label} className="ds-schedule-row">
                  <span className="ds-schedule-idx">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="ds-schedule-title">{slot.label}</h3>
                    <p className="ds-schedule-desc">{slot.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 7: WHY DIVYASHAKTI? */}
      <section className="section-pad" aria-labelledby="why-ds-heading">
        <div className="container">
          <Reveal className="section-header-center">
            <span className="section-kicker">The DivyaShakti Difference</span>
            <h2 className="section-title" id="why-ds-heading">
              Why Explore Occult Sciences With DivyaShakti?
            </h2>
          </Reveal>

          <div className="why-grid-6">
            {WHY_DIVYASHAKTI_ITEMS.map((item, idx) => (
              <Reveal key={item.num} delayMs={idx * 50}>
                <div className="pain-card ds-why-card">
                  <div className="ds-why-top">
                    <span className="pain-icon-box">{renderWhyIcon(item.icon)}</span>
                    <span className="ds-why-num">{item.num}</span>
                  </div>
                  <h3 className="ds-card-title">{item.title}</h3>
                  <p className="pain-desc ds-card-desc">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: INSTITUTIONAL CREDENTIALS */}
      <CredentialsBand />

      {/* SECTION 10: FINAL CALL TO ACTION */}
      <section className="section-pad final-cta-bg-wrap ds-final-cta" aria-labelledby="final-cta-heading">
        <BrandImage
          src={SITE_CONFIG.assets.finalCtaSanctuaryArt}
          alt=""
          className="final-cta-bg-img"
        />
        <div className="container ds-final-cta-inner">
          <img
            src={SITE_CONFIG.assets.faviconUrl}
            alt=""
            className="ds-emblem-crest ds-final-crest"
            aria-hidden="true"
          />
          <h2 className="ds-final-title" id="final-cta-heading">
            Your Journey Into the World of Occult Sciences Begins Here.
          </h2>
          <p className="ds-final-sub">
            Explore specialised learning experiences, discover rare modalities and take the next step in your journey of spiritual learning with DivyaShakti.
          </p>
          <div className="ds-hero-cta-row ds-center-row">
            <a
              href="/programs"
              onClick={makeNavHandler(onNavigate, '/programs')}
              className="btn btn-primary btn-lg"
            >
              <span>Explore Programs</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a
              href="/contact"
              onClick={makeNavHandler(onNavigate, '/contact')}
              className="btn btn-outline-dark btn-lg"
            >
              <span>Connect With Us</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
