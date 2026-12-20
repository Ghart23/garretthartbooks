// Garrett Hart · Of Courts and Cards — site interactions (vanilla JS)
(function () {
  "use strict";

  // Mobile navigation
  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // World map lightbox
  var lightbox = document.getElementById("lightbox");
  if (lightbox) {
    var lbImg = lightbox.querySelector("img");
    var closeBtn = lightbox.querySelector(".lightbox-close");
    var lastFocus = null;
    var openLb = function () {
      lastFocus = document.activeElement;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("no-scroll");
      closeBtn.focus();
    };
    var closeLb = function () {
      lightbox.classList.remove("open", "zoomed");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("no-scroll");
      if (lastFocus) lastFocus.focus();
    };
    document.querySelectorAll("[data-lightbox]").forEach(function (btn) {
      btn.addEventListener("click", openLb);
    });
    closeBtn.addEventListener("click", closeLb);
    lbImg.addEventListener("click", function () { lightbox.classList.toggle("zoomed"); });
    lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLb(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && lightbox.classList.contains("open")) closeLb();
    });
  }

  // Newsletter (placeholder until wired to MailerLite / Buttondown)
  var form = document.getElementById("newsletter-form");
  if (form && !form.getAttribute("action")) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = document.getElementById("newsletter-note");
      var email = form.querySelector("input[type=email]");
      if (!email.checkValidity()) { email.reportValidity(); return; }
      note.textContent = "Thank you! Mailing list signups will open ahead of release — check back soon for news on Misprint.";
      form.reset();
    });
  }

  // Character faction filters
  var filters = document.querySelectorAll(".filter-btn");
  if (filters.length) {
    var groups = document.querySelectorAll(".char-group");
    filters.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-filter");
        filters.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle("active", on);
          b.setAttribute("aria-pressed", on ? "true" : "false");
        });
        groups.forEach(function (g) {
          var show = key === "all" || g.getAttribute("data-group") === key;
          g.hidden = !show;
          if (!show) g.querySelectorAll("details[open]").forEach(function (d) { d.open = false; });
        });
      });
    });
  }

  // When a character card expands, bring it into view below the sticky header
  document.querySelectorAll(".char-card").forEach(function (card) {
    card.addEventListener("toggle", function () {
      if (!card.open) return;
      var top = card.getBoundingClientRect().top;
      if (top < 80 || top > window.innerHeight * 0.6) {
        var y = window.scrollY + top - 88;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    });
  });
})();
