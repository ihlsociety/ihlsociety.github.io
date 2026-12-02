document.addEventListener("DOMContentLoaded", function () {
  var navToggle = document.querySelector(".nav-toggle");
  var siteNav = document.querySelector(".site-nav");

  if (!navToggle || !siteNav) {
    return;
  }

  var publicationMenu = siteNav.querySelector(".publication-menu");
  var publicationToggle = publicationMenu?.querySelector("summary");

  function closeNav() {
    if (publicationMenu) {
      publicationMenu.open = false;
    }
    siteNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  navToggle.addEventListener("click", function () {
    if (siteNav.classList.contains("open")) {
      closeNav();
    } else {
      siteNav.classList.add("open");
      navToggle.setAttribute("aria-expanded", "true");
    }
  });

  siteNav.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      if (siteNav.classList.contains("open")) {
        navToggle.focus();
      } else if (publicationMenu?.contains(event.target)) {
        publicationToggle.focus();
      }
      closeNav();
    }
  });

  function dismissPublicationOutside(event) {
    if (publicationMenu?.open && !publicationMenu.contains(event.target)) {
      publicationMenu.open = false;
    }
  }

  document.addEventListener("click", dismissPublicationOutside);
  document.addEventListener("focusin", dismissPublicationOutside);

  siteNav.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      if (publicationMenu?.open) {
        publicationMenu.open = false;
        publicationToggle.focus();
      } else if (siteNav.classList.contains("open")) {
        closeNav();
        navToggle.focus();
      }
    }
  });

  window.addEventListener("resize", function () {
    if (siteNav.classList.contains("open") && window.getComputedStyle(navToggle).display === "none") {
      closeNav();
    }
  });
});
