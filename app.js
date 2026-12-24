(function () {
  'use strict';

  var root = document.documentElement;
  var KEY = 'nour-lang';

  var TITLES = {
    ar: 'نور عماد · ميديا باير ومسوق رقمي في القاهرة',
    en: 'Nour Emad · Media Buyer & Digital Marketer in Cairo'
  };

  function storedLang() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function currentLang() {
    return root.getAttribute('data-lang') === 'en' ? 'en' : 'ar';
  }

  function closeMenus() {
    document.querySelectorAll('.nav__links.is-open').forEach(function (list) {
      list.classList.remove('is-open');
    });
    document.querySelectorAll('.nav__toggle').forEach(function (button) {
      button.setAttribute('aria-expanded', 'false');
    });
  }

  function applyLang(lang, remember) {
    var isEn = lang === 'en';
    if (isEn) {
      root.setAttribute('data-lang', 'en');
      root.lang = 'en';
      root.dir = 'ltr';
    } else {
      root.removeAttribute('data-lang');
      root.lang = 'ar';
      root.dir = 'rtl';
    }
    document.title = TITLES[isEn ? 'en' : 'ar'];
    if (remember) {
      try { localStorage.setItem(KEY, isEn ? 'en' : 'ar'); } catch (e) {}
    }
  }

  // Start from the stored choice; the head script has already set the attributes
  // so there is no flash of the wrong language before this runs.
  applyLang(storedLang() === 'en' ? 'en' : currentLang(), false);

  document.querySelectorAll('[data-lang-switch]').forEach(function (button) {
    button.addEventListener('click', function () {
      applyLang(currentLang() === 'en' ? 'ar' : 'en', true);
      closeMenus();
      window.scrollTo(0, 0);
    });
  });

  // Mobile menu, once per language wrapper.
  document.querySelectorAll('.nav').forEach(function (nav) {
    var toggle = nav.querySelector('.nav__toggle');
    var links = nav.querySelector('.nav__links');
    if (!toggle || !links) return;

    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    links.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        links.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && links.classList.contains('is-open')) {
        links.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  });

  var year = new Date().getFullYear();
  document.querySelectorAll('.js-year').forEach(function (node) {
    node.textContent = year;
  });
})();
