'use client';
import { useEffect, useState } from 'react';
import AuthGuard from '@/components/AuthGuard';
import { api } from '@/lib/api';

function Parametres() {
  const [schema, setSchema] = useState(null);
  const [values, setValues] = useState({});
  const [draft, setDraft] = useState({});
  const [err, setErr] = useState('');
  const [saving, setSaving] = useState(null);

  useEffect(() => {
    api.settingsSchema().then(d => { setSchema(d.schema); setValues(d.values); setDraft(d.values); }).catch(e => setErr(e.message));
  }, []);

  if (err) return <p style={{ color: '#FF8A8E' }}>⚠️ {err}</p>;
  if (!schema) return <p style={{ color: 'var(--muted)' }}>Chargement…</p>;

  const categories = [...new Set(schema.map(s => s.category))];

  const save = async cat => {
    setSaving(cat);
    const fields = schema.filter(s => s.category === cat);
    const payload = Object.fromEntries(fields.map(f => [f.key, draft[f.key]]));
    try {
      await api.settingsSave(payload);
      setValues(v => ({ ...v, ...payload }));
    } catch (e) { alert(e.message); }
    setSaving(null);
  };

  return (
    <div>
      <h1 style={{ fontSize: 24, marginBottom: 18 }}>⚙️ Paramètres du site</h1>
      {categories.map(cat => {
        const fields = schema.filter(s => s.category === cat);
        const dirty = fields.some(f => String(draft[f.key]) !== String(values[f.key]));
        return (
          <div className="card" key={cat}>
            <h3>{cat}</h3>
            {fields.map(f => (
              <div className="f-row" key={f.key}>
                <label htmlFor={f.key}>{f.label}</label>
                {f.type === 'textarea'
                  ? <textarea id={f.key} rows={2} value={draft[f.key] ?? ''} onChange={e => setDraft(d => ({ ...d, [f.key]: e.target.value }))} />
                  : <input id={f.key} type={f.type === 'number' ? 'number' : 'text'} value={draft[f.key] ?? ''}
                      onChange={e => setDraft(d => ({ ...d, [f.key]: e.target.value }))} />}
              </div>
            ))}
            <button className="btn btn-grad" disabled={!dirty || saving === cat} onClick={() => save(cat)}>
              {saving === cat ? 'Enregistrement…' : 'Enregistrer'}
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default function Page() { return <AuthGuard><Parametres /></AuthGuard>; }
