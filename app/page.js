import data from '../data/startups.json';
const B = process.env.NEXT_PUBLIC_BASE_PATH || '';
export default function Home() {
  const hiring = data.filter((s) => s.hiring).length;
  const batches = new Set(data.map((s) => s.batch)).size;
  return (
    <main className="wrap">
      <section className="hero">
        <div className="kicker">Startups da Y Combinator, 2026 em diante</div>
        <h1>Não é vitrine.<br/>É <em>conversa</em> com quem construiu.</h1>
        <p className="lede">Cada startup tem uma página aberta. Você pergunta, discorda, elogia. O fundador responde ali, na frente de todo mundo.</p>
        <a className="cta" href={`${B}/startups/`}>Ver as {data.length} startups →</a>
      </section>

      <div className="thread" aria-label="Exemplo de conversa">
        <div className="bar"><span>/startups/exemplo</span><span>3 respostas</span></div>
        <div className="msg"><div className="who">@leitor · 2h</div>Como vocês lidam com latência em produção? Dá pra rodar isso offline?</div>
        <div className="msg founder"><div className="who">@fundadora <span className="badge">fundador</span> · 1h</div>Dá. O modelo pequeno roda local, o grande fica na nuvem. Postamos os números semana que vem.</div>
        <div className="msg"><div className="who">@leitor · 40min</div>Perfeito, vou testar e volto com feedback.</div>
      </div>

      <section className="steps">
        <div className="step"><b>01</b><h3>Escolha uma startup</h3><p>Busque por lote, setor ou quem está contratando.</p></div>
        <div className="step"><b>02</b><h3>Deixe sua pergunta</h3><p>Qualquer pessoa pode comentar. Sem curadoria de investidor.</p></div>
        <div className="step"><b>03</b><h3>O fundador responde</h3><p>Perfil com selo, reivindicado e aprovado na mão.</p></div>
      </section>

      <section className="stats">
        <div><b>{data.length}</b><span>startups no catálogo</span></div>
        <div><b>{batches}</b><span>lotes (2026 em diante)</span></div>
        <div><b>{hiring}</b><span>contratando agora</span></div>
      </section>

      <section className="honest">
        <h2>Estado atual: o catálogo está pronto, os comentários vêm a seguir.</h2>
        <p>O difícil é fazer os fundadores aparecerem. Por isso o começo é pequeno: poucas startups, fundadores convidados um a um. Código aberto, feito em público.</p>
      </section>
    </main>
  );
}
