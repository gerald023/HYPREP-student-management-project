import { login,  } from './auth.js';

    const $ = (id) => document.getElementById(id);

    /* ---------- switch between the two views ---------- */
    const viewLogin = $('view-login');
    const viewReset = $('view-reset');
    $('show-reset').addEventListener('click', () => {
      viewLogin.classList.add('hidden');
      viewReset.classList.remove('hidden');
      $('reset-email').value = $('email').value;   // carry the email over
      $('reset-email').focus();
    });
    $('show-login').addEventListener('click', () => {
      viewReset.classList.add('hidden');
      viewLogin.classList.remove('hidden');
    });

    /* ---------- show / hide password ---------- */
    $('toggle-password').addEventListener('click', (e) => {
      const input = $('password');
      const showing = input.type === 'text';
      input.type = showing ? 'password' : 'text';
      e.target.textContent = showing ? 'Show' : 'Hide';
    });

    /* ---------- sign in ---------- */
    $('login-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const errorBox = $('login-error');
      const button = $('login-submit');
      errorBox.classList.add('hidden');

      const email = $('email').value.trim();
      const password = $('password').value;
      if (!email || !password) {
        errorBox.textContent = 'Enter your email and password.';
        errorBox.classList.remove('hidden');
        return;
      }

      button.disabled = true;
      button.textContent = 'Signing in...';
      try {
        await login(email, password);   // redirects on success
      } catch (err) {
        errorBox.textContent = err.message;
        errorBox.classList.remove('hidden');
        button.disabled = false;
        button.textContent = 'Sign in';
      }
    });

    /* ---------- forgot password ---------- */
    $('reset-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const box = $('reset-message');
      const button = $('reset-submit');
      const email = $('reset-email').value.trim();
      box.className = 'hidden';

      if (!email) {
        box.textContent = 'Enter your email address.';
        box.className = 'rounded-lg text-sm px-3 py-2 bg-red-50 text-red-600';
        return;
      }

      button.disabled = true;
      button.textContent = 'Sending...';
      try {
        await requestPasswordReset(email);
        // Same message whether or not the email exists, so nobody can probe for accounts.
        box.textContent = 'If an account exists for that email, a reset link is on its way.';
        box.className = 'rounded-lg text-sm px-3 py-2 bg-green-50 text-green-700';
      } catch (err) {
        box.textContent = err.message;
        box.className = 'rounded-lg text-sm px-3 py-2 bg-red-50 text-red-600';
      } finally {
        button.disabled = false;
        button.textContent = 'Send reset link';
      }
    });