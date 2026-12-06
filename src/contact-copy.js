import '@fortawesome/fontawesome-free/css/fontawesome.css';
import '@fortawesome/fontawesome-free/css/solid.css';
import '@fortawesome/fontawesome-free/css/brands.css';

const status = document.querySelector('#copy-status');
const restoreTimers = new WeakMap();

for (const button of document.querySelectorAll('.copy-button')) {
  button.hidden = !navigator.clipboard;
  const label = button.getAttribute('aria-label');
  const icon = button.querySelector('i');

  button.addEventListener('click', async () => {
    clearTimeout(restoreTimers.get(button));
    status.textContent = '';
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      status.textContent = label.replace(/^Copy /, '') + ' copied.';
      button.title = 'Copied';
      icon.classList.replace('fa-copy', 'fa-check');
      restoreTimers.set(button, setTimeout(() => {
        button.title = label;
        icon.classList.replace('fa-check', 'fa-copy');
      }, 1800));
    } catch {
      button.title = label;
      icon.classList.replace('fa-check', 'fa-copy');
      status.textContent = 'Unable to copy. Select the contact detail to copy it manually.';
    }
  });
}
