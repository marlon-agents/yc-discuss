import './globals.css';
export const metadata = { title: 'YC Discuss', description: 'Cada startup da YC é uma conversa. Comente e fale com o fundador.' };
export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR"><body>
      <header className="top">
        <a href="/" className="brand"><span className="mark">¶</span> yc/discuss</a>
        <nav><a href="/startups/">Catálogo</a><a href="https://github.com/yc-oss/api">Fonte dos dados</a></nav>
      </header>
      {children}
      <footer className="foot">
        <p>Projeto open source, independente, sem vínculo com a Y Combinator. Dados públicos via yc-oss/api. Lotes de 2026 em diante.</p>
      </footer>
    </body></html>
  );
}
