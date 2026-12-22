# Mais Vida

## O que é

Site educativo sobre transplante, doação de órgãos e morte encefálica, com foco no rim, feito por acadêmicos de Medicina da UFPB com a Sociedade Paraibana de Nefrologia. É uma página única em React 19, TypeScript, Tailwind v4 e Motion, gerada pelo Vite. Endereço oficial (o do QR Code): https://maisvida-ufpb.vercel.app/

## Rodar

```bash
npm install
npm run dev      # servidor de desenvolvimento em http://localhost:5173
npm run testar   # Prettier (--check) + oxlint + tsc + Vitest
npm run formatar # aplica o Prettier em todo o código
npm run lint     # oxlint (regras de hooks do React incluídas)
npm run check    # testar + build + conferência do build (scripts/check-build.mjs)
```

Para testar o build com os mesmos cabeçalhos de segurança do site no ar:
`npx vite build && node scripts/servir.mjs` (porta 4174; `--relatorio` deixa a CSP só avisando no console).

## Números e fontes

- `src/content/stats.ts` é a **fonte única** dos números do site. Componentes e textos leem `STATS`; nenhum arquivo digita número de novo.
- **Regra R16:** percentual e variação são calculados a partir dos valores (`razao`, `formatarVariacao`), nunca escritos à mão. Um teste em `src/content/content.spec.ts` falha se `site.ts` tiver um percentual digitado.
- Os números de 2025 e a série do rim vêm do **RBT 2025 (ABTO)**. O que ainda falta conferir está em `docs/REVISAO_CONTEUDO.md`.
- Relatos reais (`src/content/relatosPublicados.ts`): trecho literal com menos de 15 palavras, conferido na página de origem, com nome, veículo, data e link.
- Histórias e cartas (`src/content/stories.ts`): também reais. O antes e o depois são resumos da equipe em terceira pessoa (sem fala atribuída), com idade na data da matéria e link para a fonte; nas cartas, trecho literal com menos de 15 palavras.

## Publicar

```bash
npm run publicar
```

- Só publica da `main` sem mudanças pendentes e igual a `origin/main` (`scripts/guarda-publicacao.mjs`). Em qualquer outro caso, para com `ERRO:` e não envia nada.
- Roda o `check` (que gera o build web em `dist/`) e grava na branch `gh-pages`, como um commit novo, sem force push:
  - o `dist/` inteiro: `index.html` e a pasta `assets/` (JS, CSS, fontes e imagens com hash no nome);
  - os assets que a publicação anterior usava, por mais uma publicação (`scripts/assets-vivos.mjs`), para abas já abertas e páginas em cache ainda acharem os chunks delas (o gerador do `.docx`, o confete);
  - o `.nojekyll` e um `vercel.json` com os cabeçalhos de segurança calculados sobre o build (`scripts/seguranca.mjs`): CSP sem `unsafe-inline` em scripts (scripts inline entram por hash), `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` e `Permissions-Policy`, mais `Cache-Control: public, max-age=31536000, immutable` em `/assets/`.
- `node scripts/publicar.mjs --simular` monta a árvore e lista os arquivos, sem commit nem push.
- Os únicos endereços externos liberados são os do VLibras: `https://vlibras.gov.br` e o caminho `https://cdn.jsdelivr.net/gh/spbgovbr-vlibras/`, para onde o gov.br redireciona os arquivos do tradutor.
- A Vercel e o GitHub Pages servem a `gh-pages`. Só a Vercel aplica os cabeçalhos; o GitHub Pages (https://pedrohenriquecostaribeiro.github.io/mais-vida-ufpb/) não aceita cabeçalhos.

## Entrega em arquivo único

```bash
npm run entrega   # gera entrega/MaisVida.html
```

Um HTML autocontido (fontes, imagens e scripts embutidos) para mandar por WhatsApp e abrir sem internet. Sem rede, só o VLibras deixa de carregar, em silêncio.

## Logos

As logos originais ficam em `assets-originais/logos/` (fora do git). `node scripts/otimizar-logos.mjs` corta as bordas, limita a altura e grava `src/assets/logos/*.webp`.

## Estrutura de pastas

```
index.html            página-base (aviso para quando o JS não roda)
src/
  main.tsx            entrada: React, VLibras, limpeza de chaves antigas
  App.tsx             ordem dos blocos
  a11y/               VLibras, ouvir resumo
  components/         hero, layout, ui e sections/ (um bloco por pasta)
  content/            textos e números (stats.ts é a fonte dos números)
  lib/                formatação, armazenamento local, termo .docx, busca do FAQ, quiz
  hooks/              rolagem suave, contadores, movimento reduzido
scripts/              check, publicação, guarda, cabeçalhos, servidor local, entrega, logos
docs/                 plano, revisão de conteúdo, specs e planos de trabalho
```
