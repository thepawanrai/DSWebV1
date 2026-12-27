/* DivyaShakti Occult Sciences — Vanilla JS Runtime for Standalone PHP Stack */
(function () {
  'use strict';

  var ATTRIBUTION_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid'];
  var ATTRIBUTION_STORAGE = 'divyashakti_attribution';

  function captureAttribution() {
    var saved = {};
    try {
      var raw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE);
      if (raw) saved = JSON.parse(raw) || {};
    } catch (_) {
      saved = {};
    }
    var params = new URLSearchParams(window.location.search);
    ATTRIBUTION_KEYS.forEach(function (k) {
      var v = params.get(k);
      if (v) saved[k] = v.slice(0, 250);
    });
    try {
      window.sessionStorage.setItem(ATTRIBUTION_STORAGE, JSON.stringify(saved));
    } catch (_) {
      // Ignore storage errors
    }
    return saved;
  }

  function fillAttributionInputs(form, data) {
    ATTRIBUTION_KEYS.forEach(function (k) {
      var input = form.querySelector('input[name="' + k + '"]');
      if (input) input.value = data[k] || '';
    });
  }

  function trackLeadEvent(source) {
    var eventId = 'ds_lead_' + Date.now() + '_' + Math.random().toString(36).slice(2, 10);
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'Lead', {
        content_name: 'Angel Reiki Healing Program',
        content_category: 'Spiritual Learning Program',
        value: 1555,
        currency: 'INR',
        source: source,
      }, { eventID: eventId });
    }
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'generate_lead', {
        currency: 'INR',
        value: 1555,
        item_name: 'Angel Reiki Healing Program',
      });
    }
  }

  /* 1. Mobile Navigation */
  var mobileBtn = document.getElementById('mobile-menu-toggle');
  var mobileDrawer = document.getElementById('mobile-nav-drawer');
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', function () {
      var expanded = mobileBtn.getAttribute('aria-expanded') === 'true';
      mobileBtn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      mobileDrawer.hidden = expanded;
    });
    mobileDrawer.querySelectorAll('a, button').forEach(function (el) {
      el.addEventListener('click', function () {
        mobileBtn.setAttribute('aria-expanded', 'false');
        mobileDrawer.hidden = true;
      });
    });
  }

  /* 2. Smooth Scroll CTAs */
  document.querySelectorAll('[data-scroll-to]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = document.getElementById(btn.getAttribute('data-scroll-to'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        openModal('enrol-modal', 'header_cta');
      }
    });
  });

  /* 3. Modals (Enrollment & Exit Intent) */
  var exitShown = false;
  var enrolOpenedOnce = false;

  function openModal(modalId, source) {
    var modal = document.getElementById(modalId);
    if (!modal) return;
    if (modalId === 'enrol-modal') {
      enrolOpenedOnce = true;
      var srcInput = document.getElementById('enrol-source');
      if (srcInput && source) srcInput.value = source;
    }
    var form = modal.querySelector('form');
    if (form) fillAttributionInputs(form, captureAttribution());
    modal.hidden = false;
    document.body.classList.add('modal-open');
  }

  function closeModal(modalId) {
    var modal = document.getElementById(modalId);
    if (!modal) return;
    modal.hidden = true;
    var anyOpen = document.querySelector('.enrol-modal-backdrop:not([hidden])');
    if (!anyOpen) document.body.classList.remove('modal-open');
  }

  document.querySelectorAll('[data-open-modal]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openModal('enrol-modal', btn.getAttribute('data-open-modal') || 'cta');
    });
  });

  document.querySelectorAll('[data-modal-close]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      closeModal(btn.getAttribute('data-modal-close'));
    });
  });

  document.querySelectorAll('.enrol-modal-backdrop').forEach(function (backdrop) {
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeModal('enrol-modal');
      closeModal('exit-intent-modal');
    }
  });

  /* Exit-intent trigger on desktop */
  var exitReady = false;
  setTimeout(function () {
    exitReady = true;
  }, 10000);
  document.addEventListener('mouseleave', function (e) {
    if (e.clientY <= 10 && exitReady && !exitShown && !enrolOpenedOnce) {
      exitShown = true;
      try {
        if (window.sessionStorage.getItem('ds_exit_shown') === '1') return;
        window.sessionStorage.setItem('ds_exit_shown', '1');
      } catch (_) {}
      openModal('exit-intent-modal', 'exit_intent_popup');
    }
  });

  /* 4. Form Validation & AJAX Submit to submit-lead.php */
  function normalizePhone(val) {
    var d = String(val || '').replace(/\D+/g, '');
    if (d.length === 12 && d.indexOf('91') === 0) return d.slice(2);
    if (d.length === 11 && d.indexOf('0') === 0) return d.slice(1);
    return d;
  }

  function clearFormErrors(form) {
    form.querySelectorAll('[data-error]').forEach(function (el) { el.textContent = ''; });
    form.querySelectorAll('.is-invalid').forEach(function (el) { el.classList.remove('is-invalid'); });
    var alertBox = form.querySelector('[data-submit-error]');
    if (alertBox) {
      alertBox.hidden = true;
      alertBox.textContent = '';
    }
  }

  function showFieldError(form, field, message) {
    var err = form.querySelector('[data-error="' + field + '"]');
    if (err) err.textContent = message;
    var wrap = form.querySelector('[data-wrap="' + field + '"]');
    if (wrap) wrap.classList.add('is-invalid');
  }

  function bindForm(formId, requireBackground) {
    var form = document.getElementById(formId);
    if (!form) return;
    fillAttributionInputs(form, captureAttribution());

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      clearFormErrors(form);

      var fd = new FormData(form);
      var name = String(fd.get('fullName') || '').trim();
      var phone = normalizePhone(fd.get('phone'));
      var email = String(fd.get('email') || '').trim();
      var city = String(fd.get('city') || '').trim();
      var background = String(fd.get('background') || '').trim();
      var valid = true;

      if (name.length < 2) {
        showFieldError(form, 'fullName', 'Please enter your name.');
        valid = false;
      }
      if (!/^[6-9]\d{9}$/.test(phone)) {
        showFieldError(form, 'phone', 'Enter a valid 10-digit Indian mobile number.');
        valid = false;
      }
      if (email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        showFieldError(form, 'email', 'Please enter a valid email address or leave blank.');
        valid = false;
      }
      if (requireBackground && city.length > 0 && city.length < 2) {
        showFieldError(form, 'city', 'Please enter a valid city or leave blank.');
        valid = false;
      }
      if (requireBackground && !background) {
        showFieldError(form, 'background', 'Please select one option.');
        valid = false;
      }
      if (!valid) return;

      var btn = form.querySelector('button[type="submit"]');
      var labelEl = btn ? btn.querySelector('[data-btn-label]') : null;
      var defaultLabel = btn ? btn.getAttribute('data-default-label') : 'Submit';
      if (btn) btn.disabled = true;
      if (labelEl) labelEl.textContent = 'Submitting...';

      fetch(form.action, {
        method: 'POST',
        headers: {
          'X-Requested-With': 'XMLHttpRequest',
          Accept: 'application/json',
        },
        body: fd,
      })
        .then(function (res) {
          return res.json().catch(function () { return null; }).then(function (data) {
            return { ok: res.ok && data && data.ok, data: data };
          });
        })
        .then(function (result) {
          if (!result.ok) {
            if (result.data && result.data.errors) {
              Object.keys(result.data.errors).forEach(function (k) {
                showFieldError(form, k, result.data.errors[k]);
              });
            }
            var alertBox = form.querySelector('[data-submit-error]');
            if (alertBox) {
              alertBox.textContent = (result.data && result.data.message) || 'Unable to submit your request right now. Please try again.';
              alertBox.hidden = false;
            }
            if (btn) btn.disabled = false;
            if (labelEl) labelEl.textContent = defaultLabel;
            return;
          }

          trackLeadEvent(String(fd.get('source') || 'landing_page'));
          window.location.href = (result.data && result.data.redirect) || 'thank-you.php';
        })
        .catch(function () {
          var alertBox = form.querySelector('[data-submit-error]');
          if (alertBox) {
            alertBox.textContent = 'Network error while submitting. Please check your connection and try again.';
            alertBox.hidden = false;
          }
          if (btn) btn.disabled = false;
          if (labelEl) labelEl.textContent = defaultLabel;
        });
    });
  }

  bindForm('enrol-form', true);
  bindForm('exit-form', false);

  /* 5. Curriculum Accordion */
  var toggleAllBtn = document.getElementById('toggle-all-modules');
  var moduleBtns = Array.prototype.slice.call(document.querySelectorAll('[data-module-toggle]'));

  function syncToggleAllLabel() {
    if (!toggleAllBtn) return;
    var allOpen = moduleBtns.every(function (b) { return b.getAttribute('aria-expanded') === 'true'; });
    toggleAllBtn.textContent = allOpen ? 'Collapse All Modules' : 'Expand All Modules';
  }

  moduleBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-module-toggle');
      var panel = document.getElementById('curriculum-panel-' + id);
      var chevron = btn.querySelector('.curriculum-card-chevron');
      var head = btn.closest('.curriculum-card-head');
      var isOpen = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
      if (panel) panel.hidden = isOpen;
      if (chevron) chevron.classList.toggle('is-open', !isOpen);
      if (head) {
        head.classList.toggle('curriculum-card-head-open', !isOpen);
        head.classList.toggle('curriculum-card-head-collapsible', isOpen);
      }
      syncToggleAllLabel();
    });
  });

  if (toggleAllBtn) {
    toggleAllBtn.addEventListener('click', function () {
      var shouldOpen = moduleBtns.some(function (b) { return b.getAttribute('aria-expanded') !== 'true'; });
      moduleBtns.forEach(function (btn) {
        var id = btn.getAttribute('data-module-toggle');
        var panel = document.getElementById('curriculum-panel-' + id);
        var chevron = btn.querySelector('.curriculum-card-chevron');
        var head = btn.closest('.curriculum-card-head');
        btn.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
        if (panel) panel.hidden = !shouldOpen;
        if (chevron) chevron.classList.toggle('is-open', shouldOpen);
        if (head) {
          head.classList.toggle('curriculum-card-head-open', shouldOpen);
          head.classList.toggle('curriculum-card-head-collapsible', !shouldOpen);
        }
      });
      syncToggleAllLabel();
    });
    syncToggleAllLabel();
  }

  /* 6. FAQ Accordion */
  var faqBtns = Array.prototype.slice.call(document.querySelectorAll('[data-faq-toggle]'));
  faqBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var idx = btn.getAttribute('data-faq-toggle');
      var wasOpen = btn.getAttribute('aria-expanded') === 'true';
      faqBtns.forEach(function (other) {
        var oIdx = other.getAttribute('data-faq-toggle');
        var panel = document.getElementById('faq-panel-' + oIdx);
        other.setAttribute('aria-expanded', 'false');
        if (panel) panel.hidden = true;
      });
      if (!wasOpen) {
        btn.setAttribute('aria-expanded', 'true');
        var target = document.getElementById('faq-panel-' + idx);
        if (target) target.hidden = false;
      }
    });
  });

  /* 7. Interactive Testimonials Carousel (6 items, 3 visible on desktop) */
  var carousel = document.getElementById('testimonials-carousel');
  var viewport = document.getElementById('testimonials-viewport');
  var track = document.getElementById('testimonials-track');
  var dotsEl = document.getElementById('testimonials-dots');
  var counterEl = document.getElementById('testimonials-counter');
  var prevBtn = document.getElementById('testimonials-prev');
  var nextBtn = document.getElementById('testimonials-next');

  if (carousel && viewport && track) {
    var allCards = Array.prototype.slice.call(track.querySelectorAll('.testimonial-card'));
    var visibleCount = 3;
    var pageIndex = 0;
    var totalPages = 1;
    var direction = 'next';
    var dragStartX = null;
    var activePointerId = null;

    function getVisibleCount() {
      if (window.innerWidth <= 768) return 1;
      if (window.innerWidth <= 1024) return 2;
      return 3;
    }

    function renderSlides() {
      visibleCount = getVisibleCount();
      track.innerHTML = '';
      var slides = [];
      for (var i = 0; i < allCards.length; i += visibleCount) {
        var slide = document.createElement('div');
        slide.className = 'testimonials-slide';
        slide.style.setProperty('--cols', String(visibleCount));
        var slice = allCards.slice(i, i + visibleCount);
        slice.forEach(function (card, cIdx) {
          card.style.setProperty('--card-delay', (cIdx * 75) + 'ms');
          slide.appendChild(card);
        });
        track.appendChild(slide);
        slides.push(slide);
      }
      totalPages = Math.max(1, slides.length);
      if (pageIndex >= totalPages) pageIndex = totalPages - 1;
      updateSlide(false);
    }

    function updateSlide(animate) {
      var slides = Array.prototype.slice.call(track.querySelectorAll('.testimonials-slide'));
      slides.forEach(function (slide, idx) {
        slide.classList.remove('is-active', 'dir-next', 'dir-prev');
        slide.setAttribute('aria-hidden', idx === pageIndex ? 'false' : 'true');
        if (idx === pageIndex) {
          if (animate) {
            void slide.offsetWidth;
          }
          slide.classList.add('is-active', direction === 'prev' ? 'dir-prev' : 'dir-next');
        }
      });
      track.style.transition = '';
      track.style.transform = 'translate3d(-' + (pageIndex * 100) + '%, 0, 0)';

      if (dotsEl) {
        dotsEl.innerHTML = '';
        for (var i = 0; i < totalPages; i++) {
          (function (idx) {
            var dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'testimonials-dot' + (idx === pageIndex ? ' is-active' : '');
            dot.setAttribute('role', 'tab');
            dot.setAttribute('aria-selected', idx === pageIndex ? 'true' : 'false');
            dot.setAttribute('aria-label', 'Show testimonial set ' + (idx + 1) + ' of ' + totalPages);
            dot.addEventListener('click', function () {
              if (idx === pageIndex) return;
              direction = idx > pageIndex ? 'next' : 'prev';
              pageIndex = idx;
              updateSlide(true);
            });
            dotsEl.appendChild(dot);
          })(i);
        }
      }

      if (counterEl) {
        var startNum = pageIndex * visibleCount + 1;
        var currentCount = slides[pageIndex] ? slides[pageIndex].children.length : 0;
        var endNum = Math.min(allCards.length, startNum + currentCount - 1);
        counterEl.textContent = 'Showing ' + startNum + '–' + endNum + ' of ' + allCards.length + ' · Swipe or use arrows';
      }
    }

    function goNext() {
      direction = 'next';
      pageIndex = (pageIndex + 1) % totalPages;
      updateSlide(true);
    }

    function goPrev() {
      direction = 'prev';
      pageIndex = (pageIndex - 1 + totalPages) % totalPages;
      updateSlide(true);
    }

    if (nextBtn) nextBtn.addEventListener('click', goNext);
    if (prevBtn) prevBtn.addEventListener('click', goPrev);

    carousel.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      }
    });

    viewport.addEventListener('pointerdown', function (e) {
      if (totalPages <= 1) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragStartX = e.clientX;
      activePointerId = e.pointerId;
      viewport.classList.add('is-dragging');
      viewport.setPointerCapture(e.pointerId);
    });

    viewport.addEventListener('pointermove', function (e) {
      if (dragStartX === null || activePointerId !== e.pointerId) return;
      var dx = e.clientX - dragStartX;
      track.style.transition = 'none';
      track.style.transform = 'translate3d(calc(-' + (pageIndex * 100) + '% + ' + dx + 'px), 0, 0)';
    });

    function endDrag(e) {
      if (dragStartX === null || activePointerId !== e.pointerId) return;
      var dx = e.clientX - dragStartX;
      if (viewport.hasPointerCapture(e.pointerId)) viewport.releasePointerCapture(e.pointerId);
      viewport.classList.remove('is-dragging');
      dragStartX = null;
      activePointerId = null;
      if (dx <= -55) goNext();
      else if (dx >= 55) goPrev();
      else updateSlide(false);
    }

    viewport.addEventListener('pointerup', endDrag);
    viewport.addEventListener('pointercancel', endDrag);

    window.addEventListener('resize', function () {
      if (getVisibleCount() !== visibleCount) renderSlides();
    });

    renderSlides();
  }

  /* 8. Scroll Reveal Animation */
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReduced && typeof IntersectionObserver !== 'undefined') {
    var targets = document.querySelectorAll(
      '.section-header, .pain-card, .intro-card, .bonus-split-card, .offer-dark-card, .mentor-featured-card, .platform-card, .platform-pillar-card, .booster-card, .enrol-summary-banner'
    );
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

    var vh = window.innerHeight || 800;
    targets.forEach(function (el) {
      el.classList.add('ds-reveal');
      if (el.getBoundingClientRect().top < vh * 0.95) el.classList.add('is-revealed');
      else obs.observe(el);
    });
  }

  /* 9. Bottom-left Social Proof Toast */
  var spItems = Array.isArray(window.DS_SOCIAL_PROOF) ? window.DS_SOCIAL_PROOF : [];
  var spToast = document.getElementById('social-proof-toast');
  var spClose = document.getElementById('sp-close');
  var spDismissed = false;
  var spIndex = 0;

  if (spToast && spItems.length > 0) {
    var spPhoto = document.getElementById('sp-photo');
    var spName = document.getElementById('sp-name');
    var spAction = document.getElementById('sp-action');
    var spTime = document.getElementById('sp-time');

    function showToast() {
      if (spDismissed) return;
      var item = spItems[spIndex];
      spPhoto.src = item.photo;
      spPhoto.alt = item.name + ' portrait';
      spName.textContent = item.name + ' · ' + item.city;
      spAction.textContent = item.action;
      spTime.textContent = item.time;
      spToast.hidden = false;
      spToast.classList.add('is-visible');
      setTimeout(function () {
        spToast.classList.remove('is-visible');
        setTimeout(function () {
          spToast.hidden = true;
          spIndex = (spIndex + 1) % spItems.length;
        }, 400);
      }, 4800);
    }

    if (spClose) {
      spClose.addEventListener('click', function () {
        spDismissed = true;
        spToast.hidden = true;
      });
    }

    setTimeout(function () {
      showToast();
      setInterval(showToast, 12000);
    }, 6000);
  }
})();
