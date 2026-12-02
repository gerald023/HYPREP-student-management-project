import { supabase } from './supabaseclient.js';
import { api } from './api.js';

const HOME = {
  admin: '/admin/dashboard.html',
  instructor: '/instructor/dashboard.html',
  student: '/student/dashboard.html',
};

export async function login(email, password) {
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  console.log(error);
  
  if (error) throw new Error('Wrong email or password');
  const { user } = await api('/me');
  window.location.href = HOME[user.role];
}

export async function logout() {
  await supabase.auth.signOut();
  window.location.href = '/login.html';
}

// Call at the top of every protected page: const user = await guardPage(['admin']);
// The server still checks the role on every request. This only stops people
// from seeing pages that are not for them.
export async function guardPage(allowedRoles) {
  try {
    const { user } = await api('/me');
    if (!allowedRoles.includes(user.role)) {
      window.location.href = HOME[user.role];
      return null;
    }
    return user;
  } catch {
    window.location.href = '/login.html';
    return null;
  }
}