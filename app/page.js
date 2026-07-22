'use client';
import { useEffect, useState } from 'react';
import { CheckCircle2, AlertTriangle, Download, Users2 } from 'lucide-react';
import AuthGuard from '@/components/AuthGuard';
import { api } from '@/lib/api';

function Dashboard() {
  const [s, setS] = useState(null);
  const [err, setErr] = useState('');

  const load = () => api.stats().then(setS).catch(e => setErr(e.message));
  useEffect(() => { load(); }, []);

  if (err) return <p style={{ color: '#FF8A8E' }}>⚠️ {err}</p>;
  if (!s) return <p style={{ color: 'var(--muted)' }}>Chargement…</p>;

  const st = s.storage || {};

  return (
    <div>
      <h1 style={{ fontSize: 24, marginBottom: 18 }}>Tableau de bord</h1>

      {st.onRailway && st.mountMismatch && (
        <div className="banner red"><AlertTriangle size={16} style={{ verticalAlign: -2 }} /> <b>Conflit de configuration détecté</b> — DATA_DIR ({st.manualDataDir}) diffère du volume réel ({st.railwayVolumeMountPath}). Le volume réel est utilisé automatiquement, mais supprimez DATA_DIR de vos Variables Railway pour éviter toute confusion.</div>
      )}
      {st.onRailway && !st.ephemeral && !st.mountMismatch && (
        <div className="banner green">
          <CheckCircle2 size={16} style={{ verticalAlign: -2 }} /> <b>Stockage persistant actif</b> — {st.dataDir}{st.volume ? ` (volume ${st.volume})` : ''}.
          {st.bootProof?.provenPersistent
            ? <> Preuve empirique : survit depuis {new Date(st.bootProof.firstSeenAt).toLocaleString('fr-CA')} ({st.bootProof.previousBoots} redémarrage(s)).</>
            : <> Aucun redémarrage antérieur enregistré pour l&apos;instant.</>}
          {st.lastBackup ? <> Dernière sauvegarde : {st.lastBackup}.</> : null}
        </div>
      )}
      {st.ephemeral && (
        <div className="banner red"><AlertTriangle size={16} style={{ verticalAlign: -2 }} /> <b>Stockage éphémère</b> — aucun volume détecté. Les données seront perdues au prochain déploiement.</div>
      )}

      <div className="kpis">
        <div className="kpi"><span>Comptes créés</span><b>{s.users?.total ?? '—'}</b></div>
        <div className="kpi"><span>Connectés (24 h)</span><b>{s.users?.new7 ?? '—'}</b></div>
        <div className="kpi"><span>Nouveaux (7 j)</span><b>{s.users?.new7 ?? '—'}</b></div>
        <div className="kpi"><span>Nouveaux (30 j)</span><b>{s.users?.new30 ?? '—'}</b></div>
      </div>

      <div className="card">
        <h3><Users2 size={16} style={{ verticalAlign: -3 }} /> Répartition des comptes</h3>
        <table>
          <thead><tr><th>Rôle</th><th>Nombre</th></tr></thead>
          <tbody>
            {Object.entries(s.users?.byRole || {}).map(([role, n]) => (
              <tr key={role}><td>{role}</td><td>{n}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ flex: 1 }}>
          <h3 style={{ marginBottom: 4 }}>💾 Sauvegarde</h3>
          <p style={{ fontSize: 13, color: 'var(--muted)' }}>Téléchargez une copie fraîche de la base Looply sur cet appareil.</p>
        </div>
        <a href={api.backupUrl() + '?token=inline'} onClick={e => {
          e.preventDefault();
          fetch(api.backupUrl(), { headers: { Authorization: 'Bearer ' + (localStorage.getItem('backstage_token') || '') } })
            .then(r => r.blob()).then(b => {
              const url = URL.createObjectURL(b);
              const a = document.createElement('a');
              a.href = url; a.download = 'looply-sauvegarde-' + new Date().toISOString().slice(0, 10) + '.db';
              a.click(); URL.revokeObjectURL(url);
            });
        }} className="btn btn-grad"><Download size={15} />Télécharger</a>
      </div>
    </div>
  );
}

export default function Page() { return <AuthGuard><Dashboard /></AuthGuard>; }
