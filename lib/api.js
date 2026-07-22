'use client';

/* Client API Backstage — appelle le backend Looply principal (autre
   domaine) avec un jeton porteur, jamais un cookie. Le jeton est saisi
   une fois à la connexion et conservé dans le stockage local de CET
   appareil ; il n'est jamais transmis à un autre site. */

const KEY = 'backstage_token';
const KEY_BASE = 'backstage_api_base';

export const getToken = () => (typeof window === 'undefined' ? '' : localStorage.getItem(KEY) || '');
export const setToken = t => localStorage.setItem(KEY, t);
export const clearToken = () => localStorage.removeItem(KEY);

export const getApiBase = () =>
  (typeof window === 'undefined' ? '' : localStorage.getItem(KEY_BASE)) ||
  process.env.NEXT_PUBLIC_API_BASE || '';
export const setApiBase = b => localStorage.setItem(KEY_BASE, b.replace(/\/$/, ''));

async function call(path, opts = {}) {
  const base = getApiBase();
  if (!base) throw new Error('Adresse du site Looply non configurée');
  const token = getToken();
  const res = await fetch(base + path, {
    ...opts,
    headers: {
      ...(opts.body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: 'Bearer ' + token } : {}),
      ...(opts.headers || {})
    }
  });
  let data = null;
  try { data = await res.json(); } catch { /* réponse binaire (sauvegarde) gérée à part */ }
  if (!res.ok) throw new Error((data && data.error) || 'Erreur (' + res.status + ')');
  return data;
}

export const api = {
  stats: () => call('/api/admin/stats'),
  users: () => call('/api/admin/users'),
  userAction: (username, action, value) => call('/api/admin/users', { method: 'PUT', body: JSON.stringify({ username, action, value }) }),
  userDelete: username => call('/api/admin/users?username=' + encodeURIComponent(username), { method: 'DELETE' }),
  revenue: () => call('/api/admin/revenue'),
  settingsSchema: () => call('/api/admin/settings'),
  settingsSave: values => call('/api/admin/settings', { method: 'PUT', body: JSON.stringify(values) }),
  reports: () => call('/api/reports'),
  reportUpdate: (id, status) => call('/api/reports', { method: 'PUT', body: JSON.stringify({ id, status }) }),
  backupUrl: () => getApiBase() + '/api/admin/backup'
};

/* Vérifie que le jeton et l'adresse fonctionnent, sans rien exiger de plus */
export async function testConnection() {
  await call('/api/admin/stats');
  return true;
}
