/**
 * main.js — language switcher, mobile menu and saving the language in localStorage.
 * Requires js/i18n.js (global I18N object). Both scripts are loaded with "defer",
 * so they run in order after the HTML is parsed.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'lang';
  var DEFAULT_LANG = 'en';
  var SUPPORTED_LANGS = ['kk', 'ru', 'en'];
  // Must match the mobile breakpoint in style.css
  var MOBILE_QUERY = window.matchMedia('(max-width: 767.98px)');

  var root = document.documentElement;
  var langButtons = document.querySelectorAll('.lang-btn[data-lang]');
  var menuButton = document.querySelector('[data-testid="menu"]');
  var nav = document.getElementById('site-nav');

  /* ---------- Language ---------- */

  /** Returns the saved language, or null if none is saved or storage is blocked. */
  function readSavedLang() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      return SUPPORTED_LANGS.indexOf(saved) !== -1 ? saved : null;
    } catch (error) {
      return null;
    }
  }

  /** Saves the language; the site still works if storage is blocked. */
  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      // Ignore: language just will not be remembered.
    }
  }

  /**
   * Replaces all texts marked with data-i18n.
   * If an element has data-i18n-attr (e.g. "alt", "content", "aria-label"),
   * that attribute is translated instead of the text content.
   * <title> is translated through its text content.
   */
  function applyLanguage(lang) {
    var dictionary = typeof I18N !== 'undefined' ? I18N[lang] : null;
    if (!dictionary) {
      return; // Keep the English fallback from index.html
    }

    root.setAttribute('lang', lang);

    document.querySelectorAll('[data-i18n]').forEach(function (element) {
      var text = dictionary[element.getAttribute('data-i18n')];
      if (typeof text !== 'string') {
        return;
      }
      var attribute = element.getAttribute('data-i18n-attr');
      if (attribute) {
        element.setAttribute(attribute, text);
      } else {
        element.textContent = text;
      }
    });

    langButtons.forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.getAttribute('data-lang') === lang));
    });
  }

  langButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var lang = button.getAttribute('data-lang');
      applyLanguage(lang);
      saveLang(lang);
      updateHeaderHeight(); // label length changes the header height
    });
  });

  /* ---------- Mobile menu ---------- */

  function isMenuOpen() {
    return menuButton.getAttribute('aria-expanded') === 'true';
  }

  function setMenuOpen(open) {
    nav.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
  }

  menuButton.addEventListener('click', function () {
    setMenuOpen(!isMenuOpen());
  });

  // Close the menu after a navigation link is chosen on mobile
  nav.addEventListener('click', function (event) {
    if (event.target.closest('a') && MOBILE_QUERY.matches) {
      setMenuOpen(false);
    }
  });

  // Close with Escape and return focus to the menu button
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && isMenuOpen()) {
      setMenuOpen(false);
      menuButton.focus();
    }
  });

  // Close when clicking outside the header
  document.addEventListener('click', function (event) {
    if (isMenuOpen() && !event.target.closest('.site-header')) {
      setMenuOpen(false);
    }
  });

  // Reset the menu state when the screen becomes desktop-sized
  function handleViewportChange(event) {
    if (!event.matches) {
      setMenuOpen(false);
    }
  }

  if (MOBILE_QUERY.addEventListener) {
    MOBILE_QUERY.addEventListener('change', handleViewportChange);
  } else {
    MOBILE_QUERY.addListener(handleViewportChange); // Older Safari
  }

  /* ---------- Header height for anchor offset ---------- */
  // The navigation can wrap to two lines, so the sticky header height is measured
  // instead of hard-coded; CSS values stay as the fallback when JavaScript is off.
  var header = document.querySelector('.site-header');

  function updateHeaderHeight() {
    root.style.setProperty('--header-height', header.offsetHeight + 'px');
  }

  window.addEventListener('resize', updateHeaderHeight);

  /* ---------- Start ---------- */
  applyLanguage(readSavedLang() || DEFAULT_LANG);
  updateHeaderHeight();
})();
