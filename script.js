// Metora Solutions site interactions
// Mobile nav, dropdowns, footer year. No frameworks.

document.addEventListener("DOMContentLoaded", function () {
  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile nav toggle
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    // Close the mobile menu when a plain link is tapped
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A" && window.innerWidth < 1024) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Services dropdown (touch / keyboard support; desktop also opens on hover via CSS)
  var dropdownToggles = document.querySelectorAll(".dropdown-toggle");
  dropdownToggles.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var item = btn.closest(".has-dropdown");
      var wasOpen = item.classList.contains("open");
      document.querySelectorAll(".has-dropdown.open").forEach(function (other) {
        other.classList.remove("open");
        other.querySelector(".dropdown-toggle").setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Close dropdowns when clicking outside
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".has-dropdown")) {
      document.querySelectorAll(".has-dropdown.open").forEach(function (other) {
        other.classList.remove("open");
        other.querySelector(".dropdown-toggle").setAttribute("aria-expanded", "false");
      });
    }
  });
});

// Cookie consent banner: analytics stays denied until the visitor accepts.
// Choice is stored in localStorage under "metora-consent" ("granted" / "denied").
// Consent defaults (denied) are set in the head of every page before GTM loads.
document.addEventListener("DOMContentLoaded", function () {
  try {
    var storedConsent = localStorage.getItem("metora-consent");
    if (storedConsent === "granted") {
      if (typeof window.gtag === "function") {
        window.gtag("consent", "update", { "ad_storage": "granted", "ad_user_data": "granted", "ad_personalization": "granted", "analytics_storage": "granted" });
      }
      return;
    }
    if (storedConsent === "denied") {
      return;
    }
    var banner = document.createElement("div");
    banner.className = "consent-banner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-label", "Cookie consent");
    banner.innerHTML = '<p>We use Google Tag Manager and analytics cookies to understand how visitors use this site. No analytics run until you accept. See our <a href="privacy.html">Privacy Policy</a>.</p><div class="consent-actions"><button type="button" class="btn btn-primary consent-accept">Accept</button><button type="button" class="btn btn-outline consent-decline">Decline</button></div>';
    document.body.appendChild(banner);
    banner.querySelector(".consent-accept").addEventListener("click", function () {
      try { localStorage.setItem("metora-consent", "granted"); } catch (e) {}
      if (typeof window.gtag === "function") {
        window.gtag("consent", "update", { "ad_storage": "granted", "ad_user_data": "granted", "ad_personalization": "granted", "analytics_storage": "granted" });
      }
      banner.remove();
    });
    banner.querySelector(".consent-decline").addEventListener("click", function () {
      try { localStorage.setItem("metora-consent", "denied"); } catch (e) {}
      banner.remove();
    });
  } catch (e) {
    // Storage unavailable: no banner shown, analytics stays denied.
  }
});
