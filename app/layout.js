import './globals.css';
const B = process.env.NEXT_PUBLIC_BASE_PATH || '';
const SITE = 'https://marlonferreira1800-hue.github.io';
const BASE = `${SITE}${B}`;
export const metadata = {
  metadataBase: new URL(SITE),
  title: { default: 'YC Discuss: comente e fale com os fundadores das startups da YC', template: '%s | YC Discuss' },
  description: 'Catálogo aberto das startups da Y Combinator (lotes de 2026 em diante). Cada startup é uma conversa: pergunte, comente e o fundador responde ali mesmo.',
  keywords: ['Y Combinator', 'startups YC', 'catálogo de startups', 'comentários', 'fundadores'],
  alternates: { canonical: `${BASE}/` },
  verification: { google: '456zCDfM43D6Mw6NoeU0CzFsWc4ZkVR6ERo5kPr0n3c' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'YC Discuss',
    title: 'YC Discuss: cada startup da YC é uma conversa',
    description: 'Catálogo aberto das startups da Y Combinator. Comente na página da startup e o fundador responde ali mesmo.',
    url: `${BASE}/`,
  },
  twitter: {
    card: 'summary',
    title: 'YC Discuss: cada startup da YC é uma conversa',
    description: 'Catálogo aberto das startups da Y Combinator. Comente e fale com o fundador.',
  },
};
export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR"><body>
      <header className="top">
        <a href={`${B}/`} className="brand"><span className="mark">¶</span> yc/discuss</a>
        <nav><a href={`${B}/startups/`}>Catálogo</a><a href="https://github.com/yc-oss/api">Fonte dos dados</a></nav>
      </header>
      {children}
      <footer className="foot">
        <p>Projeto open source, independente, sem vínculo com a Y Combinator. Dados públicos via yc-oss/api. Lotes de 2026 em diante.</p>
      </footer>
    </body></html>
  );
}
