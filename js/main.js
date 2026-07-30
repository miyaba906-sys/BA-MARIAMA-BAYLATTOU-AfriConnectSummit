/* =========================================================
   AFRICONNECT SUMMIT 2026 — main.js
   JavaScript vanilla pur (aucune librairie, aucun framework)
   ========================================================= */

/* ---------- 1. DARK MODE / LIGHT MODE ---------- */
(function () {
  const root = document.documentElement;
  const toggleBtn = document.getElementById('theme-toggle');
  const STORAGE_KEY = 'africonnect-theme';

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (toggleBtn) {
      const icon = toggleBtn.querySelector('i');
      if (icon) {
        icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
      }
      toggleBtn.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre'
      );
    }
  }

  // Thème sauvegardé, sinon sombre par défaut
  const savedTheme = localStorage.getItem(STORAGE_KEY) || 'dark';
  applyTheme(savedTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      localStorage.setItem(STORAGE_KEY, next);
      applyTheme(next);
    });
  }
})();

/* ---------- 2. NAVBAR DYNAMIQUE + MENU HAMBURGER ---------- */
(function () {
  const header = document.querySelector('header');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  // Changement de fond/ombre après 80px de défilement
  function handleScroll() {
    if (window.scrollY > 80) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Menu hamburger (ouverture/fermeture au clic)
  if (navToggle && navMenu) {
    function closeMenu() {
      navMenu.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      const icon = navToggle.querySelector('i');
      if (icon) icon.className = 'fa-solid fa-bars';
    }

    function toggleMenu() {
      const isOpen = navMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      const icon = navToggle.querySelector('i');
      if (icon) icon.className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
    }

    navToggle.addEventListener('click', toggleMenu);

    // Ferme le menu automatiquement après un clic sur un lien (mobile)
    navMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
  }
})();

/* ---------- 3. ANIMATIONS AU SCROLL (IntersectionObserver) ---------- */
(function () {
  const targets = document.querySelectorAll('[data-animate]');
  if (targets.length === 0) return;

  // Repli si le navigateur ne supporte pas IntersectionObserver
  if (!('IntersectionObserver' in window)) {
    targets.forEach(function (el) {
      el.classList.add('is-visible');
    });
    return;
  }

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  targets.forEach(function (el) {
    observer.observe(el);
  });
})();

/* ---------- 8. ANNÉE DYNAMIQUE DANS LE FOOTER ---------- */
(function () {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();

// GESTION DES ONGLETS
function openDay(evt, dayId) {
    // Masquer tous les contenus d'onglets
    const tabContents = document.getElementsByClassName("tab-content");
    for (let i = 0; i < tabContents.length; i++) {
        tabContents[i].classList.remove("active");
    }

    // Retirer la classe active de tous les boutons
    const tabBtns = document.getElementsByClassName("tab-btn");
    for (let i = 0; i < tabBtns.length; i++) {
        tabBtns[i].classList.remove("active");
    }

    // Afficher l'onglet cliqué et ajouter la classe active au bouton
    document.getElementById(dayId).classList.add("active");
    evt.currentTarget.classList.add("active");
}

// ANIMATION AU SCROLL DE LA SECTION THÉMATIQUES
document.addEventListener("DOMContentLoaded", function () {
    const cards = document.querySelectorAll(".fade-in-scroll");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, { threshold: 0.2 });

    cards.forEach(card => observer.observe(card));
});