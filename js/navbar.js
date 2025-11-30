// Robust navbar toggle used across pages. Keeps backwards compatibility
function toggleMenu() {
  const navLinks = document.getElementById('navLinks') || document.querySelector('.nav-links');
  const btn = document.getElementById('hamburger') || document.querySelector('.hamburger');
  if (!navLinks) return;
  const isOpen = navLinks.classList.toggle('show');
  if (btn && btn.setAttribute) btn.setAttribute('aria-expanded', String(isOpen));
}

// Wire up listeners for pages that don't use inline onclick handlers
document.addEventListener('DOMContentLoaded', function () {
  const btn = document.getElementById('hamburger') || document.querySelector('.hamburger');
  const navLinks = document.getElementById('navLinks') || document.querySelector('.nav-links');
  const navClose = document.getElementById('navClose') || document.querySelector('#navClose');
  if (btn && navLinks) {
    // If the element already has an inline onclick, avoid double binding
    if (!btn.onclick) btn.addEventListener('click', toggleMenu);

    // Close menu when a link is clicked (mobile behavior)
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', function () {
        navLinks.classList.remove('show');
        if (btn && btn.setAttribute) btn.setAttribute('aria-expanded', 'false');
      });
    });
    // Close menu when navClose button is clicked
    if (navClose) {
      navClose.addEventListener('click', function () {
        navLinks.classList.remove('show');
        if (btn && btn.setAttribute) btn.setAttribute('aria-expanded', 'false');
      });
    }

    // Close menu on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navLinks.classList.contains('show')) {
        navLinks.classList.remove('show');
        if (btn && btn.setAttribute) btn.setAttribute('aria-expanded', 'false');
      }
    });
  }
});