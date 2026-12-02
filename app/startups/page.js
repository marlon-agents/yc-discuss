import data from '../../data/startups.json';
import Catalog from '../../components/Catalog';
export const metadata = { title: 'Catálogo | YC Discuss' };
export default function Page() {
  return (<main className="wrap"><div style={{ padding: '36px 0 0' }}><div className="kicker">Catálogo</div><h1 style={{ fontSize: 'clamp(36px,6vw,64px)', margin: '8px 0 0' }}>Startups de 2026 em diante</h1></div><Catalog startups={data} /></main>);
}
