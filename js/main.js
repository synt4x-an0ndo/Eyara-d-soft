/* ═══════════════════════════════════════════════════════════
   EYARA D-SOFT — Landing Page Interactions
   Vanilla JS · no dependencies · reduced-motion aware
   ═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ── Sticky navbar: add .scrolled after scrolling ──────── */
  var nav = document.getElementById('siteNav');
  var backTop = document.getElementById('backTop');
  var ticking = false;

  var mobileMenuEl = document.getElementById('mobileMenu');

  function updateScrollState() {
    var y = window.scrollY || document.documentElement.scrollTop || 0;
    if (nav) {
      nav.classList.toggle('scrolled', y > 32);
      // Auto-hide while scrolled; reveal again at the very top
      var menuOpen = mobileMenuEl && mobileMenuEl.classList.contains('is-open');
      nav.classList.toggle('nav-hidden', y > 8 && !menuOpen);
    }
    if (backTop) backTop.classList.toggle('is-visible', y > 380);
    ticking = false;
  }
  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollState);
      ticking = true;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  updateScrollState();

  /* ── Mobile hamburger menu ─────────────────────────────── */
  var hamburger = document.getElementById('hamburger');
  var mobileMenu = document.getElementById('mobileMenu');

  function setMenu(open) {
    if (!hamburger || !mobileMenu) return;
    hamburger.classList.toggle('is-open', open);
    mobileMenu.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (nav) nav.classList.toggle('nav-hidden', !open && (window.scrollY || 0) > 8);
  }

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      setMenu(!mobileMenu.classList.contains('is-open'));
    });

    // Close when a link inside is tapped
    mobileMenu.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });

    // Close on Escape and return focus to the toggle
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
        setMenu(false);
        hamburger.focus();
      }
    });

    // Reset the menu if the viewport grows to desktop width
    var desktopQuery = window.matchMedia('(min-width: 1101px)');
    var onDesktop = function (event) {
      if (event.matches) setMenu(false);
    };
    if (desktopQuery.addEventListener) desktopQuery.addEventListener('change', onDesktop);
    else if (desktopQuery.addListener) desktopQuery.addListener(onDesktop);
  }

  /* ── Back to top ───────────────────────────────────────── */
  if (backTop) {
    backTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion.matches ? 'auto' : 'smooth' });
    });
  }

  /* ── Scroll reveal via IntersectionObserver ────────────── */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (revealEls.length) {
    if (prefersReducedMotion.matches || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    } else {
      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' });
      revealEls.forEach(function (el) { revealObserver.observe(el); });
      // Failsafe: if anything is still hidden after load, reveal it
      window.addEventListener('load', function () {
        window.setTimeout(function () {
          revealEls.forEach(function (el) { el.classList.add('is-visible'); });
        }, 2500);
      });
    }
  }

  /* ── Scrolling project previews and motion controls ───── */
  var motionToggle = document.getElementById('motionToggle');

  if ('IntersectionObserver' in window) {
    var previewObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        entry.target.classList.toggle('is-offscreen', !entry.isIntersecting);
      });
    }, { threshold: 0.05 });
    Array.prototype.slice.call(document.querySelectorAll('.browser-frame')).forEach(function (frame) {
      previewObserver.observe(frame);
    });
  }

  if (motionToggle) {
    if (prefersReducedMotion.matches) {
      motionToggle.hidden = true;
    } else {
      motionToggle.addEventListener('click', function () {
        var paused = document.body.classList.toggle('motion-paused');
        motionToggle.setAttribute('aria-pressed', String(paused));
        motionToggle.setAttribute('aria-label', paused ? 'Resume automatic motion' : 'Pause all automatic motion');
        var label = motionToggle.querySelector('span:last-child');
        if (label) label.textContent = paused ? 'Resume motion' : 'Pause motion';
      });
    }
  }

  document.addEventListener('visibilitychange', function () {
    document.body.classList.toggle('page-hidden', document.hidden);
  });

  /* ── Active section highlighting in navigation ──────────── */
  var sectionIds = ['home', 'services', 'projects', 'about', 'collaboration', 'contact'];
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link, .mobile-link'));
  var linkBySection = {};
  navLinks.forEach(function (link) {
    var id = (link.getAttribute('href') || '').replace('#', '');
    if (id) (linkBySection[id] = linkBySection[id] || []).push(link);
  });

  function setActiveSection(id) {
    navLinks.forEach(function (link) {
      var isActive = (link.getAttribute('href') || '') === '#' + id;
      link.classList.toggle('is-active', isActive);
      if (isActive) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }

  if ('IntersectionObserver' in window) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
    sectionIds.forEach(function (id) {
      var section = document.getElementById(id);
      if (section) sectionObserver.observe(section);
    });
  }

  /* ── Placeholder social links (no URLs yet) stay inert ───── */
  Array.prototype.slice.call(document.querySelectorAll('a[aria-disabled="true"]')).forEach(function (link) {
    link.addEventListener('click', function (event) { event.preventDefault(); });
  });

  /* ── Contact form: client-side validation ────────────────
     NOTE: the form is intentionally NOT wired to a backend.
     It validates input, then explains the integration state
     instead of faking a success message. See README.md.
  ─────────────────────────────────────────────────────────── */
  var form = document.getElementById('contactForm');
  var status = document.getElementById('formStatus');

  if (form && status) {
    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function getField(name) { return form.querySelector('[data-field="' + name + '"]'); }
    function setFieldState(name, valid) {
      var field = getField(name);
      if (!field) return;
      var input = field.querySelector('input, select, textarea');
      var error = field.querySelector('.field-error');
      field.classList.toggle('invalid', !valid);
      if (input) input.setAttribute('aria-invalid', valid ? 'false' : 'true');
      if (error) error.hidden = valid;
    }
    function showStatus(kind, html) {
      status.hidden = false;
      status.className = 'form-status form-status--' + kind;
      status.innerHTML = html;
    }

    // Live-clear errors as the user fixes them
    ['name', 'email', 'whatsapp', 'type', 'message'].forEach(function (name) {
      var field = getField(name);
      var input = field && field.querySelector('input, select, textarea');
      if (input) {
        input.addEventListener('input', function () {
          if (field.classList.contains('invalid')) setFieldState(name, true);
          status.hidden = true;
        });
      }
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var submitBtn = form.querySelector('.form-submit');
      var nameInput = document.getElementById('f-name');
      var emailInput = document.getElementById('f-email');
      var messageInput = document.getElementById('f-message');

      var whatsappInput = document.getElementById('f-whatsapp');
      var typeInput = document.getElementById('f-type');

      var waDigits = (whatsappInput.value.match(/\d/g) || []).length;
      var nameOk = nameInput.value.trim().length >= 2;
      var emailOk = EMAIL_RE.test(emailInput.value.trim());
      var waOk = waDigits >= 10 && waDigits <= 15;
      var typeOk = !!typeInput.value;
      var messageOk = messageInput.value.trim().length >= 10;

      setFieldState('name', nameOk);
      setFieldState('email', emailOk);
      setFieldState('whatsapp', waOk);
      setFieldState('type', typeOk);
      setFieldState('message', messageOk);

      if (!nameOk || !emailOk || !waOk || !typeOk || !messageOk) {
        showStatus('error', '<strong>Please review the highlighted fields.</strong><br>Enter a valid name, email address, WhatsApp number, project type, and project details of at least 10 characters.');
        var firstInvalid = form.querySelector('.field.invalid input, .field.invalid select, .field.invalid textarea');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Valid input → send via Web3Forms (AJAX). Success is shown ONLY on a real, server-confirmed success.
      var companyInput = document.getElementById('f-company');
      var projectTypeText = typeInput.tagName === 'SELECT' && typeInput.selectedIndex > -1
        ? typeInput.options[typeInput.selectedIndex].text
        : typeInput.value;
      var payload = {
        access_key: (form.querySelector('[name="access_key"]') || {}).value || '',
        subject: (form.querySelector('[name="subject"]') || {}).value || 'New website inquiry',
        from_name: (form.querySelector('[name="from_name"]') || {}).value || 'EYARA D-SOFT Website',
        replyto: emailInput.value.trim(),
        'Name': nameInput.value.trim(),
        'Email': emailInput.value.trim(),
        'WhatsApp': whatsappInput.value.trim(),
        'Company': companyInput ? companyInput.value.trim() : '',
        'Project Type': projectTypeText,
        'Message': messageInput.value.trim()
      };
      if (submitBtn) submitBtn.disabled = true;
      showStatus('info', '<strong>Sending…</strong><br>Please wait a moment.');
      fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      })
        .then(function (res) { return res.json().then(function (data) { return { ok: res.ok, data: data }; }); })
        .then(function (out) {
          if (out.ok && out.data && out.data.success) {
            form.reset();
            showStatus('info', '<strong>Message sent ✓</strong><br>Thank you — your inquiry reached EYARA D-SOFT. Expect a reply, usually within 24 hours. For anything urgent, call or WhatsApp +880 1892-403855.');
          } else {
            var msg = out.data && out.data.message ? out.data.message : 'the relay rejected the submission';
            showStatus('error', '<strong>Could not send.</strong><br>' + String(msg).replace(/</g, '&lt;') + '<br>Please try again — or reach us directly at +880 1892-403855 or eyaradsoft2026@gmail.com.');
          }
        })
        .catch(function () {
          showStatus('error', '<strong>Could not send.</strong><br>Network problem — please check your connection and try again, or reach us at +880 1892-403855 / eyaradsoft2026@gmail.com.');
        })
        .then(function () {
          if (submitBtn) submitBtn.disabled = false;
          status.scrollIntoView({ behavior: prefersReducedMotion.matches ? 'auto' : 'smooth', block: 'nearest' });
        });
    });
  }
})();
