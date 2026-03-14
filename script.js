/* JR Foundation – Non-Profit Website JavaScript */

(function () {
  'use strict';

  /* ============================================================
     Helpers
  ============================================================ */
  function $(selector, parent) {
    return (parent || document).querySelector(selector);
  }

  function $$(selector, parent) {
    return Array.from((parent || document).querySelectorAll(selector));
  }

  /* ============================================================
     Mobile Navigation Toggle
  ============================================================ */
  var navToggle = $('#navToggle');
  var navMenu   = $('#navMenu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      var isOpen = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close menu when a link is clicked
    $$('a', navMenu).forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Close menu on outside click
    document.addEventListener('click', function (e) {
      if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ============================================================
     Smooth Active Nav Highlight on Scroll
  ============================================================ */
  var sections = $$('section[id]');
  var navLinks  = $$('.nav-menu a[href^="#"]');

  function setActiveLink() {
    var scrollY = window.scrollY + 100;
    sections.forEach(function (section) {
      var top    = section.offsetTop;
      var bottom = top + section.offsetHeight;
      var id     = section.getAttribute('id');
      navLinks.forEach(function (link) {
        if (link.getAttribute('href') === '#' + id) {
          if (scrollY >= top && scrollY < bottom) {
            link.style.color = 'var(--color-primary)';
            link.style.fontWeight = '700';
          } else {
            link.style.color = '';
            link.style.fontWeight = '';
          }
        }
      });
    });
  }

  window.addEventListener('scroll', setActiveLink, { passive: true });

  /* ============================================================
     Animated Count-Up for Stats
  ============================================================ */
  var statNumbers = $$('.stat-number[data-target]');

  function animateNumber(el) {
    var target   = parseInt(el.dataset.target, 10);
    var duration = 1500;
    var start    = performance.now();

    function update(now) {
      var elapsed  = now - start;
      var progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      var eased    = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target).toLocaleString();
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target.toLocaleString();
      }
    }

    requestAnimationFrame(update);
  }

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateNumber(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    statNumbers.forEach(function (el) { observer.observe(el); });
  } else {
    statNumbers.forEach(function (el) {
      el.textContent = el.dataset.target;
    });
  }

  /* ============================================================
     Amount Button Selection (radio workaround for older browsers)
  ============================================================ */
  var amountBtns = $$('.amount-btn');
  var customAmountInput = $('#customAmount');

  amountBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      amountBtns.forEach(function (b) { b.classList.remove('selected'); });
      btn.classList.add('selected');
      // Clear custom amount when a preset is selected
      if (customAmountInput) {
        customAmountInput.value = '';
      }
    });
  });

  if (customAmountInput) {
    customAmountInput.addEventListener('input', function () {
      if (customAmountInput.value) {
        amountBtns.forEach(function (b) {
          b.classList.remove('selected');
          var radio = b.querySelector('input[type="radio"]');
          if (radio) radio.checked = false;
        });
      }
    });
  }

  // Set initial selected state
  var checkedRadio = $('input[name="amount"]:checked');
  if (checkedRadio) {
    checkedRadio.closest('.amount-btn').classList.add('selected');
  }

  /* ============================================================
     Toast Notification
  ============================================================ */
  var toast    = $('#toast');
  var toastTimer;

  function showToast(message, type) {
    if (!toast) return;
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.className   = 'toast show' + (type === 'error' ? ' error' : '');
    toastTimer = setTimeout(function () {
      toast.classList.remove('show');
    }, 4500);
  }

  /* ============================================================
     Form Validation Helper
  ============================================================ */
  function validateField(field) {
    var valid = field.validity.valid;
    if (valid) {
      field.classList.remove('invalid');
    } else {
      field.classList.add('invalid');
    }
    return valid;
  }

  function validateForm(form) {
    var fields  = $$('input[required], select[required], textarea[required]', form);
    var allValid = true;
    fields.forEach(function (field) {
      if (!validateField(field)) {
        allValid = false;
      }
    });
    return allValid;
  }

  // Inline validation on blur
  $$('input, select, textarea').forEach(function (field) {
    field.addEventListener('blur', function () {
      if (field.hasAttribute('required')) {
        validateField(field);
      }
    });
    field.addEventListener('input', function () {
      if (field.classList.contains('invalid')) {
        validateField(field);
      }
    });
  });

  /* ============================================================
     Donation Form
  ============================================================ */
  var donateForm = $('#donateForm');

  if (donateForm) {
    donateForm.addEventListener('submit', function (e) {
      e.preventDefault();

      if (!validateForm(donateForm)) {
        showToast('Please fill in all required fields.', 'error');
        return;
      }

      var nameField   = $('#donorName');
      var emailField  = $('#donorEmail');
      var selectedBtn = $('.amount-btn.selected');
      var amount      = customAmountInput && customAmountInput.value
        ? parseFloat(customAmountInput.value)
        : (selectedBtn ? parseFloat(selectedBtn.querySelector('input').value) : 0);

      if (!amount || amount < 1) {
        showToast('Please enter or select a donation amount.', 'error');
        return;
      }

      // Simulate processing — replace with real payment integration
      var submitBtn = donateForm.querySelector('[type="submit"]');
      submitBtn.disabled    = true;
      submitBtn.textContent = 'Processing…';

      setTimeout(function () {
        submitBtn.disabled    = false;
        submitBtn.textContent = 'Donate Securely';
        donateForm.reset();
        amountBtns.forEach(function (b) { b.classList.remove('selected'); });
        // Restore default selection
        var defaultRadio = $('input[name="amount"][value="50"]');
        if (defaultRadio) {
          defaultRadio.checked = true;
          defaultRadio.closest('.amount-btn').classList.add('selected');
        }
        showToast('🎉 Thank you for your generous donation, ' + (nameField ? nameField.value || 'donor' : 'donor') + '! A receipt will be sent to ' + (emailField ? emailField.value : 'your email') + '.');
      }, 1200);
    });
  }

  /* ============================================================
     Contact Form
  ============================================================ */
  var contactForm = $('#contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      if (!validateForm(contactForm)) {
        showToast('Please fill in all required fields.', 'error');
        return;
      }

      var nameField = $('#contactName');
      var submitBtn = contactForm.querySelector('[type="submit"]');
      submitBtn.disabled    = true;
      submitBtn.textContent = 'Sending…';

      setTimeout(function () {
        submitBtn.disabled    = false;
        submitBtn.textContent = 'Send Message';
        contactForm.reset();
        showToast('✅ Message sent! We will be in touch soon, ' + (nameField ? nameField.value || 'friend' : 'friend') + '.');
      }, 1000);
    });
  }

  /* ============================================================
     Newsletter Form
  ============================================================ */
  var newsletterForm = $('#newsletterForm');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var emailField = $('#newsletterEmail');
      if (!emailField || !emailField.validity.valid) {
        showToast('Please enter a valid email address.', 'error');
        return;
      }
      newsletterForm.reset();
      showToast('📬 You\'re subscribed! Welcome to the JR Foundation community.');
    });
  }

  /* ============================================================
     Footer: Dynamic Year
  ============================================================ */
  var yearEl = $('#currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

}());
