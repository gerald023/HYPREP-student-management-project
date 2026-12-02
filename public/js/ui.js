// Escape text before putting it into innerHTML (stops injected HTML/scripts)
export const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function toast(message, type = 'success') {
  let box = document.getElementById('toast-box');
  if (!box) {
    box = document.createElement('div');
    box.id = 'toast-box';
    box.className = 'toast toast-top toast-end z-50';
    document.body.appendChild(box);
  }
  const el = document.createElement('div');
  el.className = `alert alert-${type} text-sm`;
  el.textContent = message;
  box.appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

export const confirmAction = (message) => Promise.resolve(window.confirm(message));

export function debounce(fn, ms = 350) {
  let timer;
  return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), ms); };
}

// Fills <span data-error="field"> elements; pass {} to clear them all
export function showFieldErrors(form, errors = {}) {
  form.querySelectorAll('[data-error]').forEach((el) => {
    el.textContent = errors[el.dataset.error] || '';
  });
}

// Grey avatar used when a student has no picture
export const AVATAR = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#e2e8f0"/>' +
  '<circle cx="20" cy="15" r="7" fill="#94a3b8"/><path d="M6 40c2-10 26-10 28 0z" fill="#94a3b8"/></svg>');