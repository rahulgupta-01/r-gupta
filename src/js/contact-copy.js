export function initializeContactCopy(main) {
  const status = main.querySelector('#copy-status');
  const restoreTimers = new WeakMap();

  for (const button of main.querySelectorAll('.copy-button')) {
    button.hidden = !navigator.clipboard;
    const label = button.getAttribute('aria-label');

    button.addEventListener('click', async () => {
      clearTimeout(restoreTimers.get(button));
      status.textContent = '';
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        status.textContent = label.replace(/^Copy /, '') + ' copied.';
        button.title = 'Copied';
        button.classList.add('is-copied');
        restoreTimers.set(button, setTimeout(() => {
          button.title = label;
          button.classList.remove('is-copied');
        }, 1800));
      } catch {
        button.title = label;
        button.classList.remove('is-copied');
        status.textContent = 'Unable to copy. Select the contact detail to copy it manually.';
      }
    });
  }
}
