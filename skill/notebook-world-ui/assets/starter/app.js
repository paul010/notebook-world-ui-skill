const root = document.documentElement;
const themeButton = document.querySelector('[data-theme-toggle]');
const storage = {
  get(key) {
    try { return window.localStorage.getItem(key); } catch { return null; }
  },
  set(key, value) {
    try { window.localStorage.setItem(key, value); } catch { /* optional persistence */ }
  },
};

const savedTheme = storage.get('notebook-world-theme');
const systemDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
const initialTheme = savedTheme || (systemDark ? 'dark' : 'light');

function applyTheme(theme) {
  root.dataset.theme = theme;
  themeButton?.setAttribute('aria-label', theme === 'dark' ? 'Switch to light paper' : 'Switch to dark paper');
}

applyTheme(initialTheme);

themeButton?.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  storage.set('notebook-world-theme', next);
});

const pathCopy = {
  learn: 'Learning path selected. Begin with the story map.',
  teach: 'Teaching path selected. Notice the prompt and observation points.',
  ship: 'Shipping path selected. Finish at the production proof checklist.',
};

document.querySelectorAll('[data-path]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-path]').forEach((item) => item.setAttribute('aria-pressed', 'false'));
    button.setAttribute('aria-pressed', 'true');
    const status = document.querySelector('[data-path-status]');
    if (status) status.textContent = pathCopy[button.dataset.path] || '';
  });
});

document.querySelector('[data-copy]')?.addEventListener('click', async (event) => {
  const button = event.currentTarget;
  const prompt = document.querySelector('[data-prompt]')?.textContent || '';
  try {
    await navigator.clipboard.writeText(prompt);
  } catch {
    const area = document.createElement('textarea');
    area.value = prompt;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  }
  button.textContent = 'Copied';
  window.setTimeout(() => { button.textContent = 'Copy prompt'; }, 1600);
});

let savedChecks = {};
try {
  savedChecks = JSON.parse(storage.get('notebook-world-checks') || '{}');
} catch {
  savedChecks = {};
}
document.querySelectorAll('[data-check]').forEach((input) => {
  input.checked = Boolean(savedChecks[input.dataset.check]);
  input.addEventListener('change', () => {
    savedChecks[input.dataset.check] = input.checked;
    storage.set('notebook-world-checks', JSON.stringify(savedChecks));
  });
});
