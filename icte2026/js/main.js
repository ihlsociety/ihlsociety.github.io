document.addEventListener("DOMContentLoaded", function () {
  var navToggle = document.querySelector(".nav-toggle");
  var siteNav = document.querySelector(".site-nav");

  if (!navToggle || !siteNav) {
    return;
  }

  var menus = siteNav.querySelectorAll("details");

  function closeMenusOutside(event) {
    menus.forEach(function (menu) {
      if (menu.open && (!event || !menu.contains(event.target))) {
        menu.open = false;
      }
    });
  }

  function closeNav() {
    closeMenusOutside();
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
      } else {
        event.target.closest("details")?.querySelector("summary").focus();
      }
      closeNav();
    }
  });

  document.addEventListener("click", closeMenusOutside);
  document.addEventListener("focusin", closeMenusOutside);

  siteNav.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      var openMenu = siteNav.querySelector("details[open]");
      if (openMenu) {
        openMenu.open = false;
        openMenu.querySelector("summary").focus();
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
