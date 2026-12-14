# Revisão de código do Mais Vida: correções e melhorias

**Data:** 14/12/2026 · **Origem:** revisão de segurança, arquitetura e qualidade feita em 09/12/2026 sobre a branch `conteudo-mais-vida-02` (a que está no ar em https://maisvida-ufpb.vercel.app/).

## Estado de partida

- 172 testes passando, `tsc` limpo, `npm audit` sem vulnerabilidades, nenhum segredo no histórico do git, nenhum vetor de XSS.
- O site no ar é o build de arquivo único (`dist/index.html`, 1,2 MB, 434 KB gzip), publicado por `npm run publicar` na branch `gh-pages`, que a Vercel e o GitHub Pages servem.
- `main` está 38 commits atrás de `conteudo-mais-vida-02` e não tem commits próprios.

## Achados e o que fazer com cada um

### 1. Conteúdo visível

- **Números com duas fontes de verdade.** `src/content/mv/stats.ts` (regra R16: percentual calculado, nunca escrito à mão) convive com `src/content/heroPaineis.ts`, `src/content/rim.ts` e textos de `src/content/site.ts` com valores digitados.
  - A RBT 2025 (`RBT-2025-Populacao.pdf`, ABTO) traz os transplantes de rim **2024 = 6.325** e **2025 = 6.697**, e diz no texto "crescimento de 5,9%". O "+5,9% vs 2024" do hero está **certo**. O `stats.ts` guarda **6.297** para 2024 (valor do relatório anterior) e por isso diverge.
  - A RBT 2025 traz **20,3** doadores efetivos pmp no Brasil em 2025. O `stats.ts` guarda **20,2** (Ministério da Saúde) para o mesmo indicador e ano.
  - Brasil 2025, RBT: **15.940** notificações, **9.261** entrevistas, **4.200** recusas (45%). Rim 2025: **5.844** com doador falecido e **853** com doador vivo.
  - **Decisão:** um só arquivo de números (`stats.ts`), com a RBT 2025 como fonte dos números de 2025 e da série do rim. Toda variação e todo percentual são calculados a partir dos valores.
  - Os 4 números da Paraíba (11,0 pmp; 49% de recusa; 8 transplantes de rim; 132 na fila) mudam de arquivo sem mudar de valor. A conferência deles continua pendente em `docs/REVISAO_CONTEUDO.md`.
- **Texto provisório:** "Contato do projeto: A confirmar com a equipe" no Sobre. **Decisão:** remover a linha.
- **Avaliação piloto** (estrelas salvas só no navegador, `mv:avaliacao`): ninguém recebe os dados. **Decisão:** remover o componente e apagar a chave antiga do navegador de quem já votou.
- **Depoimentos fictícios** do Sobre ("Participante, 34 anos"). **Decisão do Pedro:** trocar por relatos reais da internet. Como relatos sobre transplante não são comentários sobre o site, eles saem do Sobre e entram no bloco Relatos, como uma subseção "relatos publicados". Regras:
  - 3 relatos de pessoas reais, publicados em fonte pública identificável (gov.br, Agência Brasil, ABTO, SBN, hospitais, imprensa);
  - trecho **literal**, entre aspas, com **menos de 15 palavras**, conferido na página de origem;
  - nome da pessoa como a fonte publicou, nome do veículo, data e link para a matéria completa;
  - nada de fotos copiadas; de preferência um relato de transplante de rim e um de família doadora.
- **Contraste da borda dos campos:** o termo usa `border-black/55` (4,75:1), mas o nome da mensagem e a busca do FAQ usam `border-black/20` (1,6:1). A WCAG 1.4.11 pede 3:1. **Decisão:** todos os campos de texto com `border-black/55`.

### 2. Segurança

- **Sem cabeçalhos de segurança em produção** (só HSTS, que a Vercel põe). **Decisão:** a publicação grava um `vercel.json` na `gh-pages` com:
  - CSP: sem `unsafe-inline` em scripts. Scripts inline entram por hash sha256 calculado sobre o build; o único host externo é `https://vlibras.gov.br`.
    - **Ajuste de 14/12/2026 (decisão do Pedro, opção 1):** o VLibras 7.12 redireciona (302) os arquivos de `vlibras.gov.br/app/` para `https://cdn.jsdelivr.net/gh/spbgovbr-vlibras/`. A CSP libera só esse caminho do jsdelivr (não o host inteiro) em `script-src`, `img-src` e `font-src`, e `frame-src https://vlibras.gov.br` para o iframe do avatar.
  - `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` fechando câmera, microfone, geolocalização e pagamento, e `X-Frame-Options: DENY` junto com `frame-ancestors 'none'`.
  - O GitHub Pages não aceita cabeçalhos e continua sem eles. O endereço oficial (QR Code) é o da Vercel.
- **VLibras:** o `onload` inline do `index.html` impede uma CSP sem `unsafe-inline`. **Decisão:** carregar o VLibras pelo bundle (`src/a11y/vlibras.ts`).
- **Aviso de privacidade** ("nada é enviado nem armazenado") vale para os formulários, mas não para o site. **Decisão:** dois textos, um para os formulários e outro para o rodapé.
- **Material de terceiros no repositório público:** `docs/2026_2_GUIA_DE_BOLSO_UFPB_NEFROLOGIA-9-10.pdf`, `docs/index.html` (site de outra equipe) e `docs/links.txt`. **Decisão:** tirar dos arquivos versionados (ficam no disco e no `.gitignore`), sem reescrever o histórico.

### 3. Publicação

- `npm run publicar` não roda testes nem `tsc`. **Decisão:** o `check` passa a rodar os dois.
- `publicar.mjs` publica a pasta de trabalho de qualquer branch. **Decisão:** só publica da `main`, sem mudanças pendentes e igual a `origin/main`.
- Sem README e sem CI. **Decisão:** README curto e um workflow do GitHub Actions rodando `npm run check`.
- **Decisão:** levar o trabalho para a `main` (fast-forward) e publicar dela.

### 4. Arquitetura e qualidade do código

- Dois formatadores de número (`src/lib/formatar.ts` com cache e `src/lib/mv/format.ts` sem cache, chamado a cada quadro de animação). **Decisão:** fica `formatar.ts`.
- Dois contadores (`Contador` com o tipo `Numero` e `ContadorValor`). **Decisão:** fica `ContadorValor`, e o tipo `Numero` some junto com a fonte de números duplicada.
- Duas constantes de easing iguais (`EASE`, `EASE_SAIDA`). **Decisão:** fica `EASE`.
- Código morto:
  - exports sem uso: `INSTITUTIONS`, `INSTITUTIONAL_STRIP`, `CREATORS_STRIP`, `JOURNEY_SECTION`, `ORGANS_SECTION`, `QUIZ_SECTION`, `ABOUT_SECTION`, `SITE.title`, `SITE.tagline`, `SITE.url` e `SITE.vlibrasScript`;
  - props `fotoPessoa`/`fotoFlor` nunca passadas;
  - `src/assets/img/pessoa.webp` sem uso, a pasta `img/` da raiz sem uso e `tirarFundo` em `scripts/otimizar-logos.mjs`, que nunca é ligado;
  - comentário desatualizado em `useLenis.ts` (cita `scroll-mt-28`, o código usa `scroll-mt-16`).
- `ROUTES` guarda caminhos (`/transplantes`) de um site multipágina que não existe mais e é consultado por busca com `throw`. **Decisão:** trocar por um registro de cabeçalhos por id.
- O termo junta os órgãos numa string com dois espaços e a prévia separa de volta com `split('  ')`. **Decisão:** o termo expõe a lista.
- Pastas `content/mv/` e `lib/mv/` herdadas do projeto portado. **Decisão:** juntar em `content/` e `lib/`.
- Estilo misturado (aspas duplas e ponto e vírgula em 5 arquivos) e nenhum linter. **Decisão:** Prettier e ESLint.
  - **Ajuste de 14/12/2026 (decisão do Pedro, opção 1):** o `typescript-eslint` não aceita o TypeScript 7 (sem a API JS clássica). O linter é o **oxlint**, com as regras de hooks do React (`rules-of-hooks` como erro, `exhaustive-deps` como aviso, avisos reprovam o `testar`).

### 5. Peso da página

- O build de arquivo único embute 962 KB de JS, e o gerador de Word (`docx`, cerca de 290 KB) vai junto mesmo para quem nunca clica em "Baixar". **Decisão:** dois builds.
  - **Web**, em chunks, com `base: './'` para funcionar na Vercel e no subcaminho do GitHub Pages. O `docx` e o `canvas-confetti` ficam em chunks carregados sob demanda.
  - **Arquivo único**, só para `npm run entrega` (mandar por WhatsApp).

## Fora do escopo

- "Última revisão: 03/12/2026" continua escrita à mão de propósito: é a data da revisão do conteúdo, não a do build.
- O limiar do confete (5 acertos) só importaria se o quiz mudasse de tamanho; hoje tem 6 perguntas.
- Conferir os números da Paraíba na RBT (já listado em `docs/REVISAO_CONTEUDO.md`).
- Apagar do histórico do git o material de terceiros.
