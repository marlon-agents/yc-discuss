'use client';
import { useMemo, useState } from 'react';
const B = process.env.NEXT_PUBLIC_BASE_PATH || '';
export default function Catalog({ startups }) {
  const [q, setQ] = useState('');
  const [batch, setBatch] = useState('');
  const [industry, setIndustry] = useState('');
  const [hiring, setHiring] = useState(false);
  const [shown, setShown] = useState(60);
  const batches = useMemo(() => [...new Set(startups.map((s) => s.batch))], [startups]);
  const industries = useMemo(() => [...new Set(startups.map((s) => s.industry))].filter(Boolean).sort(), [startups]);
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return startups.filter((s) =>
      (!batch || s.batch === batch) && (!industry || s.industry === industry) && (!hiring || s.hiring) &&
      (!t || `${s.name} ${s.oneLiner} ${(s.tags || []).join(' ')}`.toLowerCase().includes(t)));
  }, [startups, q, batch, industry, hiring]);
  return (
    <>
      <div className="filters">
        <input placeholder="Buscar: nome, tema, tag (ex: AI, fintech)" value={q} onChange={(e) => { setQ(e.target.value); setShown(60); }} />
        <select value={batch} onChange={(e) => { setBatch(e.target.value); setShown(60); }}><option value="">Todos os lotes</option>{batches.map((b) => <option key={b}>{b}</option>)}</select>
        <select value={industry} onChange={(e) => { setIndustry(e.target.value); setShown(60); }}><option value="">Todos os setores</option>{industries.map((b) => <option key={b}>{b}</option>)}</select>
        <label className="chk"><input type="checkbox" style={{ minWidth: 0 }} checked={hiring} onChange={(e) => { setHiring(e.target.checked); setShown(60); }} /> contratando</label>
      </div>
      <div className="count">{list.length} de {startups.length} startups</div>
      <div className="grid">
        {list.slice(0, shown).map((s) => (
          <a className="card" key={s.slug} href={`${B}/startups/${s.slug}/`}>
            <div className="row">
              {s.logo ? <img src={s.logo} alt="" loading="lazy" /> : <div className="logo" />}
              <div><h3>{s.name}</h3><div className="meta"><span>{s.batch}</span><span>{s.location?.split(',')[0]}</span></div></div>
            </div>
            <p>{s.oneLiner}</p>
            <div className="meta">{s.hiring && <span className="tag hot">contratando</span>}{(s.tags || []).slice(0, 3).map((t) => <span className="tag" key={t}>{t}</span>)}</div>
          </a>
        ))}
      </div>
      {shown < list.length && <p style={{ textAlign: 'center', paddingBottom: 50 }}><button className="cta" style={{ border: 0, cursor: 'pointer' }} onClick={() => setShown(shown + 60)}>Mostrar mais</button></p>}
    </>
  );
}
