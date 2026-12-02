import { guardPage, logout } from './auth.js';
import { esc } from './ui.js';

const NAV = [
  { key: 'dashboard', label: 'Dashboard', href: '/admin/dashboard.html' },
  { key: 'students',  label: 'Students',  href: '/admin/students.html' },
  { key: 'classes',   label: 'Classes',   href: '/admin/classes.html' },
];

export async function initAdmin(activeKey, title) {
  const user = await guardPage(['admin']);
  // Wrong role or not logged in: guardPage is redirecting, so stop this page's script here
  if (!user) return new Promise(() => {});

  document.getElementById('sidebar').innerHTML = `
    <label for="nav-toggle" class="drawer-overlay"></label>
    <ul class="menu bg-base-100 min-h-full w-64 p-4 gap-1">
      <li class="mb-4 px-2 text-xl font-bold">Hyprep<span class="text-primary">SMS</span></li>
      ${NAV.map((n) => `<li><a href="${n.href}" class="${n.key === activeKey ? 'menu-active' : ''}">${n.label}</a></li>`).join('')}
    </ul>`;

  document.getElementById('topbar').innerHTML = `
    <div class="navbar bg-base-100 border-b border-base-300 px-4">
      <label for="nav-toggle" class="btn btn-ghost btn-square lg:hidden" aria-label="Open menu">☰</label>
      <h1 class="flex-1 px-2 text-lg font-semibold">${esc(title)}</h1>
      <span class="mr-3 hidden text-sm text-base-content/70 sm:inline">${esc(user.full_name)}</span>
      <button id="logout-btn" class="btn btn-sm btn-outline">Log out</button>
    </div>`;
  document.getElementById('logout-btn').addEventListener('click', logout);
  return user;
}