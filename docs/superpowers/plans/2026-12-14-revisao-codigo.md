# Correções da revisão de código: plano de implementação

> **Para agentes:** SUB-SKILL OBRIGATÓRIA: use superpowers:subagent-driven-development ou superpowers:executing-plans para executar este plano tarefa por tarefa. Os passos usam caixas de seleção (`- [ ]`) para acompanhar o andamento.

**Objetivo:** corrigir o que a revisão de 09/12/2026 encontrou, em cinco fases que podem ser publicadas uma de cada vez:
1. conteúdo visível;
2. cabeçalhos de segurança;
3. publicação com trava;
4. código unificado;
5. página mais leve.

**Arquitetura:**
- Os números passam a ter uma fonte só (`stats.ts`), e todo percentual é calculado.
- A publicação gera um `vercel.json` com CSP calculada sobre o build e só aceita a `main` limpa.
- No fim, o site na web vira um build em chunks (`base: './'`), e o arquivo único fica só para a entrega por WhatsApp.

**Stack:** Vite 8, React 19, TypeScript 7, Tailwind v4, Motion 14, Vitest 5 com jsdom, Node 24, git e Vercel (servindo a branch `gh-pages`).

**Spec:** `docs/superpowers/specs/2026-12-14-revisao-codigo-design.md`. Leia antes de começar: ele traz os números da RBT 2025 e as decisões do Pedro.

## Restrições globais

- **Branches:**
  - as Fases 1 a 3 rodam na branch `revisao-codigo`, criada a partir de `conteudo-mais-vida-02`;
  - a Tarefa 16 leva tudo para a `main`;
  - as Fases 4 e 5 começam cada uma numa branch nova a partir da `main` (`unificar-codigo`, `pagina-leve`) e terminam como a Tarefa 16: fast-forward na `main`, push e publicação.
- **Ações externas:** `git push`, `npm run publicar` e qualquer coisa que mude o site no ar só acontecem depois de um "sim" do Pedro no chat, pedido na hora.
- **Commits:**
  - cada tarefa commita só os arquivos dela, com `git add <caminhos>` (nunca `git add -A` nem `git commit -a`);
  - mensagem em português, terminando com `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- **Testes:**
  - arquivos `*.spec.ts(x)` ao lado do código;
  - a partir da Tarefa 8, também `scripts/*.spec.mjs`;
  - toda tarefa termina com `npx tsc --noEmit` limpo e `npx vitest run` verde.
- **Números (R16):**
  - todo número do site vem de `STATS` (`src/content/mv/stats.ts`; `src/content/stats.ts` depois da Tarefa 20);
  - percentuais e variações são calculados, nunca digitados;
  - fonte dos números de 2025 e da série do rim: `'RBT/ABTO 2025'`.
- **Privacidade:**
  - o termo e a mensagem não gravam nem enviam nada;
  - a única chave de `localStorage` que sobra é `mv:fonte`.
- **Relatos publicados** (Tarefa 4): pessoa real, fonte pública identificável, trecho literal com menos de 15 palavras, nome, veículo, data e link. Nada de fotos copiadas.
- **Acessibilidade:**
  - WCAG 2.1 AA;
  - alvos de toque de pelo menos 44px;
  - nada preso em opacidade 0 com `prefers-reduced-motion`;
  - borda de campo de texto com contraste de pelo menos 3:1 (`border-black/55`).
- **Frases proibidas** (`content.spec.ts`): "documento oficial", "segurança absoluta", "100%", "protocolo cfm" e "zero risco".

## Foco da revisão

1. **VLibras com a CSP aplicada:** abrir o widget e traduzir um parágrafo sem erro de CSP no console. O teste fica na Tarefa 9 (navegador) e se repete nas Tarefas 11 e 25.
2. **Site no subcaminho do GitHub Pages (`/mais-vida-ufpb/`) depois do build em chunks:** nenhuma URL absoluta (`/assets/...`) no `index.html`. O teste fica na Tarefa 23 (`check-build.mjs web`) e a conferência no ar na Tarefa 25.
3. **"Baixar .docx" depois da divisão em chunks e da CSP:** o chunk do `docx` só carrega no clique, e o download funciona. O teste fica na Tarefa 25 (navegador).
4. **Quem já votou na avaliação antiga:** a chave `mv:avaliacao` some do navegador na próxima visita. O teste fica na Tarefa 3 (`storage.spec.ts`) e no navegador na Tarefa 6.
5. **Entrega em arquivo único aberta sem internet (`file://`):** a página abre e funciona, e o VLibras falha em silêncio. O teste fica na Tarefa 25.

---

## Fase 1 — Conteúdo visível

### Tarefa 1: Números da RBT 2025 no `stats.ts`, com variação e percentuais calculados

**Arquivos:**
- Modificar: `src/content/mv/types.ts`, `src/content/mv/stats.ts`, `src/lib/formatar.ts`, `src/content/site.ts`, `docs/REVISAO_CONTEUDO.md`
- Testes: `src/lib/formatar.spec.ts`, `src/content/content.spec.ts`

**Interfaces:**
- Produz:
  - `Stat.suffix?: string`;
  - os `StatId` novos: `kidneyTransplants2025`, `kidneyTransplantsDeceased2025`, `kidneyTransplantsLiving2025`, `familyInterviews2025`, `familyRefusals2025`, `pbEffectiveDonorsPmp2025`, `pbFamilyRefusalRate2025`, `pbKidneyTransplants2025` e `pbKidneyWaitingList2025`;
  - `razao(parte: StatId, todo: StatId): number` em `stats.ts`;
  - `formatarVariacao(razao: number, casas = 1): string` em `formatar.ts`.

- [ ] **Passo 1: Escrever os testes que falham**

```ts
// formatar.spec.ts
expect(formatarVariacao(6697 / 6325 - 1)).toBe('+5,9%')
expect(formatarVariacao(-0.02)).toBe('-2,0%')
expect(formatarVariacao(0)).toBe('0,0%')

// content.spec.ts
it('variação do rim calculada pela série da RBT 2025', () => {
  expect(site.hero.painelDados.variacao).toBe('+5,9% vs 2024')
})
it('rim 2025 = doador falecido + doador vivo', () => {
  expect(STATS.kidneyTransplantsDeceased2025.value + STATS.kidneyTransplantsLiving2025.value).toBe(STATS.kidneyTransplants2025.value)
})
it('recusa de 2025 calculada', () => {
  expect(Math.round(razao('familyRefusals2025', 'familyInterviews2025') * 100)).toBe(45)
  expect(STATS.familyRefusals2025.label).toBe('recusas familiares em 2025 (45% das entrevistas)')
})
it('a Paraíba cita o Brasil pelo mesmo número de STATS', () => {
  expect(STATS.pbEffectiveDonorsPmp2025.label).toBe('doadores por milhão de habitantes (Brasil: 20,3)')
})
it('site.ts não tem percentual escrito à mão', () => {
  expect(readFileSync('src/content/site.ts', 'utf8')).not.toMatch(/\d\s?%/)
})
```

- [ ] **Passo 2:** `npx vitest run src/lib/formatar.spec.ts src/content/content.spec.ts`. Esperado: FALHA (`formatarVariacao`, `razao` e os ids novos não existem).

- [ ] **Passo 3: Implementar**
  - `formatarVariacao`: `Intl.NumberFormat('pt-BR', { style: 'percent', signDisplay: 'exceptZero', minimumFractionDigits: casas, maximumFractionDigits: casas })`, com cache por `casas` como `formatarNumero`.
  - `types.ts`: o `StatId` ganha os 9 ids novos e o `Stat` ganha `suffix?: string`.
  - `stats.ts`, valores a mudar:
    - `kidneyTransplants2024` vira **6325**, fonte `'RBT/ABTO 2025'`;
    - `effectiveDonorsPmp2025` vira **20.3**, fonte `'RBT/ABTO 2025'`.
  - `stats.ts`, entradas novas (todas com `year: 2025`):

    | id | valor | rótulo | fonte |
    |---|---|---|---|
    | `kidneyTransplants2025` | 6697 | `'transplantes de rim em 2025, recorde no Brasil'` | `'RBT/ABTO 2025'` |
    | `kidneyTransplantsDeceased2025` | 5844 | `'com doador falecido'` | `'RBT/ABTO 2025'` |
    | `kidneyTransplantsLiving2025` | 853 | `'com doador vivo'` | `'RBT/ABTO 2025'` |
    | `familyInterviews2025` | 9261 | `'entrevistas familiares em 2025'` | `'RBT/ABTO 2025'` |
    | `familyRefusals2025` | 4200 | rótulo calculado (abaixo) | `'RBT/ABTO 2025'` |
    | `pbEffectiveDonorsPmp2025` | 11, `decimals: 1` | rótulo calculado (abaixo) | `'RBT/ABTO 2025'` |
    | `pbFamilyRefusalRate2025` | 49, `suffix: '%'` | `'de recusa familiar nas entrevistas'` | `'RBT/ABTO 2025'` |
    | `pbKidneyTransplants2025` | 8 | `'transplantes de rim feitos no estado em 2025'` | `'RBT/ABTO 2025'` |
    | `pbKidneyWaitingList2025` | 132 | `'pessoas na fila do rim no estado'` | `'RBT/ABTO, dez/2025'` |

    - rótulo de `familyRefusals2025`: `` (v) => `recusas familiares em 2025 (${formatPercent(v.familyRefusals2025 / v.familyInterviews2025, 0)} das entrevistas)` ``;
    - rótulo de `pbEffectiveDonorsPmp2025`: `` (v) => `doadores por milhão de habitantes (Brasil: ${formatNumber(v.effectiveDonorsPmp2025, 1)})` ``.
  - `razao(parte, todo)`: `STATS[parte].value / STATS[todo].value`.
  - `site.ts`: `painelDados.variacao` vira `` `${formatarVariacao(razao('kidneyTransplants2025', 'kidneyTransplants2024') - 1)} vs ${STATS.kidneyTransplants2024.year}` ``.
  - `REVISAO_CONTEUDO.md`: nos dois itens "**Atenção:**" (o de +5,9% e o de 20,3), acrescentar: "Resolvido em 14/12/2026: a RBT 2025 traz 6.325 transplantes de rim em 2024 (+5,9%) e 20,3 doadores pmp; `stats.ts` usa esses valores."

- [ ] **Passo 4:** `npx vitest run && npx tsc --noEmit`. Esperado: PASSA.
- [ ] **Passo 5:** commit "fix(numeros): série do rim e pmp da RBT 2025 em stats.ts, variação calculada".

### Tarefa 2: Componentes leem `STATS`; sai o tipo `Numero`

**Arquivos:**
- Modificar:
  - `src/components/hero/DataPanel.tsx`, `src/components/hero/FlowerPanel.tsx`;
  - `src/components/sections/inicio/CenarioNumeros.tsx`, `src/components/sections/rim/OrigemRins.tsx`;
  - `src/components/ui/ContadorValor.tsx`;
  - `src/content/heroPaineis.ts`, `src/content/rim.ts`, `src/content/types.ts`.
- Apagar: `src/components/ui/Contador.tsx`, `src/content/fontes.ts`
- Testes: `src/content/content.spec.ts`, `src/components/sections/inicio/inicio.spec.tsx`

**Interfaces:**
- Consome: os ids e `razao` da Tarefa 1.
- Produz:
  - `LinhaFonte({ fonte, className = '', escuro = false }: { fonte: string; className?: string; escuro?: boolean })`, exportada de `ContadorValor.tsx`, que renderiza "Fonte: {fonte}";
  - `heroPaineis.paraiba = { titulo, intro, itens: StatId[] }`;
  - `rim.doadores = { titulo, itens: StatId[] }`.

- [ ] **Passo 1: Testes que falham**
  - `content.spec.ts`:
    - `heroPaineis.ts` e `rim.ts` não casam com `/valor:\s*\d/`;
    - `heroPaineis.ts` não casa com `/Brasil: \d/`;
    - o teste "todo Numero tem fonte com ano >= 2024" vira "todo Stat tem `year >= 2024` e `source` não vazio".
  - `inicio.spec.tsx`: o cartão da Paraíba mostra `'doadores por milhão de habitantes (Brasil: 20,3)'` e quatro textos "Fonte: RBT/ABTO…".
- [ ] **Passo 2:** `npx vitest run src/content src/components/sections/inicio`. Esperado: FALHA nos padrões de `heroPaineis.ts`/`rim.ts`.
- [ ] **Passo 3: Implementar**
  - `heroPaineis.paraiba.itens = ['pbEffectiveDonorsPmp2025', 'pbFamilyRefusalRate2025', 'pbKidneyTransplants2025', 'pbKidneyWaitingList2025']`; sai `heroPaineis.hero`.
  - `rim.doadores.itens = ['kidneyTransplantsDeceased2025', 'kidneyTransplantsLiving2025']`.
  - `DataPanel` usa `STATS.kidneyTransplants2025.value`.
  - `FlowerPanel` usa `Math.round(razao('familyRefusals2025', 'familyInterviews2025') * 100)` com sufixo `%`.
  - `CenarioNumeros` e `OrigemRins` usam `<ContadorValor valor casas sufixo={s.suffix} />` e `<LinhaFonte fonte={s.source} />`.
  - Saem `Numero` e `Fonte` de `types.ts`, e `Contador.tsx` e `fontes.ts` são apagados.
- [ ] **Passo 4:** `npx vitest run && npx tsc --noEmit`. Esperado: PASSA.
- [ ] **Passo 5:** commit "refactor(numeros): hero, Paraíba e rim leem STATS; remove Numero e Contador".

### Tarefa 3: Sobre sem contato provisório, sem avaliação e sem depoimentos fictícios

**Arquivos:**
- Apagar: `src/components/sections/sobre/Avaliacao.tsx`, `src/components/sections/sobre/Avaliacao.spec.tsx`
- Modificar:
  - `src/components/sections/sobre/BlocoSobre.tsx`;
  - `src/content/sobreElio.ts` (fica só `creditosFotos`);
  - `src/lib/storage.ts`, `src/main.tsx`.
- Testes: `src/components/sections/sobre/sobre.spec.tsx`, `src/lib/storage.spec.ts`

**Interfaces:** produz `apagarLocal(chave: string): void` em `storage.ts`, que nunca lança erro.

- [ ] **Passo 1: Testes que falham**
  - `sobre.spec.tsx`: o teste "avaliação por estrelas, depoimentos piloto, contato e créditos" vira "sem avaliação, depoimentos fictícios nem contato provisório":
    - `queryByRole('radiogroup')` é `null`;
    - `queryByText(/A confirmar/)` é `null`;
    - `queryByText(/Participante,/)` é `null`;
    - os créditos das fotos continuam na tela.
  - `storage.spec.ts`:
    - `apagarLocal('mv:avaliacao')` remove a chave;
    - não lança com `localStorage` lançando erro (use o mesmo `defineProperty` do teste existente).
- [ ] **Passo 2:** `npx vitest run src/components/sections/sobre src/lib/storage.spec.ts`. Esperado: FALHA.
- [ ] **Passo 3: Implementar**
  - O `BlocoSobre` perde a grade de avaliação e depoimentos e o bloco de contato.
  - `sobreElio` perde `contato`, `avaliacao`, `depoimentosRotulo`, `depoimentosAviso` e `depoimentos`.
  - `main.tsx` chama `apagarLocal('mv:avaliacao')` antes do `createRoot`.
- [ ] **Passo 4:** `npx vitest run && npx tsc --noEmit`. Esperado: PASSA.
- [ ] **Passo 5:** commit "fix(sobre): remove contato provisório, avaliação local e depoimentos fictícios".

### Tarefa 4: Relatos reais publicados no bloco Relatos

**Arquivos:**
- Criar: `src/content/relatosPublicados.ts`, `src/components/sections/relatos/RelatosPublicados.tsx`
- Modificar: `src/components/sections/relatos/BlocoRelatos.tsx` (`RelatosPublicados` vem primeiro), `src/content/mv/navigation.ts` (descrição de `/relatos`)
- Testes: `src/content/content.spec.ts`, `src/components/sections/relatos/relatos.spec.tsx`

**Interfaces:**
- Produz:
  - `type RelatoPublicado = { id: string; trecho: string; autor: string; contexto: string; veiculo: string; data: string; url: string }`, com `data` no formato `'MM/AAAA'`;
  - `RELATOS_PUBLICADOS: RelatoPublicado[]`;
  - `RELATOS_PUBLICADOS_SECAO = { eyebrow: 'Relatos publicados', titulo: 'Quem viveu conta', intro: 'Trechos de entrevistas publicadas na imprensa e em canais oficiais. Toque no link para ler a história completa na fonte.' }`.

- [ ] **Passo 1: Escolher 3 relatos**
  - Fontes aceitas: gov.br, Agência Brasil, ABTO, SBN, hospitais e imprensa.
  - Escolha: pelo menos um relato de transplante de rim e um de família doadora; de preferência da Paraíba ou do Nordeste.
  - Para cada relato, anotar:
    - o trecho literal, com menos de 15 palavras;
    - `autor` como a fonte publicou;
    - `contexto` (ex.: "transplantada de rim");
    - `veiculo`, `data` e `url`.
- [ ] **Passo 2: Testes que falham**
  - `content.spec.ts`:
    - `RELATOS_PUBLICADOS` tem 3 itens com ids únicos;
    - todo `trecho.trim().split(/\s+/).length < 15`;
    - todo `url` começa com `https://`.
  - `relatos.spec.tsx`:
    - cada `trecho` aparece dentro de um `<blockquote>`;
    - cada item tem um link com `target="_blank"`, `rel="noopener noreferrer"`, o `veiculo` no nome e o texto "(abre em nova aba)".
- [ ] **Passo 3:** `npx vitest run src/content src/components/sections/relatos`. Esperado: FALHA.
- [ ] **Passo 4: Implementar**
  - `RelatosPublicados`: uma `Subsecao` com `RELATOS_PUBLICADOS_SECAO` e uma lista de `<figure>` contendo `<blockquote>“{trecho}”</blockquote>` e `<figcaption>{autor}, {contexto} · <a>{veiculo}, {data}</a></figcaption>`, no estilo dos cartões do `GradeRelatos`.
  - Descrição de `/relatos`: "Leia relatos reais publicados na imprensa e em canais oficiais, histórias ilustrativas de quem saiu da fila de espera e cartas de gratidão às famílias doadoras."
- [ ] **Passo 5:** `npx vitest run && npx tsc --noEmit`. Esperado: PASSA.
- [ ] **Passo 6:** abrir cada `url` (agente web-fetch) e confirmar que o `trecho` aparece literalmente na página. Esperado: 3 de 3. Se algum não aparecer, trocar o relato.
- [ ] **Passo 7:** commit "feat(relatos): relatos reais publicados, com fonte e link".

### Tarefa 5: Borda dos campos com contraste de 3:1

**Arquivos:**
- Modificar: `src/components/sections/doacao/MensagemFamilia.tsx` (linha 65), `src/components/sections/duvidas/BuscaFaq.tsx` (linha 73): `border-black/20` → `border-black/55`.
- Teste: `src/App.spec.tsx`

- [ ] **Passo 1:** teste que falha no `App.spec.tsx`: todo `input[type=text], input[type=search]` do site tem `border-black/55` no `className`.
- [ ] **Passo 2:** `npx vitest run src/App.spec.tsx`. Esperado: FALHA (2 campos).
- [ ] **Passo 3:** trocar as duas classes.
- [ ] **Passo 4:** `npx vitest run`. Esperado: PASSA.
- [ ] **Passo 5:** commit "fix(a11y): borda dos campos com contraste 3:1".

### Tarefa 6: Conferir no navegador e publicar a Fase 1

- [ ] **Passo 1:** `npm run check`. Esperado: termina com `OK: dist/index.html`.
- [ ] **Passo 2:** `preview_start` com `mais-vida-dev` e conferir:
  - o hero mostra 6.697 e "+5,9% vs 2024";
  - o cartão da Paraíba mostra "Brasil: 20,3";
  - o Sobre não tem estrelas, contato nem depoimentos;
  - o Relatos abre com os 3 relatos e os links funcionam;
  - nenhum erro no console;
  - todos os campos de texto medem pelo menos 3:1 (mesmo script de contraste da revisão).
- [ ] **Passo 3:** no navegador, `localStorage.setItem('mv:avaliacao', '3')`, recarregar e confirmar que a chave sumiu.
- [ ] **Passo 4:** pedir o "sim" do Pedro, rodar `npm run publicar` e conferir que `curl -s https://maisvida-ufpb.vercel.app/ | grep -c "Quem viveu conta"` dá 1.

## Fase 2 — Segurança

### Tarefa 7: VLibras carregado pelo bundle

**Arquivos:**
- Criar: `src/a11y/vlibras.ts`, `src/a11y/vlibras.spec.ts`
- Modificar: `index.html` (sai o `<script src=vlibras…>`; os `<div vw>` ficam), `src/main.tsx`
- Teste: `src/indexHtml.spec.ts`

**Interfaces:**
- Produz `carregarVLibras(doc: Document = document): void`, que:
  - acrescenta `<script async src="https://vlibras.gov.br/app/vlibras-plugin.js">` uma vez só;
  - no `load`, se houver `window.VLibras`, faz `new window.VLibras.Widget('https://vlibras.gov.br/app')` dentro de `try/catch`.
- Declara `Window.VLibras?: { Widget: new (url: string) => unknown }`.

- [ ] **Passo 1: Testes que falham**
  - `vlibras.spec.ts` (limpe os `<script>` e o `window.VLibras` entre os testes):
    - chamar duas vezes deixa 1 script com o `src` acima;
    - com `window.VLibras = { Widget: vi.fn() }`, disparar `load` no script chama `Widget` com `'https://vlibras.gov.br/app'`;
    - sem `window.VLibras`, o `load` não lança erro.
  - `indexHtml.spec.ts`:
    - o HTML não casa com `/\son[a-z]+\s*=/i`;
    - não há `script[src^="http"]`;
    - o `div[vw]` continua lá.
- [ ] **Passo 2:** `npx vitest run src/a11y/vlibras.spec.ts src/indexHtml.spec.ts`. Esperado: FALHA.
- [ ] **Passo 3:** implementar `vlibras.ts`, tirar o script do `index.html` e chamar `carregarVLibras()` no fim do `main.tsx`.
- [ ] **Passo 4:** `npx vitest run && npx tsc --noEmit`. Esperado: PASSA.
- [ ] **Passo 5:** commit "refactor(vlibras): carrega pelo bundle, sem handler inline no index.html".

### Tarefa 8: Cabeçalhos de segurança calculados a partir do build

**Arquivos:**
- Criar: `scripts/seguranca.mjs`, `scripts/seguranca.spec.mjs`
- Modificar: `vite.config.ts` (`test.include: ['src/**/*.spec.{ts,tsx}', 'scripts/**/*.spec.mjs']`)

**Interfaces:**
- Produz:
  - `HOST_VLIBRAS = 'https://vlibras.gov.br'`;
  - `hashesDeScriptsInline(html: string): string[]`: `'sha256-<base64>'` do texto exato entre `>` e `</script>` de cada `<script>` sem `src`;
  - `politicaCsp(html: string): string`;
  - `cabecalhosSeguranca(html: string, { relatorio = false } = {}): { key: string; value: string }[]`;
  - `vercelJson(html: string, opcoes?: { relatorio?: boolean }): string`: `JSON.stringify({ headers: [{ source: '/(.*)', headers: cabecalhosSeguranca(html, opcoes) }] }, null, 2) + '\n'`.
- Diretivas da CSP, nesta ordem, separadas por `; `:
  - `default-src 'self'`
  - `script-src 'self' <hashes> https://vlibras.gov.br`
  - `style-src 'self' 'unsafe-inline' https://vlibras.gov.br`
  - `img-src 'self' data: blob: https://vlibras.gov.br`
  - `font-src 'self' data: https://vlibras.gov.br`
  - `connect-src 'self' https://vlibras.gov.br https://*.vlibras.gov.br`
  - `media-src 'self' blob: https://vlibras.gov.br`
  - `worker-src 'self' blob:`
  - `frame-ancestors 'none'`
  - `base-uri 'none'`
  - `form-action 'none'`
  - `object-src 'none'`
- Os outros cabeçalhos:
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()`
  - `X-Frame-Options: DENY`

- [ ] **Passo 1: Testes que falham** (`seguranca.spec.mjs`)

```js
const html = '<script>alert(1)</script><script type="module" src="./a.js"></script>'
expect(hashesDeScriptsInline(html)).toEqual(["'sha256-bhHHL3z2vDgxUt0W3dWQOrprscmda2Y5pLsLg4GF+pI='"])
expect(politicaCsp(html)).toContain("script-src 'self' 'sha256-bhHHL3z2vDgxUt0W3dWQOrprscmda2Y5pLsLg4GF+pI=' https://vlibras.gov.br")
expect(politicaCsp(html)).not.toMatch(/script-src[^;]*'unsafe-inline'/)
expect(politicaCsp(html)).toContain("frame-ancestors 'none'")
expect(cabecalhosSeguranca(html)[0].key).toBe('Content-Security-Policy')
expect(cabecalhosSeguranca(html, { relatorio: true })[0].key).toBe('Content-Security-Policy-Report-Only')
expect(cabecalhosSeguranca(html).map((c) => c.key)).toEqual(expect.arrayContaining(['X-Content-Type-Options', 'Referrer-Policy', 'Permissions-Policy', 'X-Frame-Options']))
expect(JSON.parse(vercelJson(html)).headers[0].source).toBe('/(.*)')
```

- [ ] **Passo 2:** `npx vitest run scripts`. Esperado: FALHA (o módulo não existe).
- [ ] **Passo 3:** implementar com `node:crypto` (`createHash('sha256').update(texto, 'utf8').digest('base64')`).
- [ ] **Passo 4:** `npx vitest run`. Esperado: PASSA. Depois `npx vite build` e `node -e "import('./scripts/seguranca.mjs').then(m => console.log(m.hashesDeScriptsInline(require('fs').readFileSync('dist/index.html','utf8')).length))"`. Esperado: `1`.
- [ ] **Passo 5:** commit "feat(seguranca): CSP e cabeçalhos calculados sobre o build".

### Tarefa 9: Servidor local com os cabeçalhos e ajuste da CSP com o VLibras ativo

**Arquivos:**
- Criar: `scripts/servir.mjs`
- Ajustar: `scripts/seguranca.mjs`, `scripts/seguranca.spec.mjs`
- Local, fora do git: em `.claude/launch.json`, entrada `mais-vida-cabecalhos`: `node scripts/servir.mjs --relatorio`, porta 4174.

**Interfaces:**
- Produz o `servir.mjs`, que:
  - serve uma pasta (`--pasta=dist`, padrão) com `node:http` na porta `--porta=4174`;
  - aplica `cabecalhosSeguranca(<index.html da pasta>, { relatorio })` em toda resposta (`--relatorio` liga o modo de relatório);
  - recusa caminhos fora da pasta (`resolve` + `startsWith`);
  - define `Content-Type` para `.html`, `.js`, `.css`, `.woff2`, `.webp`, `.svg`, `.png` e `.json`.

- [ ] **Passo 1:** implementar o `servir.mjs`, rodar `npx vite build` e subir com `--relatorio` via `preview_start`.
- [ ] **Passo 2:** no navegador:
  - abrir o VLibras (botão de acessibilidade), esperar o avatar e clicar num parágrafo;
  - ler o console filtrando `Content-Security-Policy`.
- [ ] **Passo 3:** para cada violação, acrescentar a origem mínima na diretiva certa do `seguranca.mjs` e atualizar o teste. Repetir o Passo 2 até 0 violações.
- [ ] **Passo 4:** subir sem `--relatorio` e repetir o fluxo do VLibras. Depois testar:
  - "Baixar .docx";
  - "Ouvir resumo";
  - quiz com 5 acertos (confete);
  - A+ mantido depois de recarregar.

  Esperado: tudo funciona, 0 erros de CSP.
- [ ] **Passo 5:** `npx vitest run`. Esperado: PASSA. Commit de `scripts/servir.mjs`, `scripts/seguranca.mjs` e `scripts/seguranca.spec.mjs`: "feat(seguranca): servidor local com cabeçalhos; CSP ajustada ao VLibras".

### Tarefa 10: Aviso de privacidade fiel ao que o site faz

**Arquivos:**
- Modificar: `src/content/mv/site.ts`, `src/content/site.ts` (`rodape.avisos` usa `privacySite`)
- Testes: `src/components/sections/doacao/como-ser-doador.spec.tsx` (linha 97), `src/App.spec.tsx`

**Interfaces:** `DISCLAIMERS.privacy` e `DISCLAIMERS.privacySite`, com o texto exato:
- `privacy`: `'O que você digita aqui fica só neste aparelho: nada é enviado.'`
- `privacySite`: `'O que você digita nos formulários não sai deste aparelho. O site guarda só o tamanho de letra escolhido, e o tradutor VLibras é carregado do gov.br.'`

- [ ] **Passo 1: Testes que falham**
  - `como-ser-doador.spec.tsx` espera o novo `privacy`;
  - `App.spec.tsx` espera `privacySite` dentro do `<footer>` e nenhum texto contendo "nem armazenado".
- [ ] **Passo 2:** `npx vitest run src/App.spec.tsx src/components/sections/doacao`. Esperado: FALHA.
- [ ] **Passo 3:** trocar os textos.
- [ ] **Passo 4:** `npx vitest run`. Esperado: PASSA.
- [ ] **Passo 5:** commit "fix(privacidade): aviso dos formulários e do site separados e fiéis".

### Tarefa 11: Publicar com `vercel.json`

**Arquivos:** modificar `scripts/publicar.mjs`.

**Interfaces:** consome `vercelJson` da Tarefa 8.

- [ ] **Passo 1:** no `publicar.mjs`:
  - gerar o blob de `vercelJson(readFileSync('dist/index.html', 'utf8'))` com `git hash-object -w --stdin`;
  - acrescentar `100644 blob <hash>\tvercel.json` à entrada do `git mktree`.
- [ ] **Passo 2:** commit "feat(publicar): grava vercel.json com os cabeçalhos na gh-pages".
- [ ] **Passo 3:** pedir o "sim" do Pedro, rodar `npm run publicar` e depois `curl -sI https://maisvida-ufpb.vercel.app/ | grep -icE "content-security-policy|x-frame-options|x-content-type-options|referrer-policy|permissions-policy"`.
  - Esperado: `5`.
  - Se der `0`, a Vercel não está lendo o `vercel.json`: o Pedro confere no painel da Vercel o preset (Other) e o diretório raiz do projeto.
- [ ] **Passo 4:** no site no ar, repetir o fluxo do VLibras. Esperado: 0 erros de CSP no console.

## Fase 3 — Publicação com trava

### Tarefa 12: O `check` roda tipos e testes

**Arquivos:** modificar `package.json`:
- `"testar": "tsc --noEmit && vitest run"`
- `"check": "npm run testar && vite build && node scripts/check-build.mjs"`

- [ ] **Passo 1:** editar o `package.json` e rodar `npm run check`. Esperado: o resumo do Vitest aparece antes do build e termina em `OK: dist/index.html`.
- [ ] **Passo 2:** commit "chore(check): roda tsc e testes antes do build".

### Tarefa 13: Guarda de publicação

**Arquivos:**
- Criar: `scripts/guarda-publicacao.mjs`, `scripts/guarda-publicacao.spec.mjs`
- Modificar:
  - `scripts/publicar.mjs` (chama a guarda antes de montar a árvore);
  - `package.json`: `"publicar": "node scripts/guarda-publicacao.mjs && npm run check && node scripts/publicar.mjs"`.

**Interfaces:**
- Produz `errosDePublicacao({ branch, status, head, origemMain }: { branch: string; status: string; head: string; origemMain: string | null }): string[]`.
- Rodado direto (`import.meta.url === pathToFileURL(process.argv[1]).href`), o script:
  - faz `git fetch --quiet origin`;
  - lê `git rev-parse --abbrev-ref HEAD`, `git status --porcelain`, `git rev-parse HEAD` e `git rev-parse --verify --quiet refs/remotes/origin/main` (nulo se falhar);
  - imprime cada erro com `ERRO:` e sai com código 1.

- [ ] **Passo 1: Testes que falham**

```js
const ok = { branch: 'main', status: '', head: 'abc', origemMain: 'abc' }
expect(errosDePublicacao(ok)).toEqual([])
expect(errosDePublicacao({ ...ok, branch: 'revisao-codigo' })).toEqual(['Publique a partir da main (branch atual: revisao-codigo).'])
expect(errosDePublicacao({ ...ok, status: ' M src/App.tsx\n' })).toEqual(['Há mudanças não commitadas:\n M src/App.tsx'])
expect(errosDePublicacao({ ...ok, origemMain: 'def' })).toEqual(['A main local é diferente de origin/main: faça push ou pull antes de publicar.'])
expect(errosDePublicacao({ ...ok, origemMain: null })).toEqual(['origin/main não existe: faça push da main antes de publicar.'])
```

- [ ] **Passo 2:** `npx vitest run scripts/guarda-publicacao.spec.mjs`. Esperado: FALHA.
- [ ] **Passo 3:** implementar e ligar no `publicar.mjs` e no `package.json`.
- [ ] **Passo 4:** `npx vitest run`. Esperado: PASSA. Depois, nesta branch, `node scripts/guarda-publicacao.mjs`. Esperado: `ERRO: Publique a partir da main (branch atual: revisao-codigo).` e código 1.
- [ ] **Passo 5:** commit "feat(publicar): só publica da main limpa e igual a origin/main".

### Tarefa 14: Repositório sem material de terceiros e com README

**Arquivos:**
- Modificar: `.gitignore`. Entradas novas: `docs/index.html`, `docs/links.txt`, `docs/*.pdf` e `img/`.
- Criar: `README.md`.
- Tirar do índice (os arquivos ficam no disco): `git rm --cached docs/index.html docs/links.txt docs/2026_2_GUIA_DE_BOLSO_UFPB_NEFROLOGIA-9-10.pdf` e `git rm -r --cached img`. A pasta `img/` repete o que já está em `assets-originais/`.

- [ ] **Passo 1:** editar o `.gitignore` e rodar os `git rm --cached`.
- [ ] **Passo 2:** escrever o `README.md` (até ~80 linhas) com as seções:
  - **O que é:** um parágrafo.
  - **Rodar:** `npm install`, `npm run dev`, `npm run testar`, `npm run check`.
  - **Números e fontes:** `stats.ts` é a fonte única, a regra R16, a RBT 2025 e `docs/REVISAO_CONTEUDO.md`.
  - **Publicar:** só da `main`, a guarda, o `vercel.json` com cabeçalhos e o GitHub Pages sem cabeçalhos.
  - **Entrega em arquivo único.**
  - **Logos:** `scripts/otimizar-logos.mjs`.
  - **Estrutura de pastas.**
- [ ] **Passo 3:** `git ls-files docs img | grep -E "index.html|links.txt|\.pdf$|^img/"`. Esperado: nada. `ls docs/index.html` continua mostrando o arquivo.
- [ ] **Passo 4:** commit "chore: tira material de terceiros do repositório e adiciona README".

### Tarefa 15: CI no GitHub Actions

**Arquivos:** criar `.github/workflows/check.yml`:
- gatilhos: `push` e `pull_request`;
- ambiente `ubuntu-latest`;
- passos `actions/checkout@v4` e `actions/setup-node@v4` (`node-version: 24`, `cache: npm`), `npm ci` e `npm run check`.

- [ ] **Passo 1:** criar o workflow.
- [ ] **Passo 2:** commit "ci: roda npm run check em push e pull request". A conferência acontece na Tarefa 16.

### Tarefa 16: Levar para a `main` e publicar

- [ ] **Passo 1:** `git merge-base --is-ancestor main revisao-codigo && git branch -f main revisao-codigo && git checkout main`. Esperado: `Switched to branch 'main'` e nenhum arquivo alterado.
  - **Não use** `git checkout main && git merge`. A `main` antiga ainda versiona `docs/index.html`, o PDF e `img/`. Trocar para ela e voltar apagaria as cópias locais que a Tarefa 14 deixou fora do git.
  - Mover a referência só funciona porque a `main` não tem commits próprios, e o `merge-base --is-ancestor` garante isso.
- [ ] **Passo 2:** pedir o "sim" do Pedro e rodar `git push origin main revisao-codigo`. Depois `gh run list --branch main --limit 1`. Esperado: `completed success`. Se falhar, ler o log com `gh run view --log-failed` e corrigir antes de seguir.
- [ ] **Passo 3:** pedir o "sim" do Pedro, rodar `npm run publicar` (a guarda passa) e repetir o `curl` da Tarefa 11. Esperado: `5`.

## Fase 4 — Código unificado (branch `unificar-codigo`)

### Tarefa 17: Um formatador de números

**Arquivos:**
- Modificar: `src/lib/formatar.ts`, `src/lib/formatar.spec.ts`.
- Apagar: `src/lib/mv/format.ts`, `src/lib/mv/format.spec.ts`.
- Trocar os imports em:
  - `src/components/sections/inicio/FunilDoacao.tsx`;
  - `src/components/ui/ContadorValor.tsx`;
  - `src/content/mv/home.ts`;
  - `src/content/mv/stats.ts`.

**Interfaces:**
- Produz `formatarPercentual(razao: number, casas = 1): string`, que devolve `` `${formatarNumero(razao * 100, casas)}%` ``.
- `formatNumber` vira `formatarNumero` e `formatPercent` vira `formatarPercentual`.

- [ ] **Passo 1:** levar os casos de `format.spec.ts` para `formatar.spec.ts`:
  - `formatarNumero(73877) === '73.877'`;
  - `formatarNumero(20.2, 1) === '20,2'`;
  - `formatarPercentual(38925 / 73877) === '52,7%'`.

  O caso de `normalizeText` vai para um `normalize.spec.ts` novo, ao lado de `normalize.ts`.
- [ ] **Passo 2:** `npx vitest run src/lib/formatar.spec.ts`. Esperado: FALHA (`formatarPercentual` não existe).
- [ ] **Passo 3:** implementar, trocar os imports e apagar `src/lib/mv/format.ts` e `src/lib/mv/format.spec.ts`.
- [ ] **Passo 4:** `npm run testar`. Esperado: PASSA.
- [ ] **Passo 5:** commit "refactor: um formatador de números (formatar.ts)".

### Tarefa 18: Duplicados e código morto

**Arquivos:**
- Apagar os exports sem uso:
  - em `src/content/mv/site.ts`: `INSTITUTIONS`, `INSTITUTIONAL_STRIP`, `SITE.title`, `SITE.tagline`, `SITE.url` e `SITE.vlibrasScript`;
  - em `src/content/mv/home.ts`: `CREATORS_STRIP` e `JOURNEY_SECTION`;
  - `ORGANS_SECTION` (`organs.ts`), `QUIZ_SECTION` (`quiz.ts`) e `ABOUT_SECTION` (`team.ts`).
- `EASE_SAIDA` sai de `Reveal.tsx`: `Reveal` e `TracadosEncefalo.tsx` passam a importar `EASE` de `ui/entrada`. O `[0.22, 1, 0.36, 1]` inline do `FlowerPanel.tsx` vira `EASE`.
- Props `fotoPessoa`/`fotoFlor` (`Hero.tsx`, `PanelStrip.tsx`) e `foto` (`PersonPanel.tsx`, `FlowerPanel.tsx`) saem; as imagens são importadas direto.
- Apagar:
  - `src/assets/img/pessoa.webp` e o comentário da linha 1 do `PersonPanel.tsx`;
  - `tirarFundo` e a menção a ele no cabeçalho de `scripts/otimizar-logos.mjs`.
- `src/hooks/useLenis.ts:24`: `scroll-mt-28` → `scroll-mt-16`.
- `ROUTES` vira `CABECALHOS` em `src/content/mv/navigation.ts`:
  - `type Cabecalho = { label: string; title?: string; description: string }`;
  - `CABECALHOS = { transplantes, 'quando-doar', 'como-ser-doador', relatos, duvidas, quiz, sobre } satisfies Record<string, Cabecalho>` (sai a entrada `/`, que ninguém usa);
  - `blocos.ts` lê `CABECALHOS.x` direto, sem `rota()` e sem `throw`;
  - `BlocoDoacao.tsx` e `ComoSerDoador.tsx` usam `CABECALHOS['quando-doar']` e `CABECALHOS['como-ser-doador']`;
  - sai `RouteItem` de `types.ts`.

- [ ] **Passo 1:** fazer as mudanças acima.
- [ ] **Passo 2:** `npm run testar`. Esperado: PASSA.
- [ ] **Passo 3:** rodar a varredura de exports sem uso:

```bash
for f in $(git ls-files 'src/*.ts' 'src/*.tsx' | grep -v spec); do grep -oE "^export (const|function) [A-Za-z_0-9]+" "$f" | awk '{print $3}' | while read n; do [ "$(git grep -wl "$n" -- src | grep -v "^$f$" | grep -v spec | wc -l)" = 0 ] && echo "$f: $n"; done; done
```

  Esperado: nenhum dos nomes apagados aparece. Sobram só constantes usadas dentro do próprio arquivo (como `GRADE`, `NIVEIS_FONTE`, `MATRIZ_CORACAO`).
- [ ] **Passo 4:** commit "refactor: remove código morto, easing duplicado e rotas do site multipágina".

### Tarefa 19: Termo com lista de órgãos

**Arquivos:**
- Modificar: `src/lib/mv/consentTerm.ts`, `src/lib/mv/consentDocx.ts`, `src/components/sections/doacao/PreviaTermo.tsx`
- Testes: `src/lib/mv/consentTerm.spec.ts`

**Interfaces:**
- `ConsentTerm.organsLine: string` vira `ConsentTerm.organs: { label: string; checked: boolean }[]`.
- Produz `organsLine(organs: ConsentTerm['organs']): string`, que só o `.docx` usa: junta `[X] label` ou `[ ] label` com dois espaços.
- O `PreviaTermo` faz `map` em `termo.organs`, sem `split`.

- [ ] **Passo 1: Testes que falham**
  - `buildConsentTerm(input, 'preenchido').organs` marca `checked` conforme `input.organs`;
  - no modo `'branco'`, todos os órgãos ficam com `checked: false`;
  - `organsLine([{ label: 'Rins', checked: true }, { label: 'Fígado', checked: false }]) === '[X] Rins  [ ] Fígado'`.
- [ ] **Passo 2:** `npx vitest run src/lib/mv/consentTerm.spec.ts`. Esperado: FALHA.
- [ ] **Passo 3:** implementar e ajustar o `consentDocx.ts` (`para(organsLine(term.organs))`) e o `PreviaTermo.tsx`.
- [ ] **Passo 4:** `npm run testar`. Esperado: PASSA, inclusive o `termo.spec.tsx` com a prévia igual à de antes.
- [ ] **Passo 5:** commit "refactor(termo): órgãos como lista, sem ida e volta por string".

### Tarefa 20: Uma pasta de conteúdo e uma de lógica

**Mapa de arquivos:**
- `src/lib/mv/*` → `src/lib/` (sem colisões).
- `src/content/mv/*` → `src/content/`, com duas exceções:
  - `content/mv/site.ts` → `content/geral.ts`;
  - `content/mv/types.ts` é mesclado no fim de `content/types.ts` (saem o comentário de cabeçalho e o arquivo `mv/types.ts`).

- [ ] **Passo 1:** antes de mover, trocar todo import de `content/mv/site` (e `'./site'` dentro de `content/mv/`) para apontar para `geral`.
- [ ] **Passo 2:** `git mv` conforme o mapa e mesclar os tipos.
- [ ] **Passo 3:** reescrever os imports:
  - nos componentes, `/content/mv/` → `/content/` e `/lib/mv/` → `/lib/`;
  - nos arquivos movidos para `src/lib/`, `'../../content/mv/` → `'../content/`;
  - nos movidos para `src/content/`, `'../../lib/mv/` → `'../lib/`.
- [ ] **Passo 4:** a regra das frases proibidas no `content.spec.ts` passa a varrer só `src/content/`. Também atualizar os caminhos citados no README.
- [ ] **Passo 5:** `npm run testar` e `git grep -n "/mv/" -- src`. Esperado: PASSA e nenhum resultado.
- [ ] **Passo 6:** commit "refactor: junta content/mv e lib/mv em content e lib".

### Tarefa 21: Prettier e ESLint

**Arquivos:**
- Criar:
  - `.prettierrc.json`: `{ "semi": false, "singleQuote": true, "printWidth": 120, "trailingComma": "all" }`;
  - `.prettierignore`: `dist`, `dist-arquivo`, `entrega`, `docs`, `qrcode`, `package-lock.json`;
  - `eslint.config.js` (flat config) com:
    - `@eslint/js` recommended e `typescript-eslint` recommended;
    - plugin `react-hooks` com só duas regras: `rules-of-hooks: error` e `exhaustive-deps: warn`;
    - `globals.browser` em `src/` e `globals.node` em `scripts/`;
    - ignores iguais aos do Prettier.
- Modificar o `package.json`:
  - devDeps `prettier`, `eslint`, `@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks` e `globals` (versões atuais do npm);
  - `"lint": "eslint ."`;
  - `"formatar": "prettier --write ."`;
  - `"testar": "prettier --check . && eslint . && tsc --noEmit && vitest run"`.

- [ ] **Passo 1:** instalar e criar as configs. Rodar `npx prettier --write .` e commitar só a formatação: "estilo: Prettier em todo o código".
- [ ] **Passo 2:** `npx eslint .`.
  - Corrigir todo erro.
  - Cada aviso de `exhaustive-deps`: corrigir ou justificar com comentário `// eslint-disable-next-line react-hooks/exhaustive-deps -- <motivo>`.
- [ ] **Passo 3:** `npm run testar`. Esperado: PASSA.
- [ ] **Passo 4:** commit "chore: ESLint e Prettier no testar". Depois, fechar a fase como a Tarefa 16, com a branch `unificar-codigo`.

## Fase 5 — Página mais leve (branch `pagina-leve`)

### Tarefa 22: Dois builds, web e arquivo único

**Arquivos:**
- Modificar:
  - `vite.config.ts`;
  - `package.json`;
  - `scripts/check-build.mjs` (a lógica atual vira o modo `arquivo-unico` e passa a ler `dist-arquivo/`);
  - `scripts/entrega.mjs` (origem `dist-arquivo/index.html`);
  - `.gitignore` (`dist-arquivo/`).

**Interfaces:**
- `vite.config.ts` vira `defineConfig(({ mode }) => …)`:
  - `base: './'` sempre;
  - com `mode === 'arquivo-unico'`: `viteSingleFile()` e `build: { outDir: 'dist-arquivo', copyPublicDir: false }`;
  - nos outros modos: sem o plugin e `build: { outDir: 'dist', manifest: true, copyPublicDir: false }`;
  - `test` igual ao de hoje.
- `package.json`:
  - `"build:arquivo": "vite build --mode arquivo-unico"`;
  - `"check": "npm run testar && vite build && node scripts/check-build.mjs web"`;
  - `"entrega": "npm run testar && vite build --mode arquivo-unico && node scripts/check-build.mjs arquivo-unico && node scripts/entrega.mjs"`.
- `check-build.mjs <modo>`: o modo `web` só confere a existência de `dist/index.html` até a Tarefa 23.

- [ ] **Passo 1:** implementar.
- [ ] **Passo 2:** `npm run entrega`. Esperado: `OK: entrega/MaisVida.html`, com tamanho parecido com o de hoje (~1,2 MB).
- [ ] **Passo 3:** `npm run check` e `ls dist/assets`. Esperado: vários `.js`, um `.css` e o `.woff2`; o `dist/index.html` com menos de 20 KB.
- [ ] **Passo 4:** commit "build: build web em chunks e arquivo único só para a entrega".

### Tarefa 23: Verificação do build web

**Arquivos:**
- Criar: `scripts/manifesto.mjs`, `scripts/manifesto.spec.mjs`
- Modificar: `scripts/check-build.mjs` (modo `web`)

**Interfaces:**
- Produz `importsEstaticos(manifesto: Record<string, { file: string; imports?: string[]; dynamicImports?: string[] }>, entrada = 'index.html'): string[]`: as chaves alcançáveis a partir da entrada só por `imports`, incluindo a própria entrada.
- O modo `web` falha se:
  - algum `<script src>` ou `<link href>` do `dist/index.html` não começar com `./`, `data:` ou `#`;
  - `src/lib/consentDocx.ts` não for `isDynamicEntry` no `dist/.vite/manifest.json`;
  - a soma dos tamanhos dos `.js` de `importsEstaticos` passar de `LIMITE_JS_INICIAL`.

- [ ] **Passo 1: Teste que falha**

```js
const m = {
  'index.html': { file: 'assets/index.js', imports: ['_vendor.js'], dynamicImports: ['src/lib/consentDocx.ts'] },
  '_vendor.js': { file: 'assets/vendor.js' },
  'src/lib/consentDocx.ts': { file: 'assets/consentDocx.js', imports: ['_docx.js'] },
  '_docx.js': { file: 'assets/docx.js' },
}
expect(importsEstaticos(m).sort()).toEqual(['_vendor.js', 'index.html'])
```

- [ ] **Passo 2:** `npx vitest run scripts/manifesto.spec.mjs`. Esperado: FALHA.
- [ ] **Passo 3:** implementar `importsEstaticos` e o modo `web`.
  - Fixar `LIMITE_JS_INICIAL` assim: rodar `npm run check` uma vez imprimindo a soma e usar `Math.ceil(soma * 1.1)`, com comentário dizendo a data e o valor medido.
  - Imprimir no `OK:` o total de JS inicial em KB.
- [ ] **Passo 4:** `npx vitest run` e `npm run check`. Esperado: PASSA e `OK:` com o JS inicial em KB.
- [ ] **Passo 5:** commit "build(check): confere URLs relativas, docx sob demanda e limite de JS inicial".

### Tarefa 24: Publicar vários arquivos, com cache longo nos assets

**Arquivos:**
- Modificar: `scripts/publicar.mjs`, `scripts/seguranca.mjs`
- Teste: `scripts/seguranca.spec.mjs`

**Interfaces:**
- O `vercelJson` ganha uma segunda regra: `{ source: '/assets/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] }`.
- O `publicar.mjs` aceita `--simular`: monta a árvore, imprime `git ls-tree -r --name-only <arvore>` e sai sem commit nem push.

- [ ] **Passo 1:** teste que falha: `JSON.parse(vercelJson(html)).headers[1]` é a regra de `/assets/(.*)` com `immutable`.
- [ ] **Passo 2:** `npx vitest run scripts`. Esperado: FALHA.
- [ ] **Passo 3:** implementar a regra e montar a árvore do `publicar.mjs` com um índice temporário, rodando o git dentro de `dist/`:

```js
const env = { ...process.env, GIT_INDEX_FILE: join(tmpdir(), `mv-indice-${process.pid}`) }
const gitDist = (args) => execFileSync('git', ['--git-dir', resolve('.git'), '--work-tree', '.', ...args], { cwd: 'dist', env, encoding: 'utf8' }).trim()
gitDist(['add', '-A', '--', '.', ':!.vite'])
gitDist(['update-index', '--add', '--cacheinfo', `100644,${blobNoJekyll},.nojekyll`])
gitDist(['update-index', '--add', '--cacheinfo', `100644,${blobVercel},vercel.json`])
const arvore = gitDist(['write-tree'])
// depois: rmSync(env.GIT_INDEX_FILE, { force: true })
```

- [ ] **Passo 4:** `npx vitest run`, depois `npm run check && node scripts/publicar.mjs --simular`. Esperado: a lista tem `.nojekyll`, `vercel.json`, `index.html` e `assets/…`, e nada de `.vite/`.
- [ ] **Passo 5:** commit "feat(publicar): publica o build em chunks com cache imutável nos assets".

### Tarefa 25: Conferir e publicar a página leve

- [ ] **Passo 1:** `npm run check` e subir `node scripts/servir.mjs` (CSP aplicada). No navegador:
  - a aba de rede mostra o JS inicial dentro do limite;
  - nenhum chunk do `docx` carrega antes do clique em "Baixar .docx"; depois do clique, ele carrega e o arquivo baixa;
  - o VLibras, o "Ouvir", o confete do quiz e o A+ funcionam;
  - 0 erros no console.
- [ ] **Passo 2:** `npm run entrega` e abrir `entrega/MaisVida.html` como `file://` no navegador. Esperado: a página renderiza, o termo baixa e não há erro além do VLibras sem rede.
- [ ] **Passo 3:** fast-forward de `pagina-leve` na `main`. Pedir o "sim" do Pedro e rodar `git push origin main pagina-leve`. Esperado: CI `completed success`.
- [ ] **Passo 4:** pedir o "sim" do Pedro e rodar `npm run publicar`. Depois:
  - `curl -s https://maisvida-ufpb.vercel.app/ | wc -c`: esperado menos de 20.000;
  - `curl -sI https://maisvida-ufpb.vercel.app/assets/<arquivo de entrada>.js | grep -i cache-control`: esperado `immutable`;
  - abrir https://pedrohenriquecostaribeiro.github.io/mais-vida-ufpb/: esperado a página completa, sem 404 nos assets.
