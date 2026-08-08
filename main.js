(function () {
  "use strict";

  /* -------------------------------------------------------
     Sticky nav shadow on scroll
  ------------------------------------------------------- */
  var nav = document.getElementById("nav");
  function onScroll() {
    if (window.scrollY > 8) {
      nav.classList.add("is-scrolled");
    } else {
      nav.classList.remove("is-scrolled");
    }
  }
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* -------------------------------------------------------
     Mobile menu toggle
  ------------------------------------------------------- */
  var navToggle = document.getElementById("navToggle");
  var mobileMenu = document.getElementById("mobileMenu");

  function closeMobileMenu() {
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
    mobileMenu.classList.remove("is-open");
  }

  navToggle.addEventListener("click", function () {
    var isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
    mobileMenu.classList.toggle("is-open", !isOpen);
  });

  mobileMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMobileMenu);
  });

  /* -------------------------------------------------------
     FAQ accordion
  ------------------------------------------------------- */
  var triggers = document.querySelectorAll(".accordion-trigger");
  triggers.forEach(function (trigger) {
    var panel = trigger.closest(".accordion-item").querySelector(".accordion-panel");
    panel.style.maxHeight = "0px";

    trigger.addEventListener("click", function () {
      var isOpen = trigger.getAttribute("aria-expanded") === "true";

      // Close all others (single-open accordion)
      triggers.forEach(function (t) {
        if (t !== trigger) {
          t.setAttribute("aria-expanded", "false");
          t.closest(".accordion-item").querySelector(".accordion-panel").style.maxHeight = "0px";
        }
      });

      trigger.setAttribute("aria-expanded", String(!isOpen));
      panel.style.maxHeight = isOpen ? "0px" : panel.scrollHeight + "px";
    });
  });

  /* -------------------------------------------------------
     Scroll reveal
  ------------------------------------------------------- */
  var revealEls = document.querySelectorAll(".reveal");
  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { observer.observe(el); });
  }

  /* -------------------------------------------------------
     Founding Seller application form
     Frontend-only validation + success state.
     Replace handleFormSubmit() with a real backend call
     (Formspree / Google Forms / Supabase / Firebase / custom API)
     when ready — see README for guidance.
  ------------------------------------------------------- */
  var form = document.getElementById("sellerForm");
  var formFields = document.getElementById("formFields");
  var formSuccess = document.getElementById("formSuccess");

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var PHONE_RE = /^[0-9+()\-\s]{8,}$/;

  function setFieldError(field, hasError) {
    field.classList.toggle("has-error", hasError);
  }

  function validateForm() {
    var valid = true;

    var requiredTextFields = ["fullName", "storeName", "city", "products"];
    requiredTextFields.forEach(function (name) {
      var input = form.elements[name];
      var field = input.closest(".field");
      var ok = input.value.trim().length > 0;
      setFieldError(field, !ok);
      if (!ok) valid = false;
    });

    // Phone
    var phoneInput = form.elements["phone"];
    var phoneField = phoneInput.closest(".field");
    var phoneOk = PHONE_RE.test(phoneInput.value.trim());
    setFieldError(phoneField, !phoneOk);
    if (!phoneOk) valid = false;

    // Email
    var emailInput = form.elements["email"];
    var emailField = emailInput.closest(".field");
    var emailOk = EMAIL_RE.test(emailInput.value.trim());
    setFieldError(emailField, !emailOk);
    if (!emailOk) valid = false;

    // Product count
    var productCountInput = form.elements["productCount"];
    var productCountField = productCountInput.closest(".field");
    var productCountOk = productCountInput.value.trim().length > 0;
    setFieldError(productCountField, !productCountOk);
    if (!productCountOk) valid = false;

    // Consent checkbox
    var consentInput = form.elements["consent"];
    var consentField = consentInput.closest(".checkbox-field");
    var consentOk = consentInput.checked;
    consentField.classList.toggle("has-error", !consentOk);
    var consentErrorEl = form.querySelector('[data-error-for="consent"]');
    consentErrorEl.style.display = consentOk ? "none" : "block";
    if (!consentOk) valid = false;

    return valid;
  }

  function handleFormSubmit(formData) {
    // -----------------------------------------------------
    // This is a static site — there is no backend connected.
    // Swap this function's body for a real integration:
    //
    // Formspree:
    //   fetch("https://formspree.io/f/YOUR_FORM_ID", {
    //     method: "POST",
    //     headers: { Accept: "application/json" },
    //     body: formData
    //   });
    //
    // Custom API / Supabase / Firebase:
    //   fetch("https://your-api.example.com/seller-applications", {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify(Object.fromEntries(formData))
    //   });
    // -----------------------------------------------------
    console.log("Seller application (not sent — no backend connected):", Object.fromEntries(formData));
    return Promise.resolve();
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!validateForm()) {
      var firstError = form.querySelector(".has-error");
      if (firstError) {
        firstError.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    var formData = new FormData(form);
    var submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;

    handleFormSubmit(formData).then(function () {
      formFields.hidden = true;
      formSuccess.hidden = false;
      formSuccess.classList.add("is-visible");
      formSuccess.setAttribute("tabindex", "-1");
      formSuccess.focus();
    });
  });
})();
