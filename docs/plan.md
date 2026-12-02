# YC Discuss (nome provisório)

Catálogo open source de startups da Y Combinator onde qualquer pessoa comenta na página da startup e o fundador responde ali mesmo.

Status: catálogo e landing prontos (877 startups, lotes de 2026 em diante). Comentários: próxima fase.

## Rodar
```
npm install
npm run import   # baixa os dados do yc-oss/api
npm run dev
```

## Por que
Os catálogos de YC que existem são só vitrine ou busca. Aqui cada startup é um espaço de conversa entre pessoas e fundador.

## MVP
1. Catálogo só com startups de lotes de 2026 em diante (nada de 2025 e antes), com busca e filtro por lote, setor e "contratando". Filtro extra de IA e dados: a decidir
2. Página da startup: dados da YC, links, vagas
3. Login (GitHub/Google) + comentários e respostas
4. Selo "fundador" por reivindicação, aprovada na mão no início
5. Aviso por e-mail ao fundador quando alguém comenta
6. Moderação básica: denunciar e apagar

## Stack
Next.js, Supabase (banco, login, comentários), Vercel.
Dados: https://github.com/yc-oss/api (importados por script, atualizados por agendamento). O script filtra por lote: só 2026 em diante.

## Estrutura do repositório
```
/README.md
/LICENSE            (MIT)
/CONTRIBUTING.md
/docs/plan.md       (este plano, por fases)
/scripts/import-yc.ts
/app                (Next.js)
/supabase/schema.sql
```

## Roadmap
- Fase 1: catálogo + página da startup
- Fase 2: login + comentários
- Fase 3: reivindicar perfil + avisos
- Fase 4: moderação + convite a 10-20 fundadores de startups que contratam

## Dados e privacidade
Escopo: lotes de 2026 em diante. Só dados públicos da YC, com fonte citada. Sem coletar e-mails de fundadores.

## Licença
MIT
