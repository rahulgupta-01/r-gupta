const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-navigation');
const mobile = window.matchMedia('(max-width: 740px)');

function closeMenu() {
  toggle.setAttribute('aria-expanded', 'false');
}

toggle.hidden = false;
navigation.classList.add('navigation-ready');

toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobile.matches && toggle.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    toggle.focus();
  }
});

mobile.addEventListener('change', closeMenu);

const topButton = document.createElement('button');
topButton.type = 'button';
topButton.className = 'back-to-top';
topButton.setAttribute('aria-label', 'Go to top');
topButton.title = 'Go to top';
topButton.hidden = true;
document.body.append(topButton);

function updateTopButton() {
  topButton.hidden = window.scrollY <= 300;
}

window.addEventListener('scroll', updateTopButton, { passive: true });
window.addEventListener('pageshow', updateTopButton);
updateTopButton();

topButton.addEventListener('click', () => {
  const header = document.querySelector('.site-header');
  header.tabIndex = -1;
  header.focus({ preventScroll: true });
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' });
});
