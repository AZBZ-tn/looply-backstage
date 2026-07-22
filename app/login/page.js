'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Wave from '@/components/Wave';
import { getToken, setToken, getApiBase, setApiBase, testConnection } from '@/lib/api';

export default function Login() {
  const router = useRouter();
  const [base, setBase] = useState('');
  const [token, setTok] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  useEffect(() => {
    setBase(getApiBase()); setTok(getToken());
  }, []);

  const submit = async () => {
    setErr(''); setBusy(true);
    setApiBase(base.trim()); setToken(token.trim());
    try {
      await testConnection();
      router.push('/');
    } catch (e) {
      setErr(e.message || 'Connexion impossible');
    }
    setBusy(false);
  };

  return (
    <div className="login-wrap">
      <div className="login-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
          <Wave size={38} /><h1 style={{ fontSize: 20, margin: 0 }}>Looply Backstage</h1>
        </div>
        <p style={{ color: 'var(--muted)', fontSize: 13.5, marginBottom: 22, lineHeight: 1.6 }}>
          Application indépendante de gestion technique de Looply.
        </p>

        <div className="f-row">
          <label htmlFor="base">Adresse de votre site Looply</label>
          <input id="base" placeholder="https://looply.up.railway.app" value={base} onChange={e => setBase(e.target.value)} />
        </div>
        <div className="f-row">
          <label htmlFor="tok">Jeton d&apos;accès administrateur</label>
          <input id="tok" type="password" placeholder="Collez le jeton (variable ADMIN_API_TOKEN)" value={token}
            onChange={e => setTok(e.target.value)} onKeyDown={e => e.key === 'Enter' && submit()} />
        </div>
        {err && <p style={{ color: '#FF8A8E', fontSize: 13, marginBottom: 14 }}>⚠️ {err}</p>}
        <button className="btn btn-grad" style={{ width: '100%', justifyContent: 'center' }} disabled={busy || !base || !token} onClick={submit}>
          {busy ? 'Connexion…' : 'Se connecter'}
        </button>
        <p style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 16, lineHeight: 1.6 }}>
          Le jeton se trouve dans Railway → votre service Looply → Variables → <b>ADMIN_API_TOKEN</b>.
          Il reste uniquement sur cet appareil — ne le partagez jamais.
        </p>
      </div>
    </div>
  );
}
