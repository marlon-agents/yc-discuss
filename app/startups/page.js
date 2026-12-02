import data from '../../data/startups.json';
import Catalog from '../../components/Catalog';
const B = process.env.NEXT_PUBLIC_BASE_PATH || '';
const SITE = 'https://marlonferreira1800-hue.github.io';
export const metadata = {
  title: 'Catálogo de startups da YC (2026 em diante)',
  description: 'Busque e filtre as startups da Y Combinator por lote, setor e quem está contratando. Cada startup tem uma página de conversa aberta com o fundador.',
  alternates: { canonical: `${SITE}${B}/startups/` },
};
export default function Page() {
  return (<main className="wrap"><div style={{ padding: '36px 0 0' }}><div className="kicker">Catálogo</div><h1 style={{ fontSize: 'clamp(36px,6vw,64px)', margin: '8px 0 0' }}>Startups de 2026 em diante</h1></div><Catalog startups={data} /></main>);
}
