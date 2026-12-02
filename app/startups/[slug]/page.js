import data from '../../../data/startups.json';
export function generateStaticParams() { return data.map((s) => ({ slug: s.slug })); }
export default async function Page({ params }) {
  const { slug } = await params;
  const s = data.find((x) => x.slug === slug);
  return (
    <main className="wrap"><div className="detail">
      <a href="/startups/" className="mono" style={{ fontSize: 13 }}>← catálogo</a>
      <div className="kicker" style={{ marginTop: 18 }}>{s.batch} · {s.industry}</div>
      <h1>{s.name}</h1>
      <p className="lede">{s.oneLiner}</p>
      <p>{s.description}</p>
      <div className="meta" style={{ margin: '14px 0' }}>{s.hiring && <span className="tag hot">contratando</span>}{(s.tags || []).map((t) => <span className="tag" key={t}>{t}</span>)}</div>
      <p className="mono" style={{ fontSize: 14 }}>{s.website && <a href={s.website}>site</a>} · <a href={s.ycUrl}>perfil na YC</a> · {s.location}</p>
      <div className="thread"><div className="bar"><span>conversa</span><span>0 comentários</span></div>
        <div className="empty" style={{ margin: 0, border: 0 }}>Os comentários chegam na próxima fase. Aqui vão ficar as perguntas e as respostas do fundador.</div></div>
    </div></main>
  );
}
