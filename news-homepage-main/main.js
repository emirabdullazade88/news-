const menuToggle = document.querySelector('.menu-toggle');
const menuClose = document.querySelector('.menu-close');
const nav = document.querySelector('#primary-nav');
const backdrop = document.querySelector('[data-nav-backdrop]');
const navLinks = nav.querySelectorAll('a');
const logoLink = document.querySelector('.logo-link');
const mainContent = document.querySelector('.main-grid');
const desktopQuery = window.matchMedia('(min-width: 48rem)');

function setMenuOpen(isOpen) {
  nav.classList.toggle('is-open', isOpen);
  document.body.classList.toggle('nav-open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  backdrop.hidden = !isOpen;
  logoLink.inert = isOpen;
  menuToggle.inert = isOpen;
  mainContent.inert = isOpen;
}

menuToggle.addEventListener('click', () => {
  setMenuOpen(true);
  menuClose.focus();
});

menuClose.addEventListener('click', () => {
  setMenuOpen(false);
  menuToggle.focus();
});

backdrop.addEventListener('click', () => {
  setMenuOpen(false);
  menuToggle.focus();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    if (!desktopQuery.matches) {
      setMenuOpen(false);
    }
  });
});

desktopQuery.addEventListener('change', (event) => {
  if (event.matches && nav.classList.contains('is-open')) {
    setMenuOpen(false);
  }
});
