/*
Script.js
Réalisé par Bastien Ham

Dernière update : 01/12/2026
*/

// ---- NAV SCROLL ----
// La barre de navigation rétrécit dès qu'on a un peu défilé
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
});

// ---- BURGER MENU (petit écran) ----
const burger = document.getElementById('burger');
const navLinks = document.querySelector('.nav-links');
if (burger && navLinks) {
  burger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    burger.classList.toggle('open');
  });
  // On referme le menu quand on clique sur un lien
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      burger.classList.remove('open');
    });
  });
}

// ---- REVEAL ON SCROLL ----
// Les éléments .reveal apparaissent quand ils entrent à l'écran
const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealElements.forEach(el => observer.observe(el));

// ---- FILTER BUTTONS (projets.html) ----
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-full');
if (filterBtns.length > 0) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      projectCards.forEach(card => {
        const cats = card.getAttribute('data-cat') || '';
        if (filter === 'all' || cats.includes(filter)) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

// ---- FILTRE AUTO DEPUIS URL ----
// ex : projets.html?filter=concours
const params = new URLSearchParams(window.location.search);
const filterParam = params.get('filter');

if (filterParam && filterBtns.length > 0) {
  const targetBtn = document.querySelector(`[data-filter="${filterParam}"]`);
  if (targetBtn) targetBtn.click(); // simule un clic sur le bon bouton
}

// ---- ACTIVE NAV LINK ----
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});

// ---- THEME TOGGLE (2 thèmes : sombre / clair) ----
// Le thème sauvegardé est déjà appliqué par la petite ligne de script dans le <head> de chaque page
// (sinon la page s'afficherait une fraction de seconde en sombre avant de passer en clair).
const toggle = document.getElementById('theme-toggle');
const icons  = { dark: '🌙', light: '☀️' };

if (toggle) {
  toggle.textContent = icons[document.documentElement.getAttribute('data-theme')];

  toggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = (current === 'dark') ? 'light' : 'dark';

    document.documentElement.setAttribute('data-theme', next);
    toggle.textContent = icons[next];
    localStorage.setItem('theme', next);
  });
}

// ---- FENÊTRE CERTIFICAT / DIPLÔME ----
// Ouverture : onclick="ouvrirModal()" sur le bouton dans le HTML
// Fermeture : clic n'importe où, touche Échap, ou dès qu'on fait défiler
const modal = document.getElementById('diplome-modal');

function ouvrirModal() {
  modal.style.display = 'flex';
}

function fermerModal() {
  if (modal) modal.style.display = 'none';
}

if (modal) {
  modal.addEventListener('click', fermerModal);      // clic
  modal.addEventListener('wheel', fermerModal);      // molette de la souris
  modal.addEventListener('touchmove', fermerModal);  // doigt qui glisse (téléphone)
  window.addEventListener('scroll', fermerModal);    // la page défile
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') fermerModal();
  });
}
