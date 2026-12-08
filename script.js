"use strict";

/**
 * PJHTC 2027
 * Accessible, responsive mobile navigation.
 *
 * Requires:
 *   #menuToggle
 *   #mainNav
 *
 * Compatible with the existing CSS:
 *   .header nav.open
 */

(() => {
  const initNavigation = () => {
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    // Stop safely if the required HTML elements are missing.
    if (!menuToggle || !mainNav) {
      console.warn("PJHTC Navigation: Required menu elements were not found.");
      return;
    }

    const mobileBreakpoint = window.matchMedia("(max-width: 620px)");

    /**
     * Check whether the mobile navigation is currently open.
     */
    const isMenuOpen = () => {
      return mainNav.classList.contains("open");
    };

    /**
     * Synchronize the menu's visual state and accessibility attributes.
     */
    const updateMenuState = (isOpen) => {
      mainNav.classList.toggle("open", isOpen);

      menuToggle.setAttribute("aria-expanded", String(isOpen));

      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu",
      );

      menuToggle.textContent = isOpen ? "✕" : "☰";
    };

    /**
     * Open the navigation menu.
     */
    const openMenu = () => {
      if (!mobileBreakpoint.matches) return;

      updateMenuState(true);
    };

    /**
     * Close the navigation menu.
     */
    const closeMenu = (restoreFocus = false) => {
      updateMenuState(false);

      if (restoreFocus && mobileBreakpoint.matches) {
        menuToggle.focus();
      }
    };

    /**
     * Toggle the mobile navigation.
     */
    const toggleMenu = () => {
      if (!mobileBreakpoint.matches) return;

      updateMenuState(!isMenuOpen());
    };

    // Set the correct initial state.
    updateMenuState(false);

    // Toggle menu when the button is clicked.
    menuToggle.addEventListener("click", toggleMenu);

    // Close menu after a navigation link is selected.
    mainNav.querySelectorAll("a[href]").forEach((link) => {
      link.addEventListener("click", () => {
        closeMenu();
      });
    });

    // Close menu when Escape is pressed.
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && isMenuOpen()) {
        closeMenu(true);
      }
    });

    // Close menu when clicking outside the header.
    document.addEventListener("click", (event) => {
      if (!isMenuOpen()) return;

      const clickedInsideHeader =
        menuToggle.contains(event.target) || mainNav.contains(event.target);

      if (!clickedInsideHeader) {
        closeMenu();
      }
    });

    // Reset navigation when switching to desktop.
    mobileBreakpoint.addEventListener("change", (event) => {
      if (!event.matches) {
        closeMenu();
      }
    });
  };

  // Initialize safely after the document has been parsed.
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initNavigation, {
      once: true,
    });
  } else {
    initNavigation();
  }
})();
