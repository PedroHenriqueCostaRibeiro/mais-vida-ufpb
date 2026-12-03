# Conteúdo do mais-vida-02 no visual do elio: plano de implementação

> **Para agentes:** SUB-SKILL OBRIGATÓRIA: use superpowers:subagent-driven-development (recomendado) ou superpowers:executing-plans para executar este plano tarefa por tarefa. Os passos usam caixas de seleção (`- [ ]`) para acompanhar o andamento.

**Objetivo:** levar para o elio todo o conteúdo e os recursos interativos do mais-vida-02, refeitos com o visual do elio, na ordem Início → Transplantes → Transplante de rim → Processo de doação → Relatos → Dúvidas → Quiz → Sobre.

**Arquitetura:**
- **Conteúdo:** os arquivos de conteúdo do mais-vida-02 são copiados quase literalmente para `src/content/mv/`. A lógica pura dele vai para `src/lib/mv/`, com os testes.
- **Componentes:** cada recurso do mais-vida-02 é refeito como componente do elio em `src/components/sections/<bloco>/`, usando o comportamento do original como referência e as peças visuais do elio.
- **Blocos:** cada bloco tem um componente `Bloco*.tsx` que junta as subseções. A última tarefa de código monta tudo em `App.tsx` e apaga o que sobrou do elio antigo.

**Stack:** Vite 8, React 19, TypeScript 7, Tailwind v4, Motion 14, Lenis, lucide-react, Vitest e jsdom, mais o build de arquivo único (`vite-plugin-singlefile`). Duas dependências novas: `docx@^9.16.2` e `canvas-confetti@^1.9.4` (com `@types/canvas-confetti@^1.9.0`, em dev).

**Spec:** `docs/superpowers/specs/2026-12-03-conteudo-mais-vida-02-design.md`

**Referência de comportamento:** `C:\Users\pedroribeiro\Documents\mais-vida-02`. Só leitura: nunca alterar nada lá. Quando uma tarefa diz "como `X.tsx` do mv", leia `mais-vida-02/src/sections/**/X.tsx` e o teste dele.

## Restrições globais

- **Arquivo único:** um só `dist/index.html`, de no máximo 6 MB. `npm run check` precisa passar (`scripts/check-build.mjs`).
- **Visual:**
  - Só tokens do elio (`src/index.css`): `coral`, `coral-ink`, `coral-light`, `violet`, `violet-text`, `lavender-1/2`, `panel`, `mint`, `sky`, `ink`, `muted`, `rounded-card`. Nada de verde-azulado, Plus Jakarta Sans, Radix, `clsx` ou `tailwind-merge`.
  - Seções com `Section` (`src/components/ui/Section.tsx`), entrada com `Reveal`, botão principal com `GlassButton`.
- **Acessibilidade:**
  - WCAG 2.1 AA.
  - Alvos de toque de pelo menos 44px.
  - Com `prefers-reduced-motion`, nenhuma animação e nada preso em opacidade 0 (use `usePrefersReducedMotion` de `src/hooks/`).
  - Todo botão "Ouvir" some quando não há `speechSynthesis`.
- **Textos:** vêm de `src/content/mv/*` sem paráfrase. Só mudam as adaptações da Tarefa 1, que entram em `docs/REVISAO_CONTEUDO.md`. Os rótulos curtos de interface ficam no componente ou em `site.ts`.
- **Frases proibidas** (`content.spec.ts`): "documento oficial", "segurança absoluta", "100%", "protocolo cfm" e "zero risco". A regra vale também para `src/content/mv/`.
- **Parceiro:** "Sociedade Paraibana de Nefrologia" em todo o site.
- **Privacidade:** o gerador de mensagem e o termo não enviam nem guardam nada. Não use `localStorage` neles.
- **Testes:** os arquivos são `*.spec.ts(x)`, ao lado do código. O Vitest só procura `src/**/*.spec.{ts,tsx}`.
- **Commits:** cada tarefa commita só os arquivos dela, com `git add <caminhos>`. Nunca use `git add -A` nem `git commit -a`. A mensagem termina com `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Foco da revisão

1. **Fonte maior (A+ do `FontControls`, até 150%) em 375px:** nada vaza na horizontal. Isso inclui a semana da hemodiálise, as tabelas, o funil, o vídeo-roteiro e o menu. O teste fica na Tarefa 14 (verificação no navegador) e cada tarefa usa `min-w-0` e quebra de linha.
2. **Dois "Ouvir" seguidos:** começar a ouvir outro trecho interrompe o primeiro, e o botão dele volta para "Ouvir". O teste fica na Tarefa 2.
3. **Âncoras:** todo `href="#..."` da página aponta para um id que existe, inclusive os links que vieram do mv com rota (`/relatos`, `/transplantes`, `/como-ser-doador`). O teste fica na Tarefa 13 (`App.spec.tsx`).
4. **Termo com acentos e campos vazios:** o .docx sai com o nome acentuado, e com o termo em branco cada campo vira uma linha (`BLANK`). O teste fica na Tarefa 10.
5. **Movimento reduzido na página inteira:** nenhum elemento de `main` fica com `opacity: 0` ou `transform` inline. O teste fica na Tarefa 13.

---

### Tarefa 0: Preparar a branch

- [ ] **Passo 1:** confirmar que o usuário já commitou (ou mandou commitar) as mudanças pendentes da faixa institucional: `FaixaInstitucional*`, `logos.ts`, `site.ts`, `src/assets/logos/`, `scripts/otimizar-logos.mjs` e a remoção do `AnnouncementBar`. Sem isso, as Tarefas 1 e 13 misturariam o trabalho dele com o deste plano. **Não continue sem essa confirmação.**
- [ ] **Passo 2:** `git switch -c conteudo-mais-vida-02`
- [ ] **Passo 3:** `npm test` deve passar antes de qualquer mudança. Anote quantos testes passam.

---

### Tarefa 1: Conteúdo e lógica do mv, adaptações e dependências

**Arquivos:**
- Criar: `src/content/mv/*.ts`, copiados de `mais-vida-02/src/content/`. São todos, menos `content.test.ts`: brainDeath, brazil, consent, familyMessage, faq, home, kidney, method, myths, navigation, organs, protocol, quiz, references, site, stats, stories, storyboard, team e types.
- Criar: `src/lib/mv/{format,normalize,highlight,faqSearch,quiz,consentTerm,consentDocx,download,whatsapp}.ts`, copiados de `mais-vida-02/src/lib/`, e os testes deles renomeados para `*.spec.ts`. Não copie `cn`, `routes`, `singleFile` nem os testes deles.
- Criar: `src/content/blocos.ts`
- Modificar: `src/content/equipe.ts`, `src/content/content.spec.ts`, `docs/REVISAO_CONTEUDO.md`, `package.json`

**Interfaces:**
- **Produz:**
  - Todos os exports de conteúdo do mv, com os nomes originais (`HERO`, `STATS`, `FUNNEL_ITEMS`, `KIDNEY`, `CONSENT`, `QUIZ` etc.), importados de `src/content/mv/<arquivo>`.
  - Da lógica, também com os nomes originais: `formatNumber`, `formatPercent`, `normalizeText`, `highlightSegments`, `searchFaq`, `initQuiz`, `quizReducer`, `quizScore`, `buildConsentTerm`, `BLANK`, `exportConsentDocx`, `downloadBlob`, `buildFamilyMessage` e `buildWhatsAppUrl`, importados de `src/lib/mv/<arquivo>`.
  - `blocos`: `Record<BlocoId, { eyebrow: string; titulo: string; intro: string }>`, com `BlocoId = 'transplantes' | 'rim' | 'processo-doacao' | 'relatos' | 'duvidas' | 'quiz' | 'sobre'`.
  - `equipe.alunos[].papel`, agora com os papéis do mv.

- [ ] **Passo 1: Copiar os arquivos e corrigir os imports.**
  - Em `src/content/mv/`, `'../lib/format'` vira `'../../lib/mv/format'`.
  - Em `src/lib/mv/`, `'../content/types'` vira `'../../content/mv/types'`.
  - Os links internos com rota no conteúdo viram âncora: `home.ts`, `to: '/transplantes'` vira `'#transplantes'` (2 ocorrências) e `to: '/relatos'` vira `'#relatos'`.
  - Mantenha os comentários `// REVISAR (feedback 2026-12)`.

- [ ] **Passo 2: Aplicar as adaptações da spec §8.2.** Só estas trocas, com exatamente este texto:

  | Arquivo:linha | Antes | Depois |
  |---|---|---|
  | `brainDeath.ts:91` | `depende 100% do aparelho ventilador` | `depende totalmente do aparelho ventilador` |
  | `brazil.ts:15` | `são 100% custeados pelo SUS.` | `são custeados pelo SUS.` |
  | `consent.ts:42` | `solidário e 100% gratuito,` | `solidário e gratuito,` |
  | `faq.ts:31` | `é 100% gratuito pelo Sistema Único` | `é gratuito pelo Sistema Único` |
  | `protocol.ts:5` | `Protocolo CFM nº 2.173/2017` | `Resolução CFM nº 2.173/2017` |
  | `protocol.ts:7` | `garantindo segurança absoluta antes` | `garantindo segurança antes` |
  | `team.ts:20` | `Protocolo CFM & Legislação SNT/SUS` | `Resolução CFM & Legislação SNT/SUS` |

- [ ] **Passo 3: Unificar a equipe.**
  - Em `equipe.ts`: `parceiro: 'Sociedade Paraibana de Nefrologia'`, e cada `papel` passa a ser o `role` do `TEAM` do mv, na mesma ordem, já com a troca do Ryan.
  - Em `src/content/mv/team.ts`: apague `TEAM` e `TeamMember`. O Sobre vai ler `equipe`.

- [ ] **Passo 4: Criar `src/content/blocos.ts`** com os cabeçalhos dos blocos. `titulo` e `intro` vêm de `ROUTES`: `title ?? label` e `description`. Rim e Processo de doação não têm rota própria, então os textos marcados "novo" foram escritos para este plano.

  | id | eyebrow (novo) | titulo | intro |
  |---|---|---|---|
  | transplantes | `O básico` | `Transplantes` | `ROUTES['/transplantes'].description` |
  | rim | `Em destaque` | `Transplante de rim` (novo) | `Doença renal crônica, compatibilidade e como o transplante muda a vida de quem faz hemodiálise.` (novo) |
  | processo-doacao | `Passo a passo` | `Processo de doação` (novo) | `Quando um órgão pode ser doado, como o Brasil organiza a doação e como contar sua vontade à família.` (novo) |
  | relatos | `Histórias` | `Relatos` | description de `/relatos` |
  | duvidas | `Tire suas dúvidas` | `Dúvidas` | description de `/duvidas` |
  | quiz | `Teste-se` | `Quiz` | description de `/quiz` |
  | sobre | `Quem fez` | `Sobre` | description de `/sobre` |

  Importe `ROUTES` em vez de copiar o texto.

- [ ] **Passo 5: Escrever o teste que falha.** Em `content.spec.ts`:
  - mude o glob para `['./*.ts', './mv/*.ts', '!./*.spec.ts', '!./types.ts', '!./mv/types.ts']`;
  - acrescente `it('todo Stat tem fonte e ano >= 2024')`, que percorre `STATS` e espera `source.length > 0` e `year >= 2024` em cada um;
  - acrescente `it('o parceiro é a Sociedade Paraibana de Nefrologia')`, que espera `equipe.parceiro === 'Sociedade Paraibana de Nefrologia'` e que nenhuma string de conteúdo contenha `SBN – Regional`.

- [ ] **Passo 6:** `npx vitest run src/content/content.spec.ts`. Esperado: **FALHA** em "nenhum texto contém frase proibida" se algum dos passos 2 e 3 não foi aplicado, e no teste do parceiro por causa de `logos.ts` (`alt` "SBN – Regional Paraíba"). Corrija o `alt` em `logos.ts` para `'Logo da Sociedade Paraibana de Nefrologia'` e rode de novo.

- [ ] **Passo 7: Instalar as dependências.** `npm i docx@^9.16.2 canvas-confetti@^1.9.4` e `npm i -D @types/canvas-confetti@^1.9.0`

- [ ] **Passo 8: Verificar.** `npm test` e `npm run typecheck`. Esperado: tudo passa, inclusive os testes de lógica do mv copiados.

- [ ] **Passo 9: Registrar a revisão.** Em `docs/REVISAO_CONTEUDO.md`, acrescente a seção "Conteúdo do mais-vida-02 (03/12/2026)" com três listas:
  1. a tabela do passo 2, com antes e depois;
  2. os textos novos de `blocos.ts`;
  3. os 15 trechos marcados `REVISAR (feedback 2026-12)`, cada um com arquivo, chave e texto.

- [ ] **Passo 10: Commit.** `git add src/content/mv src/lib/mv src/content/blocos.ts src/content/equipe.ts src/content/logos.ts src/content/content.spec.ts docs/REVISAO_CONTEUDO.md package.json package-lock.json`, com a mensagem `feat(conteudo): conteúdo e lógica do mais-vida-02 com as adaptações`.

---

### Tarefa 2: Fala ("Ouvir")

**Arquivos:**
- Criar: `src/a11y/useSpeech.ts` (cópia de `mais-vida-02/src/a11y/useSpeech.ts`)
- Criar: `src/a11y/ListenButton.tsx`, `src/a11y/ListenButton.spec.tsx`
- Modificar: `src/components/layout/Nav.tsx` (botão "Ouvir resumo" ao lado de `<FontControls />`, no desktop e no menu do celular)

**Interfaces:**
- **Produz:**
  - `useSpeech(): { supported: boolean; speaking: boolean; speak(text: string): void; stop(): void }`
  - `stopAllSpeech(): void`
  - `ListenButton({ text: string; label?: string; className?: string })`: pílula do elio (`rounded-full`, `min-h-[44px]`, ícone `Volume2` ou `Square`), com `aria-pressed` refletindo `speaking` e rótulo `label ?? 'Ouvir'` ou `'Parar'`.

- [ ] **Passo 1: Escrever os testes** em `ListenButton.spec.tsx`, com `speechSynthesis` e `SpeechSynthesisUtterance` falsos em `window`, como em `mais-vida-02/src/a11y/a11y.test.tsx`:
  - `it('sem speechSynthesis o botão não aparece')`: `queryByRole('button', { name: 'Ouvir' })` é `null`.
  - `it('fala em pt-BR o texto dado')`: depois do clique, `speak` foi chamado com uma utterance de `lang === 'pt-BR'` e `text === 'Olá'`, e o botão tem `aria-pressed="true"` e o nome "Parar".
  - `it('começar outro Ouvir devolve o primeiro a "Ouvir"')`: dois `ListenButton` (rótulos "Ouvir A" e "Ouvir B"); clicar em A e depois em B deixa A com `aria-pressed="false"` e B com `"true"`.
  - `it('Ouvir resumo no menu lê SITE_SUMMARY')`: renderizar `<Nav />` e clicar em "Ouvir resumo" faz a utterance ter `text === SITE_SUMMARY`.
- [ ] **Passo 2:** `npx vitest run src/a11y`. Esperado: FALHA (o módulo não existe).
- [ ] **Passo 3: Implementar** `useSpeech.ts` (cópia), `ListenButton.tsx` e o botão no `Nav`. O rótulo "Ouvir resumo" vai em `site.acessibilidade.ouvirResumo`.
- [ ] **Passo 4:** `npx vitest run src/a11y src/components/layout`. Esperado: PASSA.
- [ ] **Passo 5: Commit.** `feat(a11y): botões Ouvir e Ouvir resumo`

---

### Tarefa 3: Hero e Início (parte 1)

**Arquivos:**
- Criar: `src/content/heroPaineis.ts`, com `numeros.hero` (transplantesRim, recusaFamiliar, ateOitoVidas) e o cartão `paraiba` movidos de `numeros.ts`. Os tipos continuam `Numero`.
- Modificar: `src/components/hero/{Hero,DataPanel,FlowerPanel}.tsx` (passam a importar de `heroPaineis`) e `src/content/site.ts` (`site.hero`).
- Criar em `src/components/sections/inicio/`: `OQueETransplante.tsx`, `CenarioNumeros.tsx` (contadores mais o cartão "E na Paraíba?"), `FunilDoacao.tsx`, `RecusaFamiliar.tsx`, `VidasTransformadas.tsx` e `inicio.spec.tsx`.

**Interfaces:**
- **Consome:** `HERO`, `HERO_ACTIONS`, `TRANSPLANT_INTRO`, `IMPACT_SECTION`, `IMPACT_STATS`, `FUNNEL_SECTION`, `FUNNEL_SCALE`, `FUNNEL_ITEMS`, `REFUSAL_CALLOUT`, `LIFE_IMPACT` (de `content/mv/home`), `STATS`, `STORIES`, `DISCLAIMERS`, `SITE_SUMMARY`, `formatNumber`, `formatPercent`, `ListenButton` e `useCountUp`.
- **Produz:** as seções `OQueETransplante` (`id="o-que-e"`), `CenarioNumeros` (`id="numeros"`), `FunilDoacao` (`id="funil"`), `RecusaFamiliar` e `VidasTransformadas`, todas sem props. Cada uma é um `<Section>` com o eyebrow, o title e o intro dela.

- [ ] **Passo 1: Escrever os testes** em `inicio.spec.tsx`:
  - **hero:**
    - o h1 tem o texto `HERO.title`, e `HERO.titleHighlight` fica num `<span>` com a classe `text-coral-ink` ou `text-coral`;
    - existe o link "Começar" com `href="#transplantes"`;
    - existe o botão "Ouvir";
    - os três `HERO.numbers` aparecem, e o do meio mostra `formatNumber(STATS.waitingListKidney2025.value)` quando há movimento reduzido.
  - **números:** para cada id de `IMPACT_STATS`, aparecem o valor formatado, o `label` e o `source` do `STATS`.
  - **Paraíba:** o heading "E na Paraíba?" existe dentro de `#numeros`.
  - **funil:** para cada `FUNNEL_ITEMS`, aparece a frase `"{formatNumber(valor)} {label} ({formatPercent(valor/base, 0)} {baseLabel})"`, e também `FUNNEL_SCALE.label` e `FUNNEL_SCALE.source`.
  - **recusa:** aparece `REFUSAL_CALLOUT.text`, e o link "Avisar minha família" tem `href="#como-ser-doador"`.
  - **vidas transformadas:** 3 cartões com os `before` e `after` dos relatos de `LIFE_IMPACT.storyIds`, o aviso `DISCLAIMERS.storiesLabel` e um link com `href="#relatos"`.
  - **movimento reduzido:** com `matchMedia('(prefers-reduced-motion: reduce)')` verdadeiro, nenhum elemento renderizado tem `style.opacity === '0'`.
- [ ] **Passo 2:** `npx vitest run src/components/sections/inicio src/components/hero`. Esperado: FALHA.
- [ ] **Passo 3: Implementar.**
  - **Hero:** muda só os textos de `site.hero`: `titulo`, `subtitulo`, `cta` (`{ rotulo: HERO_ACTIONS.primary.label, href: '#transplantes' }`), selo e números. Os painéis e o `PanelStrip` não mudam.
  - **Funil:** barras com `width: valor / potentialDonors2024 * 100%`, animadas com Motion quando entram na tela e estáticas com movimento reduzido.
  - **Contadores:** `useCountUp`.
- [ ] **Passo 4:** `npx vitest run src/components/sections/inicio src/components/hero`. Esperado: PASSA. Os testes antigos de `Hero.spec.tsx` que conferem o subtítulo velho são atualizados para os textos novos.
- [ ] **Passo 5: Commit.** `feat(inicio): hero e seções do início com o conteúdo do mais-vida-02`

---

### Tarefa 4: Vídeo-roteiro

**Arquivos:**
- Criar: `src/components/sections/inicio/VideoRoteiro.tsx`, `src/components/sections/inicio/VideoRoteiro.spec.tsx`

**Interfaces:**
- **Consome:** `STORYBOARD` (`StoryboardChapter[]`), `STORYBOARD_SECTION`, `STORYBOARD_PLAYER`, `useSpeech` e `usePrefersReducedMotion`.
- **Produz:** `VideoRoteiro()`, uma `<Section id="video-roteiro">`.

**Comportamento:** como `StoryboardPlayer.tsx` do mv. O visual é um painel `rounded-card` com fundo em gradiente menta→céu.

- [ ] **Passo 1: Escrever os testes**, adaptando de `mais-vida-02/src/sections/home/home.test.tsx`, no bloco `describe('vídeo-roteiro — reprodução')` e nos testes "vídeo-roteiro…":
  - `it('navega por capítulos')`: "Próximo" mostra o `title` e a `caption` do capítulo 2; a lista de capítulos marca o atual com `aria-current="step"`.
  - `it('Anterior/Próximo nas pontas ficam aria-disabled e não perdem o foco')`
  - `it('legenda visível e nota de Libras')`: aparece `STORYBOARD_PLAYER.librasNote`.
  - `it('sem speechSynthesis a opção de narração não aparece')`
  - `it('narração lê o capítulo exibido e para ao desligar')`
  - `it('com movimento reduzido não avança sozinho')`: com `vi.useFakeTimers()`, dar play e avançar `durationSec * 1000 + 100` ms mantém o capítulo 1.
- [ ] **Passo 2:** rodar. Esperado: FALHA.
- [ ] **Passo 3: Implementar.** O avanço automático usa `durationSec` do capítulo, e a barra de progresso é um elemento por capítulo.
- [ ] **Passo 4:** rodar. Esperado: PASSA.
- [ ] **Passo 5: Commit.** `feat(inicio): vídeo-roteiro no visual do elio`

---

### Tarefa 5: Bloco Transplantes (órgãos e doador vivo × falecido)

**Arquivos:**
- Criar: `src/components/ui/Subsecao.tsx`, `src/components/ui/Subsecao.spec.tsx`
- Criar: `src/components/ui/SegmentedToggle.tsx`, `src/components/ui/OrganIcon.tsx`
- Criar em `src/components/sections/transplantes/`: `BlocoTransplantes.tsx`, `OrgaosDoaveis.tsx`, `VivoFalecido.tsx` e `transplantes.spec.tsx`

**Interfaces:**
- **Consome:** `blocos.transplantes`, `ORGANS_SECTION`, `ORGAN_GROUP_LABELS`, `ORGANS`, `DONATABLE_COPY`, `DONOR_TYPES_SECTION` e `DONOR_TYPES` (de `content/mv/organs`).
- **Produz:**
  - `Subsecao({ id?: string; eyebrow?: string; titulo: string; intro?: string; children: ReactNode })`: bloco com `scroll-mt-16`, eyebrow no estilo do `Section` e título **h3** (`text-[clamp(1.5rem,3vw,2.25rem)] font-medium tracking-[-0.02em]`).
  - `SegmentedToggle<T extends string>({ label: string; options: { id: T; label: string }[]; value: T; onChange(v: T): void })`: pílulas com `role="tablist"`, `role="tab"`, `aria-selected` e setas ←/→.
  - `OrganIcon({ id: DonatableId; className?: string })`: SVG em traço de 2px, cor `currentColor`, `aria-hidden`.
  - `BlocoTransplantes()`: `<Section id="transplantes" {...blocos.transplantes}>`, que contém `OrgaosDoaveis` e um espaço `{constelacao}` para a Tarefa 6, mais `VivoFalecido`.

- [ ] **Passo 1: Escrever os testes**, adaptando de `kidney.test.tsx` do mv:
  - `it('seletor de órgãos mostra o benefício')`: clicar no chip "Coração" faz aparecer o texto do benefício de `ORGANS` só para ele, com `aria-pressed="true"`.
  - `it('escolha mantida entre grupos')`: trocar de grupo e voltar mantém a escolha.
  - `it('alterna doador vivo e falecido')`: a aba "falecido" mostra o painel dele, e o painel que sai não está na árvore de acessibilidade (`queryByText` do texto do painel vivo é `null` ou `inert`).
  - `it('SegmentedToggle responde às setas')`
  - `it('Subsecao usa h3 com o título')`
- [ ] **Passo 2:** rodar. Esperado: FALHA.
- [ ] **Passo 3: Implementar.** A grade de órgãos atual (`src/components/sections/Transplantes.tsx`) serve de base visual para os chips e o detalhe.
- [ ] **Passo 4:** rodar. Esperado: PASSA.
- [ ] **Passo 5: Commit.** `feat(transplantes): órgãos doáveis e doador vivo × falecido`

---

### Tarefa 6: Constelação das 8 vidas

**Arquivos:**
- Criar: `src/components/sections/transplantes/Constelacao.tsx`, `Constelacao.spec.tsx`
- Modificar: `BlocoTransplantes.tsx` (pôr a constelação depois de `OrgaosDoaveis`)

**Interfaces:**
- **Consome:** `LIVES_CONSTELLATION`, `LIVES_PER_DONOR`, `PixelHeart` e `usePrefersReducedMotion`.
- **Produz:** `Constelacao()`, uma `<figure>` com `role="img"`, `aria-label={LIVES_CONSTELLATION.label}` e `<figcaption>{LIVES_CONSTELLATION.caption}</figcaption>`.

**Comportamento:** como `LivesConstellation.tsx` do mv. Visual: `PixelHeart` no centro, 8 pessoas ao redor (ícone `User` do lucide dentro de um círculo lavanda) e linhas pontilhadas coral que se desenham em sequência.

- [ ] **Passo 1: Escrever os testes:**
  - `it('descreve as 8 vidas e mostra o nome de cada órgão')`: o `aria-label` é igual a `LIVES_CONSTELLATION.label`, e os 8 nomes de `LIVES_PER_DONOR` aparecem como texto visível, fora da árvore de acessibilidade.
  - `it('com movimento reduzido fica estática')`: nenhum `style` inline com `opacity: 0` ou `pathLength`.
- [ ] **Passo 2:** rodar. Esperado: FALHA.
- [ ] **Passo 3: Implementar.**
- [ ] **Passo 4:** rodar. Esperado: PASSA.
- [ ] **Passo 5: Commit.** `feat(transplantes): constelação das 8 vidas`

---

### Tarefa 7: Bloco Transplante de rim

**Arquivos:**
- Criar em `src/components/sections/rim/`: `BlocoRim.tsx`, `DoencaRenal.tsx`, `RimFiltro.tsx`, `TiposDialise.tsx`, `Compatibilidade.tsx`, `DialiseTransplante.tsx`, `SemanaHemodialise.tsx`, `OrigemRins.tsx` e `rim.spec.tsx`

**Interfaces:**
- **Consome:**
  - `blocos.rim`;
  - de `content/mv/kidney`: `KIDNEY_SECTION`, `KIDNEY`, `WEEK_DAYS`, `DIALYSIS_SCHEDULE` e `WEEK_COPY`;
  - `KIDNEY_QUEUE_PHRASE`;
  - do elio, em `src/content/rim.ts`: `rim.dialise` ("Os tipos de diálise") e `rim.doadores` ("De onde vieram os rins transplantados em 2025"). Nesta tarefa, `rim.ts` passa a ter só esses dois blocos e o `fontes` que eles usam.
  - `Subsecao`, `SegmentedToggle` e `LinhaFonte` (`src/components/ui/Contador.tsx`).
- **Produz:** `BlocoRim()`, uma `<Section id="rim" {...blocos.rim} tom="cinza">` com, nesta ordem: DoencaRenal (que inclui RimFiltro) → TiposDialise → Compatibilidade → DialiseTransplante (que inclui SemanaHemodialise) → OrigemRins.

- [ ] **Passo 1: Escrever os testes**, adaptando de `kidney.test.tsx` do mv:
  - `it('DRC: parágrafos com o número da fila')`: contém `KIDNEY_QUEUE_PHRASE`.
  - `it('compatibilidade: 3 etapas na ordem ABO → HLA → Prova cruzada')`
  - `it('tabela hemodiálise × transplante: th com scope e transplante destacado')`
  - `it('semana da hemodiálise soma as horas')`: aparece o total calculado de `DIALYSIS_SCHEDULE`.
  - `it('semana: blocos só nos dias de sessão e frase com os dias para leitores de tela')`
  - `it('rim-filtro: rótulos em HTML, fora da árvore de acessibilidade; com movimento reduzido mostra o quadro estático')`
  - `it('blocos do elio: tipos de diálise e origem dos rins')`: os headings "Os tipos de diálise" e o título de `rim.doadores` existem, e aparecem 5.844 e 853 formatados.
  - `it('ordem das subseções')`: a ordem dos h3 dentro de `#rim` segue a descrita em **Produz**.
- [ ] **Passo 2:** rodar. Esperado: FALHA.
- [ ] **Passo 3: Implementar.**
  - **RimFiltro:** SVG nas cores do elio (sangue em `coral`, filtrado em `sky`), com partículas animadas por Motion.
  - **SemanaHemodialise:** grade de 7 colunas com `overflow-x-auto` e `min-w-[560px]` dentro do contêiner.
  - **TiposDialise e OrigemRins:** reaproveitam a marcação das partes correspondentes de `src/components/sections/Rim.tsx`.
- [ ] **Passo 4:** rodar. Esperado: PASSA.
- [ ] **Passo 5: Commit.** `feat(rim): bloco do transplante de rim`

---

### Tarefa 8: Processo de doação (parte 1): Quando um órgão pode ser doado?

**Arquivos:**
- Criar em `src/components/sections/doacao/`: `BlocoDoacao.tsx`, `Garantias.tsx`, `Conceito.tsx`, `TracadosEncefalo.tsx`, `TabelaComparativa.tsx`, `PreRequisitos.tsx`, `LinhaProtocolo.tsx` e `doacao.spec.tsx`

**Interfaces:**
- **Consome:**
  - de `content/mv/brainDeath`: `DONATION_SAFEGUARDS`, `DONATION_SAFEGUARDS_SPEECH`, `BRAIN_DEATH_SECTION` e `BRAIN_DEATH`;
  - de `content/mv/protocol`: `PROTOCOL_SECTION` e `PROTOCOL_STEPS`;
  - do elio: `morteEncefalica.coracao` ("Por que o coração ainda bate?") e `diagnostico.destaqueFamilia` ("A família acompanha cada etapa"). Nesta tarefa, `morteEncefalica.ts` e `diagnostico.ts` passam a ter só esses blocos;
  - `ListenButton` e `Subsecao`.
- **Produz:** `BlocoDoacao({ children?: ReactNode })`, uma `<Section id="processo-doacao" {...blocos['processo-doacao']}>` com:
  - uma `<Subsecao id="quando-doar" titulo={ROUTES['/quando-doar'].title}>` contendo, nesta ordem: Garantias → Conceito (com TracadosEncefalo e TabelaComparativa) → coração ainda bate → PreRequisitos → LinhaProtocolo → família acompanha;
  - depois, `children`, o espaço que a Tarefa 9 preenche.

- [ ] **Passo 1: Escrever os testes**, adaptando de `brain-death.test.tsx` do mv:
  - `it('abertura: garantias numeradas antes do conceito')`: o primeiro elemento de `#quando-doar` depois do título é a lista de `DONATION_SAFEGUARDS`, e o botão "Ouvir garantias" existe com `speechSynthesis` falso.
  - `it('tabela: th com scope e coluna ME destacada')`
  - `it('protocolo em 4 etapas na ordem')`: o título é "Resolução CFM nº 2.173/2017".
  - `it('com reduzir movimento: traçados estáticos e nada preso em opacidade 0')`
  - `it('blocos do elio presentes')`: aparecem "Por que o coração ainda bate?" e "A família acompanha cada etapa".
- [ ] **Passo 2:** rodar. Esperado: FALHA.
- [ ] **Passo 3: Implementar.** A tabela de `MorteEncefalica.tsx` e a linha do tempo de `Diagnostico.tsx` do elio servem de base visual.
- [ ] **Passo 4:** rodar. Esperado: PASSA.
- [ ] **Passo 5: Commit.** `feat(doacao): quando um órgão pode ser doado`

---

### Tarefa 9: Processo de doação (parte 2): Como ser doador

**Arquivos:**
- Criar em `src/components/sections/doacao/`: `ComoSerDoador.tsx`, `SistemaBrasil.tsx`, `ConversaFamilia.tsx`, `MensagemFamilia.tsx`, `CartaoMensagem.tsx` e `como-ser-doador.spec.tsx`
- Modificar: `BlocoDoacao.tsx` (passa a renderizar `<ComoSerDoador />` depois de `#quando-doar`) e `src/content/familia.ts` (ficam só `titulo`, `intro`, `dicasTitulo`, `dicas` e `legitimo`; saem `gerador`, `modelosMensagem` e `funil`, que têm equivalente no mv)

**Interfaces:**
- **Consome:** `ROUTES['/como-ser-doador']`, `DONOR_PAGE_SHORTCUTS`, `BRAZIL_SECTION`, `BRAZIL_SYSTEM`, `BRAZIL_LISTEN_LABEL`, `BRAZIL_SPEECH`, `FAMILY_MESSAGE_SECTION`, `RECIPIENTS`, `buildFamilyMessage`, `buildWhatsAppUrl`, `DISCLAIMERS.privacy` e o guia de `familia.ts`.
- **Produz:** `ComoSerDoador()`, uma `<Subsecao id="como-ser-doador">` com, nesta ordem:
  1. atalhos (`DONOR_PAGE_SHORTCUTS.links` como botões secundários, para `#como-funciona` e `#termo`);
  2. `SistemaBrasil` (`id="como-funciona"`);
  3. `ConversaFamilia`;
  4. `MensagemFamilia`;
  5. um espaço para o termo da Tarefa 10.

- [ ] **Passo 1: Escrever os testes**, adaptando de `donor.test.tsx` do mv:
  - `it('atalhos do topo levam a #como-funciona e #termo')`
  - `it('textos lidos: os 3 pilares do Brasil')`: o "Ouvir como funciona" lê `BRAZIL_SPEECH`.
  - `it('mensagem para a mãe com nome acentuado')`: escolher "mãe" e digitar "Conceição" deixa o texto igual a `buildFamilyMessage(...)`, e o link do WhatsApp igual a `buildWhatsAppUrl(texto)`.
  - `it('copiar sem a API de área de transferência mostra aviso em vez de falhar')`
  - `it('o guia da conversa vem antes do gerador e não há cartão AEDO')`: `queryByRole('heading', { name: /AEDO/ })` é `null`.
  - `it('não grava nada no localStorage')`: um `vi.spyOn(Storage.prototype, 'setItem')` não foi chamado depois de digitar e copiar.
- [ ] **Passo 2:** rodar. Esperado: FALHA.
- [ ] **Passo 3: Implementar.** `GeradorMensagem.tsx` do elio serve de base visual.
- [ ] **Passo 4:** rodar. Esperado: PASSA.
- [ ] **Passo 5: Commit.** `feat(doacao): como funciona no Brasil, conversa e mensagem para a família`

---

### Tarefa 10: Termo de consentimento (.docx)

**Arquivos:**
- Criar em `src/components/sections/doacao/`: `Termo.tsx`, `PreviaTermo.tsx` e `termo.spec.tsx`
- Modificar: `ComoSerDoador.tsx` (põe `<Termo />` no fim)

**Interfaces:**
- **Consome:** `CONSENT_SECTION`, `CONSENT`, `CONSENT_LISTEN_LABEL`, `CONSENT_SPEECH`, `buildConsentTerm`, `ConsentInput`, `BLANK`, `exportConsentDocx` (import dinâmico: `await import('../../../lib/mv/consentDocx')`), `downloadBlob` e `DISCLAIMERS.consentNotice`.
- **Produz:** `Termo()`, uma `<div id="termo">` com duas abas, "Preencher" e "Em branco" (`SegmentedToggle`). A primeira tem o formulário do mv (nome, tipo e número do documento "CPF ou RG", parentesco, órgãos com "marcar todos"). Ao lado fica a prévia ao vivo (`PreviaTermo`, `id="termo-previa"`) e embaixo os botões "Baixar .docx" e "Ouvir termo".

**Comportamento:** como `ConsentTermBuilder.tsx` e `ConsentPreview.tsx` do mv. A impressão (`window.print`) do termo antigo do elio sai, e com ela o CSS `#termo-impressao` em `index.css`.

- [ ] **Passo 1: Escrever os testes**, adaptando de `donor.test.tsx` do mv:
  - `it('termo: preenche, baixa e não guarda dados')`: preencher o nome "João Conceição", o RG e dois órgãos; clicar em "Baixar .docx" chama `exportConsentDocx` (mock do módulo) com um termo cujo nome é "João Conceição", chama `downloadBlob` uma vez e não chama `localStorage.setItem`.
  - `it('aba em branco: cada campo vira BLANK')`: na prévia aparece `BLANK` no lugar do nome e do documento.
  - `it('marcar e desmarcar todos os órgãos')`
  - `it('.docx pelo teclado: enquanto gera, o botão fica aria-disabled, ignora cliques e mantém o foco')`
  - `it('exportação com erro mostra mensagem e reabilita o botão'); o alerta sai na tentativa seguinte`
  - `it('aviso do modelo educativo visível')`: aparece `DISCLAIMERS.consentNotice`.
- [ ] **Passo 2:** rodar. Esperado: FALHA.
- [ ] **Passo 3: Implementar.** Os campos usam o estilo de campo do `GeradorMensagem` do elio (borda com contraste ≥ 3:1).
- [ ] **Passo 4:** rodar. Esperado: PASSA.
- [ ] **Passo 5: Commit.** `feat(doacao): termo de consentimento com .docx`

---

### Tarefa 11: Relatos e Dúvidas

**Arquivos:**
- Criar em `src/components/sections/relatos/`: `BlocoRelatos.tsx`, `GradeRelatos.tsx`, `CartasGratidao.tsx` e `relatos.spec.tsx`
- Criar em `src/components/sections/duvidas/`: `BlocoDuvidas.tsx`, `MitoVerdade.tsx`, `BuscaFaq.tsx` e `duvidas.spec.tsx`

**Interfaces:**
- **Consome:** `blocos.relatos`, `blocos.duvidas`, `STORIES_SECTION`, `LETTERS_SECTION`, `STORIES`, `GRATITUDE_LETTERS`, `STORIES_COPY`, `DISCLAIMERS.storiesLabel`, `MYTHS_SECTION`, `MYTHS`, `MYTHS_COPY`, `FAQ_SECTION`, `FAQ`, `FAQ_COPY`, `FAQ_SEARCH_PLACEHOLDER`, `searchFaq` e `highlightSegments`.
- **Produz:**
  - `BlocoRelatos()`, uma `<Section id="relatos">`;
  - `BlocoDuvidas()`, uma `<Section id="duvidas" tom="cinza">` com `MitoVerdade` e `BuscaFaq` (`id="faq"`).

- [ ] **Passo 1: Escrever os testes**, adaptando de `stories.test.tsx` e `doubts.test.tsx` do mv:
  - **relatos:**
    - `it('filtro por órgão e rótulo de ilustrativo')`: o filtro "Rim" mostra só os relatos com `organ === 'rim'`, e `DISCLAIMERS.storiesLabel` está visível;
    - `it('cartas de gratidão sem botão de escrita')`.
  - **dúvidas:**
    - `it('Mito ou Verdade revela a resposta e conta acertos')`;
    - `it('acerto soma ponto, resposta não muda e foco vai ao verso')`;
    - `it('Revelar todos não conta como acerto')`;
    - `it('o cartão que sai fica aria-hidden e inert logo após o clique')`;
    - `it('busca no FAQ destaca o termo e mostra estado vazio')`: digitar "rim" deixa só os itens de `searchFaq(FAQ, 'rim')`, com `<mark>` no termo, e um termo sem resultado mostra o texto vazio de `FAQ_COPY`;
    - `it('abas de categoria sincronizam com o filtro')`.
- [ ] **Passo 2:** rodar. Esperado: FALHA.
- [ ] **Passo 3: Implementar.**
  - `MitoVerdade` usa os cartões que viram do elio (`.flip`, `.face`, `.face-verso` do `index.css`).
  - `BuscaFaq` usa o acordeão de `Faq.tsx` do elio.
  - `GradeRelatos` usa os cartões de `Relatos.tsx` do elio.
- [ ] **Passo 4:** rodar. Esperado: PASSA.
- [ ] **Passo 5: Commit.** `feat(relatos,duvidas): relatos, cartas, mito ou verdade e busca`

---

### Tarefa 12: Quiz e Sobre

**Arquivos:**
- Criar em `src/components/sections/quiz/`: `BlocoQuiz.tsx`, `Quiz.tsx`, `ResultadoQuiz.tsx` e `quiz.spec.tsx`
- Criar em `src/components/sections/sobre/`: `BlocoSobre.tsx`, `Equipe.tsx`, `PlanoValidacao.tsx`, `Referencias.tsx` e `sobre.spec.tsx`
- Mover: `src/components/sections/Avaliacao.tsx` e `.spec.tsx` para `src/components/sections/sobre/`, e passar `quemSomos.avaliacao`, `depoimentosRotulo`, `depoimentosAviso`, `depoimentos`, `contato` e `creditosFotos` (partes só do elio, que ficam) para um novo `src/content/sobreElio.ts`

**Interfaces:**
- **Consome:**
  - quiz: `blocos.quiz`, `QUIZ_SECTION`, `QUIZ`, `QUIZ_RESULT_MESSAGES`, `initQuiz`, `quizReducer` e `quizScore`; `canvas-confetti` por `import()`;
  - sobre: `blocos.sobre`, `ABOUT_SECTION`, `ABOUT_TEXT`, `TEAM_SECTION`, `TEAM_AFFILIATION`, `equipe`, `VALIDATION_SECTION`, `VALIDATION_KINDS`, `VALIDATION_INSTRUMENTS_INTRO`, `VALIDATION_FORM`, `METHOD_INSTRUMENTS`, `SITE.validationFormUrl`, `REFERENCES_SECTION` e `REFERENCES`.
- **Produz:**
  - `BlocoQuiz()`, uma `<Section id="quiz">`;
  - `BlocoSobre()`, uma `<Section id="sobre" tom="cinza">` com, nesta ordem: intro → Equipe → PlanoValidacao → Avaliacao (com os depoimentos piloto e o aviso deles) → contato → Referencias (`id="referencias"`) → créditos das fotos.

- [ ] **Passo 1: Escrever os testes**, adaptando de `quiz.test.tsx` e `about.test.tsx` do mv:
  - **quiz:**
    - `it('erro mostra feedback de erro, nunca elogio')`;
    - `it('clique duplo conta uma vez; 6 de 6 no fim; refazer')`;
    - `it('feedback vira a descrição do botão de avançar, que recebe o foco')`;
    - `it('sem confete com movimento reduzido')`: o mock de `canvas-confetti` não é chamado;
    - `it('resultado leva a #como-ser-doador')`.
  - **sobre:**
    - `it('equipe com papéis de equipe.alunos')`: os 6 nomes, e o papel do Ryan é "Resolução CFM & Legislação SNT/SUS";
    - `it('orientador aparece quando preenchido')`: com `equipe.orientador = 'Fulano'` (mutar no teste e restaurar);
    - `it('sem URL de formulário, não há botão de avaliação')`: aparece `VALIDATION_FORM.soon`;
    - `it('referências com id para o link do rodapé')`;
    - `it('avaliação por estrelas continua')`: o spec movido passa.
- [ ] **Passo 2:** rodar. Esperado: FALHA.
- [ ] **Passo 3: Implementar.** `Quiz.tsx` e `QuemSomos.tsx` do elio servem de base visual. O confete usa as cores `#f8533f`, `#7a5cf0` e `#fb7565`.
- [ ] **Passo 4:** rodar. Esperado: PASSA.
- [ ] **Passo 5: Commit.** `feat(quiz,sobre): quiz e sobre com o conteúdo do mais-vida-02`

---

### Tarefa 13: Montagem, menu, rodapé e limpeza

**Arquivos:**
- Modificar: `src/App.tsx`, `src/App.spec.tsx`, `src/content/site.ts` (menu e rodapé), `src/components/layout/{Nav,Footer,FaixaInstitucional}.tsx` e os specs deles, `src/indexHtml.spec.ts`, `src/content/content.spec.ts`, `src/index.css` e `index.html` (meta description com o novo `site.descricao`)
- Apagar:
  - **seções:** `src/components/sections/{Transplantes,Numeros,QuandoDoar,MorteEncefalica,Diagnostico,ComoSerDoador,Familia,GeradorMensagem,TermoConsentimento,Rim,Relatos,Mitos,Faq,Quiz,QuemSomos}.tsx` e os `.spec.tsx` deles;
  - **conteúdo:** `src/content/{transplantes,quandoDoar,comoSerDoador,relatos,mitos,faq,quiz,termo,quemSomos,referencias,numeros}.ts`;
  - **lógica:** `src/lib/{busca,formatar,mensagem,quiz,termo}.ts` e os specs deles, se nada mais os importar (confirme com `grep`).

**Interfaces:**
- **Consome:** `OQueETransplante`, `CenarioNumeros`, `FunilDoacao`, `RecusaFamiliar`, `VidasTransformadas`, `VideoRoteiro`, `BlocoTransplantes`, `BlocoRim`, `BlocoDoacao`, `BlocoRelatos`, `BlocoDuvidas`, `BlocoQuiz`, `BlocoSobre`, `CREDITS` e `DISCLAIMERS`.

- [ ] **Passo 1: Escrever os testes** em `App.spec.tsx`:
  - `it('os blocos aparecem na ordem pedida')`: os ids de `main section[id]` filtrados por `['o-que-e','numeros','funil','video-roteiro','transplantes','rim','processo-doacao','relatos','duvidas','quiz','sobre']` saem exatamente nessa ordem.
  - `it('todo link interno aponta para um elemento que existe')`: o teste atual, mantido.
  - `it('nenhum link interno usa rota do mv')`: nenhum `a[href^="/"]`.
  - `it('com movimento reduzido nada em main fica com opacity 0 ou transform inline')`
  - `it('menu tem os 7 links na ordem')`: Transplantes, Rim, Processo de doação, Relatos, Dúvidas, Quiz e Sobre, com `href` `#transplantes`, `#rim`, `#processo-doacao`, `#relatos`, `#duvidas`, `#quiz` e `#sobre`.
  - `it('rodapé: créditos, avisos e parceiro')`: aparecem os 3 `CREDITS`, `DISCLAIMERS.medical`, `DISCLAIMERS.privacy` e "Sociedade Paraibana de Nefrologia".
- [ ] **Passo 2:** `npx vitest run src/App.spec.tsx`. Esperado: FALHA.
- [ ] **Passo 3: Montar `App.tsx`**, nesta ordem dentro de `main`: `Hero`, `OQueETransplante`, `CenarioNumeros`, `FunilDoacao`, `RecusaFamiliar`, `VidasTransformadas`, `VideoRoteiro`, `BlocoTransplantes`, `BlocoRim`, `BlocoDoacao`, `BlocoRelatos`, `BlocoDuvidas`, `BlocoQuiz`, `BlocoSobre`. Atualize o comentário de `App.tsx` para citar a spec de 03/12.
- [ ] **Passo 4: Ajustar menu, rodapé e faixa.**
  - **Menu e rodapé:** em `site.ts`, `menu.links` passa a ter os 7 links acima; o `rodape` usa `CREDITS` e `DISCLAIMERS`, e os contatos da Central Estadual continuam; `site.descricao` cita "Sociedade Paraibana de Nefrologia".
  - **Faixa:** na `FaixaInstitucional`, o parceiro vem de `equipe.parceiro`.
- [ ] **Passo 5: Apagar os arquivos listados.** Depois, `npm run typecheck` não pode acusar import quebrado.
- [ ] **Passo 6: Atualizar `content.spec.ts`.** Os testes de quiz, mitos e relatos passam a usar o mv: `QUIZ` tem 6 perguntas com `explanation` de mais de 20 caracteres; `MYTHS` tem 6 itens, com pelo menos 2 `kind === 'verdade'`; `STORIES` tem 6 itens. O teste "todo Numero tem fonte" continua valendo para os `Numero` que sobraram (`heroPaineis.ts`, `rim.ts`), mas com `expect(total).toBeGreaterThan(3)`.
- [ ] **Passo 7: Conferir o menu em 1024px.** O menu precisa caber nessa largura. Em `Nav.spec.tsx` ou num teste novo, confira que o menu desktop usa a classe `lg:flex`. A largura real se confere na Tarefa 14. Se não couber, troque o rótulo "Processo de doação" por "Doação" no menu (o título do bloco continua).
- [ ] **Passo 8:** `npm test` e `npm run typecheck`. Esperado: tudo passa.
- [ ] **Passo 9: Commit.** Faça `git add` dos arquivos modificados e `git rm` dos apagados, com a mensagem `feat: monta a página na ordem nova e remove as seções antigas`.

---

### Tarefa 14: Verificação final

- [ ] **Passo 1:** `npm test`, `npm run typecheck` e `npm run check`. Esperado: tudo passa, e o `check-build` informa um `index.html` de menos de 6 MB. Anote o tamanho.
- [ ] **Passo 2:** abrir `dist/index.html` no navegador de pré-visualização e conferir em **1440**, **1024** e **375 px**:
  - o menu cabe em 1024px;
  - a âncora de cada link do menu leva ao bloco;
  - funcionam o vídeo-roteiro (play, próximo), o seletor de órgãos, vivo × falecido, a semana, a mensagem (copiar), o termo (baixar .docx e abrir o arquivo) e o quiz até o fim (confete).
- [ ] **Passo 3:** em 375px com o A+ no máximo (150%), conferir que `document.documentElement.scrollWidth <= innerWidth` no topo de cada bloco.
- [ ] **Passo 4:** emular `prefers-reduced-motion: reduce`, recarregar e conferir que tudo aparece, sem nada invisível.
- [ ] **Passo 5:** registrar as capturas de tela e o tamanho do arquivo no resumo final ao usuário.
