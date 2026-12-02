import Comments from '../../../components/Comments';
import data from '../../../data/startups.json';
const B = process.env.NEXT_PUBLIC_BASE_PATH || '';
const SITE = 'https://marlonferreira1800-hue.github.io';
export function generateStaticParams() { return data.map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = data.find((x) => x.slug === slug);
  if (!s) return {};
  const title = `${s.name} (${s.batch}): perguntas e respostas com o fundador`;
  const description = s.oneLiner
    ? `${s.oneLiner} Comente e fale com o fundador de ${s.name} no YC Discuss.`
    : `Conversa aberta sobre ${s.name}, startup ${s.batch} da Y Combinator.`;
  return {
    title,
    description,
    alternates: { canonical: `${SITE}${B}/startups/${s.slug}/` },
    openGraph: { title, description, type: 'article' },
  };
}
export default async function Page({ params }) {
  const { slug } = await params;
  const s = data.find((x) => x.slug === slug);
  return (
    <main className="wrap"><div className="detail">
      <a href={`${B}/startups/`} className="mono" style={{ fontSize: 13 }}>← catálogo</a>
      <div className="kicker" style={{ marginTop: 18 }}>{s.batch} · {s.industry}</div>
      <h1>{s.name}</h1>
      <p className="lede">{s.oneLiner}</p>
      <p>{s.description}</p>
      <div className="meta" style={{ margin: '14px 0' }}>{s.hiring && <span className="tag hot">contratando</span>}{(s.tags || []).map((t) => <span className="tag" key={t}>{t}</span>)}</div>
      <p className="mono" style={{ fontSize: 14 }}>{s.website && <a href={s.website}>site</a>} · <a href={s.ycUrl}>perfil na YC</a> · {s.location}</p>
      <div className="thread"><div className="bar"><span>conversa</span><span>entre com o GitHub para comentar</span></div>
        <div style={{ padding: 16 }}><Comments slug={s.slug} /></div></div>
    </div></main>
  );
}
