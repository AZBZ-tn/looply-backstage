'use client';
import { useEffect, useState } from 'react';
import AuthGuard from '@/components/AuthGuard';
import { api } from '@/lib/api';

function Moderation() {
  const [reports, setReports] = useState(null);
  const [err, setErr] = useState('');
  const load = () => api.reports().then(d => setReports(d.reports)).catch(e => setErr(e.message));
  useEffect(() => { load(); }, []);

  if (err) return <p style={{ color: '#FF8A8E' }}>⚠️ {err}</p>;
  if (!reports) return <p style={{ color: 'var(--muted)' }}>Chargement…</p>;

  return (
    <div>
      <h1 style={{ fontSize: 24, marginBottom: 18 }}>🚩 Modération ({reports.length})</h1>
      <div className="card">
        {reports.length === 0 && <p style={{ color: 'var(--muted)' }}>Aucun signalement pour l&apos;instant.</p>}
        {reports.map(r => (
          <div key={r.id} style={{ borderBottom: '1px solid var(--line)', padding: '12px 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
              <b>{r.name} — {r.kind}</b>
              <span className={'pill ' + (r.status === 'done' ? 'ok' : 'bad')}>{r.status === 'done' ? 'Traité' : 'Ouvert'}</span>
            </div>
            <p style={{ fontSize: 13, color: 'var(--muted)', margin: '6px 0' }}>{r.message}</p>
            {r.status !== 'done' && (
              <button className="btn btn-ghost" style={{ padding: '6px 10px', fontSize: 12 }}
                onClick={() => api.reportUpdate(r.id, 'done').then(load)}>Marquer traité</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Page() { return <AuthGuard><Moderation /></AuthGuard>; }
