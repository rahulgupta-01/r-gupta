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
  const scrollRoot = document.scrollingElement;
  const remaining = scrollRoot.scrollHeight - scrollRoot.clientHeight - window.scrollY;
  topButton.hidden = window.scrollY <= 1 || remaining <= 1;
}

window.addEventListener('scroll', updateTopButton, { passive: true });
window.addEventListener('resize', updateTopButton);
window.addEventListener('pageshow', updateTopButton);
new ResizeObserver(updateTopButton).observe(document.body);
updateTopButton();

const header = document.querySelector('.site-header');
new ResizeObserver(() => {
  const collapsedHeight = toggle.getAttribute('aria-expanded') === 'true'
    ? toggle.getBoundingClientRect().bottom - header.getBoundingClientRect().top + 10
    : header.offsetHeight;
  document.documentElement.style.setProperty('--header-offset', collapsedHeight + 'px');
}).observe(header);

topButton.addEventListener('click', () => {
  header.tabIndex = -1;
  header.focus({ preventScroll: true });
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' });
});

const pageLinks = [...document.querySelectorAll('#main-navigation a, .mobile-home-link')];
const routes = new Set(pageLinks.map(link => new URL(link.href).pathname));
const pages = new Map();
const styles = new Map([...document.head.querySelectorAll('link[rel="stylesheet"]')]
  .map(link => [link.getAttribute('href'), Promise.resolve(link)]));
const pageStyles = new Set(document.head.querySelectorAll('link[rel="stylesheet"]'));
let currentPath = location.pathname;
let navigationId = 0;

async function preparePage(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error('Page unavailable');
  const page = new DOMParser().parseFromString(await response.text(), 'text/html');
  if (!page.querySelector('#main')) throw new Error('Page content unavailable');
  return page;
}

function getPage(path) {
  if (!pages.has(path)) {
    pages.set(path, preparePage(path).catch(error => {
      pages.delete(path);
      throw error;
    }));
  }
  return pages.get(path);
}

pages.set(currentPath, Promise.resolve(document.cloneNode(true)));
const scrollPositions = new Map();
history.scrollRestoration = 'manual';

async function loadStyles(page) {
  const links = [...page.head.querySelectorAll('link[rel="stylesheet"]')];
  const incoming = await Promise.all(links.map(link => {
    const href = link.getAttribute('href');
    if (!styles.has(href)) {
      styles.set(href, new Promise((resolve, reject) => {
        const style = document.importNode(link, true);
        style.media = 'not all';
        style.onload = () => { pageStyles.add(style); resolve(style); };
        style.onerror = () => { styles.delete(href); style.remove(); reject(new Error('Styles unavailable')); };
        document.head.append(style);
      }));
    }
    return styles.get(href);
  }));
  return () => {
    for (const style of pageStyles) style.media = incoming.includes(style) ? '' : 'not all';
  };
}

function rememberScroll() {
  scrollPositions.set(currentPath, window.scrollY);
}

async function navigate(url, push) {
  const id = ++navigationId;
  closeMenu();
  try {
    const page = await getPage(url.pathname);
    const contact = url.pathname === '/contact' ? await import('./contact-copy.js') : null;
    if (id !== navigationId) return;
    const applyStyles = await loadStyles(page);
    if (id !== navigationId) return;
    if (push) history.pushState(null, '', url);
    applyStyles();
    const main = document.importNode(page.querySelector('#main'), true);
    contact?.initializeContactCopy(main);
    document.querySelector('#main').replaceWith(main);
    document.title = page.title;
    // Keep head metadata in sync when only the main content is replaced.
    for (const selector of ['link[rel="canonical"]', 'meta[name="description"]', 'meta[property="og:url"]', '#site-identity']) {
      const current = document.head.querySelector(selector);
      const incoming = page.head.querySelector(selector);
      if (!incoming) current?.remove();
      else if (current) current.replaceWith(document.importNode(incoming, true));
      else document.head.append(document.importNode(incoming, true));
    }
    currentPath = url.pathname;
    for (const link of pageLinks) {
      if (new URL(link.href).pathname === currentPath) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    main.classList.add('page-enter');
    main.tabIndex = -1;
    main.focus({ preventScroll: true });
    const target = url.hash ? document.getElementById(url.hash.slice(1)) : null;
    if (target) target.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: push ? 0 : (scrollPositions.get(currentPath) ?? 0), behavior: 'instant' });
    updateTopButton();
  } catch {
    if (id === navigationId) {
      if (push) location.assign(url);
      else location.reload();
    }
  }
}

document.addEventListener('click', event => {
  const link = event.target.closest('a[href]');
  if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey ||
      event.metaKey || event.altKey || event.shiftKey || link.hasAttribute('download') ||
      (link.target && link.target !== '_self')) return;
  const url = new URL(link.href);
  if (url.origin !== location.origin || !routes.has(url.pathname) ||
      url.search || url.pathname === currentPath) return;
  event.preventDefault();
  rememberScroll();
  void navigate(url, true);
});

window.addEventListener('popstate', () => {
  ++navigationId;
  rememberScroll();
  if (location.pathname !== currentPath) void navigate(new URL(location.href), false);
});

if (currentPath === '/contact') {
  import('./contact-copy.js').then(module => {
    if (currentPath === '/contact') module.initializeContactCopy(document.querySelector('#main'));
  });
}

function prefetchLink(event) {
  if (navigator.connection?.saveData) return;
  const link = event.target.closest('a[href]');
  if (!link) return;
  const url = new URL(link.href);
  if (url.origin !== location.origin || url.search || url.pathname === currentPath ||
      !routes.has(url.pathname)) return;
  void getPage(url.pathname).then(loadStyles).catch(() => {});
}

document.addEventListener('pointerover', prefetchLink);
document.addEventListener('focusin', prefetchLink);

document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-open-poster]');
  if (!trigger || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const dialog = document.querySelector('.poster-dialog');
  if (!dialog?.showModal) return;
  event.preventDefault();
  dialog.showModal();
});
