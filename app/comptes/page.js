'use client';
import { useEffect, useState } from 'react';
import AuthGuard from '@/components/AuthGuard';
import { api } from '@/lib/api';

function Comptes() {
  const [users, setUsers] = useState(null);
  const [err, setErr] = useState('');
  const [pwFor, setPwFor] = useState(null);
  const [pw, setPw] = useState('');

  const load = () => api.users().then(d => setUsers(d.users)).catch(e => setErr(e.message));
  useEffect(() => { load(); }, []);

  const act = async (fn) => { try { await fn(); load(); } catch (e) { alert(e.message); } };

  if (err) return <p style={{ color: '#FF8A8E' }}>⚠️ {err}</p>;
  if (!users) return <p style={{ color: 'var(--muted)' }}>Chargement…</p>;

  return (
    <div>
      <h1 style={{ fontSize: 24, marginBottom: 18 }}>👥 Comptes ({users.length})</h1>
      <div className="card">
        <table>
          <thead><tr><th>Compte</th><th>Rôle</th><th>Courriel</th><th>Statut</th><th>Actions</th></tr></thead>
          <tbody>
            {users.map(u => (
              <tr key={u.username}>
                <td><b>{u.name}</b><br /><span style={{ color: 'var(--muted)', fontSize: 11.5 }}>@{u.username}</span></td>
                <td>{u.role}</td>
                <td style={{ fontSize: 12 }}>{u.email || '—'}</td>
                <td><span className={'pill ' + (u.suspended ? 'bad' : 'ok')}>{u.suspended ? 'Suspendu' : 'Actif'}</span></td>
                <td style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  <button className="btn btn-ghost" style={{ padding: '6px 10px', fontSize: 12 }}
                    onClick={() => { setPwFor(u.username); setPw(''); }}>🔑 Mot de passe</button>
                  {u.role !== 'admin' && (
                    <>
                      <button className="btn btn-ghost" style={{ padding: '6px 10px', fontSize: 12 }}
                        onClick={() => act(() => api.userAction(u.username, 'suspend'))}>
                        {u.suspended ? '▶ Réactiver' : '⏸ Suspendre'}
                      </button>
                      <button className="btn btn-danger" style={{ padding: '6px 10px', fontSize: 12 }}
                        onClick={() => { if (confirm('Supprimer ' + u.name + ' ?')) act(() => api.userDelete(u.username)); }}>Supprimer</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pwFor && (
        <div style={{ position: 'fixed', inset: 0, background: '#000A', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <div className="card" style={{ maxWidth: 360, width: '90%' }}>
            <h3>Nouveau mot de passe pour {pwFor}</h3>
            <input type="text" value={pw} onChange={e => setPw(e.target.value)} placeholder="6 caractères minimum" style={{ marginBottom: 14 }} />
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button className="btn btn-ghost" onClick={() => setPwFor(null)}>Annuler</button>
              <button className="btn btn-grad" disabled={pw.length < 6}
                onClick={() => act(() => api.userAction(pwFor, 'password', pw)).then(() => setPwFor(null))}>Réinitialiser</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Page() { return <AuthGuard><Comptes /></AuthGuard>; }
