'use client';
import { useEffect, useState } from 'react';
import AuthGuard from '@/components/AuthGuard';
import { api } from '@/lib/api';

const cad = n => Number(n || 0).toLocaleString('fr-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' $ CA';

function Revenus() {
  const [d, setD] = useState(null);
  const [err, setErr] = useState('');
  useEffect(() => { api.revenue().then(setD).catch(e => setErr(e.message)); }, []);
  if (err) return <p style={{ color: '#FF8A8E' }}>⚠️ {err}</p>;
  if (!d) return <p style={{ color: 'var(--muted)' }}>Chargement…</p>;

  return (
    <div>
      <h1 style={{ fontSize: 24, marginBottom: 18 }}>💰 Revenus &amp; audience</h1>
      <div className="kpis">
        <div className="kpi"><span>Revenus billetterie</span><b>{cad(d.totals.ticketRevenueCad)}</b></div>
        <div className="kpi"><span>Billets vendus</span><b>{d.totals.ticketsSold}</b></div>
        <div className="kpi"><span>Relations de suivi</span><b>{d.totals.totalFollows}</b></div>
        <div className="kpi"><span>Abonnés Premium/Pro</span><b>{d.totals.premiumUsers}</b></div>
      </div>
      <div className="card">
        <h3>Détail par créateur</h3>
        <table>
          <thead><tr><th>Nom</th><th>Rôle</th><th>Revenus</th><th>Billets</th><th>Abonnés</th><th>Dont Premium/Pro</th><th>Conversion</th></tr></thead>
          <tbody>
            {d.rows.map(r => (
              <tr key={r.username}>
                <td><b>{r.name}</b><br /><span style={{ color: 'var(--muted)', fontSize: 11.5 }}>@{r.username}</span></td>
                <td>{r.role}</td><td>{cad(r.ticketRevenueCad)}</td><td>{r.ticketsSold}</td>
                <td>{r.followers}</td><td>{r.premiumFollowers}</td>
                <td>{r.followers > 0 ? r.conversionRate + ' %' : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function Page() { return <AuthGuard><Revenus /></AuthGuard>; }
