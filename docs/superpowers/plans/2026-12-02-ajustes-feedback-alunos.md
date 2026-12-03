# Ajustes do feedback dos alunos — Plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reorganizar o Mais Vida para começar pelo transplante, transformar "Morte encefálica" em "Quando um órgão pode ser doado?", e acrescentar a faixa institucional, a seção "Como funciona no Brasil e como ser doador" e o Termo de Consentimento (opção C).

**Architecture:** A página continua única e o build continua sendo um só HTML. Cada seção nova ou reformada é um componente em `src/components/sections/`, com o texto em `src/content/*.ts`. A lógica do Termo é uma função pura (`src/lib/termo.ts`). A impressão usa `window.print()` com um nó próprio, montado por portal no `body`, e um `@media print`.

**Tech Stack:** Vite 8, React 19, TypeScript, Tailwind v4, Motion, lucide-react, Vitest + Testing Library (jsdom), vite-plugin-singlefile.

**Spec:** `docs/superpowers/specs/2026-12-02-ajustes-feedback-alunos-design.md`

## Global Constraints

- O build é um único `dist/index.html` de até 6 MB. `npm run check` precisa passar.
- O Termo não grava nada (sem `localStorage`/`sessionStorage`) e não usa rede. **Não existe campo de CPF/RG nem de cidade.**
- Todo texto mora em `src/content/*.ts`. `content.spec.ts` reprova: `documento oficial`, `segurança absoluta`, `100%`, `protocolo cfm`, `zero risco`.
- O público é o adulto leigo: frases curtas e termo técnico explicado. Todo número tem fonte e ano (usar `fontes.ts`). "Não doar também é legítimo" continua no site.
- WCAG 2.1 AA, alvos de toque de pelo menos 44px (`min-h-11`), foco visível. Com `prefers-reduced-motion`, nenhum elemento tem `data-animating="true"`.
- O site é uma página única, sem roteador. A âncora de cada seção é o `id` da `<Section>`.
- Logos só entram com os arquivos e a autorização dos alunos. Sem eles, a faixa mostra só texto.
- Texto clínico ou legal novo vai para `docs/REVISAO_CONTEUDO.md` (Task 8).
- Commits em português, no estilo do repositório (`feat(secoes): …`, `fix: …`), terminando com a linha `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- **Antes da Task 1:** as mudanças pendentes no repositório (fotos do hero, `sharp`, `scripts/otimizar-imagens.mjs`) viram um commit próprio, só com o ok do usuário. `docs/index.html` (o site dos alunos, 1,6 MB) **não** entra no git sem o usuário pedir. Ele é só a referência do texto.

## Review Focus

1. **Link interno quebrado depois da troca de ids** (`#morte-encefalica` → `#quando-doar`, `#doacao` → `#como-ser-doador`). Todo `href="#…"` do menu, do hero, dos painéis e do conteúdo deve levar a um elemento que existe. O teste fica na Task 4.
2. **Modelo em branco impresso depois de preencher o formulário.** A folha impressa não pode trazer o nome digitado. Depois da impressão, a folha volta a mostrar os dados. Os testes ficam na Task 3.
3. **"Só os que eu marcar" sem nada marcado.** O documento não pode dizer "doar: ." e deve mostrar a lista "( ) Rins…" para marcar à mão. O teste fica na Task 2.
4. **Nome só com espaços, ou muito longo.** Só espaços vira linha em branco. Nome longo quebra a linha sem estourar a folha. O teste fica na Task 2, e a conferência visual na Task 8.
5. **Leitor de tela e teclado nos controles novos.** Todo campo do Termo tem rótulo, os grupos têm `fieldset`/`legend`, e o botão "Ver equipe" usa `aria-expanded`. Os testes ficam nas Tasks 1 e 3.

---

### Task 1: Dados da equipe + faixa institucional

**Files:**
- Create: `src/content/equipe.ts`, `src/content/logos.ts`, `src/components/layout/FaixaInstitucional.tsx`
- Modify: `src/content/site.ts` (novo bloco `faixa`), `src/content/quemSomos.ts`, `src/components/sections/QuemSomos.tsx`, `src/App.tsx`
- Test: `src/components/layout/FaixaInstitucional.spec.tsx`

**Interfaces:**
- Produces:
  - `export type Integrante = { nome: string; papel: string }`
  - `export const equipe: { instituicoes: string[]; parceiro: string; orientador: string | null; alunos: Integrante[] }` (em `equipe.ts`)
  - `export type Logo = { id: string; src: string; alt: string }`; `export const logos: Logo[]` (em `logos.ts`, vazio por enquanto)
  - `export function FaixaInstitucional(): JSX.Element`

- [ ] **Step 1: Escrever `equipe.ts` e `logos.ts`.** Valores:
  - `instituicoes: ['Universidade Federal da Paraíba', 'Centro de Ciências Médicas', 'Disciplina de Nefrologia']`
  - `parceiro: 'SBN – Regional Paraíba (SBN-PB)'`
  - `orientador: null`
  - `alunos`, nesta ordem (o site dos alunos tem "Protocolo CFM", que reprova em `content.spec`, e por isso o papel foi reescrito):

  | nome | papel |
  |---|---|
  | Luiz Otávio Chaves Silva | Coordenação clínica e conteúdo médico |
  | Ryan Lucas de Oliveira Fernandes | Diagnóstico (Resolução CFM) e legislação SNT/SUS |
  | Carlos Emanuel da Silva Gomes | Nefrologia e saúde renal (DRC e transplante) |
  | Raylan Magalhães Maia | Humanização, relatos e dúvidas |
  | Elio Ribeiro de Moraes Filho | Acessibilidade, Libras e roteiro audiovisual |
  | Gabriel Braz dos Santos | Desenvolvimento digital e validação leiga |

  `logos.ts` exporta `logos: Logo[] = []`.

- [ ] **Step 2: Escrever o teste que falha** em `FaixaInstitucional.spec.tsx`:

```tsx
it('mostra as instituições, o parceiro e os 6 alunos', () => {
  render(<FaixaInstitucional />)
  expect(screen.getByText(/Universidade Federal da Paraíba/)).toBeInTheDocument()
  expect(screen.getByText(new RegExp(equipe.parceiro.replace(/[()]/g, '\\$&')))).toBeInTheDocument()
  for (const a of equipe.alunos) expect(screen.getByText(a.nome, { exact: false })).toBeInTheDocument()
})
it('sem orientador confirmado, não mostra "Orientação"', () => {
  render(<FaixaInstitucional />)
  expect(screen.queryByText(/Orientação/)).toBeNull()
})
it('tem uma imagem por logo, cada uma com alt', () => {
  render(<FaixaInstitucional />)
  const imgs = screen.queryAllByRole('img')
  expect(imgs).toHaveLength(logos.length)
  imgs.forEach((img, i) => expect(img).toHaveAccessibleName(logos[i].alt))
})
it('o botão "Ver equipe" abre e fecha a lista, com aria-expanded', async () => {
  const user = userEvent.setup()
  render(<FaixaInstitucional />)
  const botao = screen.getByRole('button', { name: 'Ver equipe' })
  expect(botao).toHaveAttribute('aria-expanded', 'false')
  expect(document.getElementById(botao.getAttribute('aria-controls')!)).not.toBeNull()
  await user.click(botao)
  expect(screen.getByRole('button', { name: 'Ocultar equipe' })).toHaveAttribute('aria-expanded', 'true')
})
it('com movimento reduzido, nada anima', () => {
  globalThis.__REDUCED_MOTION__ = true
  const { container } = render(<FaixaInstitucional />)
  expect(container.querySelectorAll('[data-animating="true"]')).toHaveLength(0)
})
```

- [ ] **Step 3: Rodar e confirmar que falha.** `npx vitest run src/components/layout/FaixaInstitucional.spec.tsx` deve dar FAIL, porque o módulo ainda não existe.

- [ ] **Step 4: Implementar `FaixaInstitucional`.**
  - `<div>` não fixa, fundo `bg-page` com borda inferior `border-black/[0.07]`, largura máxima `1514px`, como o `Nav`.
  - **Linha 1:** os logos (`h-8 sm:h-10 w-auto`), seguidos de `instituicoes.join(' · ')` + ` · ${site.faixa.emParceria} ${parceiro}`.
  - **Linha 2:** `Equipe: ` + os nomes separados por " · ", e `· Orientação: {orientador}` só quando `orientador` não é `null`. O texto é pequeno (`text-[0.8rem]`) com contraste AA (`text-nav-ink`).
  - **Abaixo de `sm`:** a linha 2 fica atrás do botão (`sm:hidden`, `min-h-11`, `aria-expanded`, `aria-controls`). A lista usa `hidden sm:block` fechada e `block` aberta. A partir de `sm`, sempre visível.
  - Fade de entrada com `motion` e `data-animating` (padrão do `AnnouncementBar`), desligado quando `usePrefersReducedMotion()` é verdadeiro.
  - Textos novos em `site.ts`: `faixa: { equipe: 'Equipe', orientacao: 'Orientação', emParceria: 'em parceria com', verEquipe: 'Ver equipe', ocultarEquipe: 'Ocultar equipe' }`.

- [ ] **Step 5: Montar no `App.tsx`:** `<div id="inicio"><FaixaInstitucional /><AnnouncementBar /></div>`.

- [ ] **Step 6: `QuemSomos` passa a ler de `equipe`.**
  - Cada aluno aparece como nome + papel.
  - O orientador aparece como `equipe.orientador ?? 'A confirmar'`.
  - O nome do parceiro sai de `equipe.parceiro`.
  - Remover `alunos.nomes` e `orientador.nome` de `quemSomos.ts`.

- [ ] **Step 7: Rodar os testes.** `npx vitest run` deve dar PASS em tudo.

- [ ] **Step 8: Commit.** `feat(layout): faixa institucional com instituições, equipe e logos`

---

### Task 2: Lógica e texto do Termo

**Files:**
- Create: `src/content/termo.ts`, `src/lib/termo.ts`
- Test: `src/lib/termo.spec.ts`

**Interfaces:**
- Consumes: `equipe` (Task 1)
- Produces:
  - `export type OrgaoTermo = 'rins' | 'coracao' | 'pulmoes' | 'figado' | 'pancreas' | 'corneas' | 'tecidos'`
  - `export type FamiliarTermo = 'conjuge' | 'mae' | 'pai' | 'filhos' | 'irmaos' | 'avos' | 'netos' | 'toda-familia'`
  - `export const termo` (textos, abaixo)
  - `export type DadosTermo = { nome: string; todos: boolean; orgaos: OrgaoTermo[]; familiares: FamiliarTermo[] }`
  - `export type DocumentoTermo = { cabecalho: string; titulo: string; baseLegal: string; declaracao: string; pedido: string; clausulas: { titulo: string; texto: string }[]; campos: string[]; assinaturas: string[]; rodape: string }`
  - `export const LINHA = '______________________________'`
  - `export function juntarLista(itens: string[]): string` (`[]→''`, `['a']→'a'`, `['a','b']→'a e b'`, `['a','b','c']→'a, b e c'`)
  - `export function montarTermo(dados: DadosTermo | null): DocumentoTermo` (`null` = modelo em branco)

- [ ] **Step 1: Escrever `content/termo.ts`** com este texto exato:
  - `titulo: 'Termo de Consentimento e Declaração de Vontade (modelo educativo)'`
  - `tituloDocumento: 'Termo de Consentimento e Declaração de Vontade para Doação de Órgãos e Tecidos'`
  - `aviso: 'Este é um modelo educativo para registrar e comunicar sua vontade à família. Ele não substitui a autorização que a família assina no hospital, que é o que a lei exige.'`
  - `baseLegal: 'No Brasil, a doação de órgãos e tecidos após o diagnóstico confirmado e irreversível de morte encefálica depende da autorização por escrito do cônjuge/companheiro(a) ou de parente maior de idade até o 2º grau. Este documento serve para registrar sua vontade em vida junto aos familiares.'`
  - `intro: 'Preencha o que quiser. O CPF ou RG fica em branco, para você escrever à mão depois de imprimir.'`
  - `rotuloNome: 'Seu nome completo (opcional)'`, `rotuloOrgaos: 'O que você quer doar?'`, `opcaoTodos: 'Todos os órgãos e tecidos'`, `opcaoAlguns: 'Só os que eu marcar'`, `rotuloFamiliares: 'Quem da sua família vai saber?'`
  - `orgaos` (`{ id, rotulo }`): rins/Rins, coracao/Coração, pulmoes/Pulmões, figado/Fígado, pancreas/Pâncreas, corneas/Córneas, tecidos/Tecidos (pele, ossos e valvas cardíacas)
  - `familiares` (`{ id, rotulo, naFrase }`):

  | id | rotulo | naFrase |
  |---|---|---|
  | conjuge | Cônjuge ou companheiro(a) | meu cônjuge ou companheiro(a) |
  | mae | Mãe | minha mãe |
  | pai | Pai | meu pai |
  | filhos | Filhos | meus filhos |
  | irmaos | Irmãos | meus irmãos |
  | avos | Avós | meus avós |
  | netos | Netos | meus netos |
  | toda-familia | Toda a minha família | toda a minha família |

  - `modelos`:
    - `declaracao: 'Eu, {nome}, CPF ou RG nº {linha}, declaro que é minha vontade doar, após a minha morte: {orgaos}.'`
    - `todos: 'todos os órgãos e tecidos'`
    - `pedido: 'Peço que esta vontade seja conhecida e respeitada por: {familiares}.'`
    - `familiaPadrao: 'minha família'`
  - `clausulas`:
    1. **Cláusula 1ª (Diagnóstico):** "A retirada de órgãos e tecidos só acontece depois de concluído o diagnóstico de morte encefálica exigido pela Resolução CFM nº 2.173/2017: dois exames clínicos feitos por médicos diferentes, que não fazem parte das equipes de transplante, teste de apneia e exame complementar."
    2. **Cláusula 2ª (Gratuidade e fila única):** "A doação é um ato voluntário, solidário e gratuito, destinado a pessoas inscritas na lista única do Sistema Nacional de Transplantes (SNT/SUS), com sigilo garantido por lei."
    3. **Cláusula 3ª (Cuidado com o corpo):** "O corpo é recomposto com cuidado depois da retirada e entregue à família, e o velório acontece normalmente."
  - `campos: ['Local e data']`, `assinaturas: ['Assinatura do(a) declarante', 'Familiar ciente / testemunha']`
  - `imprimir: 'Imprimir ou salvar em PDF'`, `imprimirBranco: 'Imprimir modelo em branco'`, `rotuloPrevia: 'Prévia do termo'`
  - `privacidade: 'O que você digitar fica só nesta tela: não é salvo nem enviado.'`
  - `celular: 'No celular, escolha “Salvar como PDF” na tela de impressão. Se abriu pelo WhatsApp, abra no navegador antes.'`

- [ ] **Step 2: Escrever o teste que falha** em `src/lib/termo.spec.ts`:

```ts
const base: DadosTermo = { nome: 'Maria Silva', todos: true, orgaos: [], familiares: [] }
it('juntarLista usa vírgula e "e"', () => {
  expect(juntarLista([])).toBe('')
  expect(juntarLista(['a'])).toBe('a')
  expect(juntarLista(['a', 'b'])).toBe('a e b')
  expect(juntarLista(['a', 'b', 'c'])).toBe('a, b e c')
})
it('modelo em branco: linha no nome e no CPF, órgãos para marcar à mão', () => {
  const d = montarTermo(null)
  expect(d.declaracao).toContain(`Eu, ${LINHA}, CPF ou RG nº ${LINHA}`)
  expect(d.declaracao).toContain('( ) Rins')
  expect(d.declaracao).toContain('( ) Tecidos (pele, ossos e valvas cardíacas)')
  expect(d.pedido).toContain(LINHA)
})
it('preenchido com "todos"', () => {
  const d = montarTermo(base)
  expect(d.declaracao).toContain('Eu, Maria Silva, CPF ou RG nº ' + LINHA)
  expect(d.declaracao).toContain('todos os órgãos e tecidos')
  expect(d.pedido).toContain('minha família')
})
it('órgãos escolhidos saem em minúsculas, na ordem do conteúdo', () => {
  const d = montarTermo({ ...base, todos: false, orgaos: ['corneas', 'rins'] })
  expect(d.declaracao).toContain('doar, após a minha morte: rins e córneas.')
})
it('"só os que eu marcar" sem nada marcado mostra a lista para marcar à mão', () => {
  const d = montarTermo({ ...base, todos: false, orgaos: [] })
  expect(d.declaracao).toContain('( ) Rins')
  expect(d.declaracao).not.toMatch(/morte: \./)
})
it('nome só com espaços vira linha', () => {
  expect(montarTermo({ ...base, nome: '   ' }).declaracao).toContain(`Eu, ${LINHA},`)
})
it('familiares: lista na frase, e "toda a minha família" vence', () => {
  expect(montarTermo({ ...base, familiares: ['pai', 'mae'] }).pedido).toContain('minha mãe e meu pai')
  expect(montarTermo({ ...base, familiares: ['pai', 'toda-familia'] }).pedido).toContain('por: toda a minha família.')
})
it('cabeçalho traz instituições, parceiro e "Modelo educativo"; nada fica com marcador {…}', () => {
  const d = montarTermo(base)
  expect(d.cabecalho).toContain('Universidade Federal da Paraíba')
  expect(d.cabecalho).toContain(equipe.parceiro)
  expect(d.cabecalho).toContain('Modelo educativo')
  for (const t of [d.cabecalho, d.titulo, d.baseLegal, d.declaracao, d.pedido, d.rodape]) expect(t).not.toMatch(/[{}]/)
})
```

- [ ] **Step 3: Rodar e confirmar que falha.** `npx vitest run src/lib/termo.spec.ts` deve dar FAIL (módulo inexistente).

- [ ] **Step 4: Implementar `juntarLista` e `montarTermo` em `src/lib/termo.ts`.**
  - Lista para marcar à mão: `termo.orgaos.map(o => '( ) ' + o.rotulo).join('  ')`.
  - Órgãos escolhidos: filtrar `termo.orgaos` pela seleção (para manter a ordem do conteúdo) e aplicar `toLocaleLowerCase('pt-BR')`.
  - Familiares: mesma lógica com `naFrase`. Vazio vira `familiaPadrao` (no modelo em branco, `LINHA`).
  - Cabeçalho: `[...equipe.instituicoes, 'em parceria com ' + equipe.parceiro, 'Modelo educativo'].join(' • ')`. `titulo` = `tituloDocumento`, `rodape` = `aviso`.

- [ ] **Step 5: Rodar os testes.** `npx vitest run src/lib/termo.spec.ts src/content/content.spec.ts` deve dar PASS.

- [ ] **Step 6: Commit.** `feat(termo): texto e montagem do termo de consentimento (modelo educativo)`

---

### Task 3: Componente do Termo + impressão

**Files:**
- Create: `src/components/sections/TermoConsentimento.tsx`
- Modify: `src/index.css` (regras de impressão)
- Test: `src/components/sections/TermoConsentimento.spec.tsx`

**Interfaces:**
- Consumes: `termo`, `montarTermo`, `LINHA`, `DadosTermo`, `DocumentoTermo` (Task 2)
- Produces: `export function TermoConsentimento(): JSX.Element` e `export function FolhaTermo({ doc }: { doc: DocumentoTermo }): JSX.Element`. A Task 6 monta `<TermoConsentimento />`.

- [ ] **Step 1: Escrever o teste que falha.** Configuração: `beforeEach(() => { window.print = vi.fn() })`.

```tsx
it('mostra o aviso de modelo educativo e os avisos de privacidade e de celular', () => {
  render(<TermoConsentimento />)
  // o aviso também sai no rodapé da folha (prévia e impressão); na tela ele é o role="note"
  expect(screen.getByRole('note')).toHaveTextContent(termo.aviso)
  expect(screen.getByText(termo.privacidade)).toBeInTheDocument()
  expect(screen.getByText(termo.celular)).toBeInTheDocument()
})
it('não tem campo de CPF/RG; todo campo tem rótulo', () => {
  render(<TermoConsentimento />)
  expect(screen.queryByLabelText(/cpf|rg/i)).toBeNull()
  expect(screen.getByLabelText(termo.rotuloNome)).toBeInTheDocument()
  expect(screen.getByRole('group', { name: termo.rotuloOrgaos })).toBeInTheDocument()
  expect(screen.getByRole('group', { name: termo.rotuloFamiliares })).toBeInTheDocument()
})
it('o nome digitado aparece na prévia', async () => {
  const user = userEvent.setup()
  render(<TermoConsentimento />)
  await user.type(screen.getByLabelText(termo.rotuloNome), 'Maria Silva')
  expect(within(screen.getByRole('region', { name: termo.rotuloPrevia })).getByText(/Maria Silva/)).toBeInTheDocument()
})
it('"Só os que eu marcar" mostra as caixas, e as marcadas aparecem na prévia', async () => {
  const user = userEvent.setup()
  render(<TermoConsentimento />)
  expect(screen.queryByRole('checkbox', { name: 'Rins' })).toBeNull()
  await user.click(screen.getByRole('radio', { name: termo.opcaoAlguns }))
  await user.click(screen.getByRole('checkbox', { name: 'Rins' }))
  await user.click(screen.getByRole('checkbox', { name: 'Córneas' }))
  expect(within(screen.getByRole('region', { name: termo.rotuloPrevia })).getByText(/rins e córneas/)).toBeInTheDocument()
})
it('"Imprimir ou salvar em PDF" imprime com os dados', async () => {
  const user = userEvent.setup()
  let impresso = ''
  window.print = vi.fn(() => { impresso = document.getElementById('termo-impressao')!.textContent ?? '' })
  render(<TermoConsentimento />)
  await user.type(screen.getByLabelText(termo.rotuloNome), 'Maria Silva')
  await user.click(screen.getByRole('button', { name: termo.imprimir }))
  expect(window.print).toHaveBeenCalledOnce()
  expect(impresso).toContain('Maria Silva')
})
it('modelo em branco não leva o nome digitado; depois de imprimir volta aos dados', async () => {
  const user = userEvent.setup()
  let impresso = ''
  window.print = vi.fn(() => { impresso = document.getElementById('termo-impressao')!.textContent ?? '' })
  render(<TermoConsentimento />)
  await user.type(screen.getByLabelText(termo.rotuloNome), 'Maria Silva')
  await user.click(screen.getByRole('button', { name: termo.imprimirBranco }))
  expect(impresso).not.toContain('Maria Silva')
  expect(impresso).toContain(LINHA)
  act(() => { window.dispatchEvent(new Event('afterprint')) })
  expect(document.getElementById('termo-impressao')!.textContent).toContain('Maria Silva')
})
it('nada é gravado no navegador', async () => {
  const user = userEvent.setup()
  const grava = vi.spyOn(Storage.prototype, 'setItem')
  render(<TermoConsentimento />)
  await user.type(screen.getByLabelText(termo.rotuloNome), 'Maria')
  await user.click(screen.getByRole('radio', { name: termo.opcaoAlguns }))
  expect(grava).not.toHaveBeenCalled()
  grava.mockRestore()
})
```

- [ ] **Step 2: Rodar e confirmar que falha.** `npx vitest run src/components/sections/TermoConsentimento.spec.tsx` deve dar FAIL.

- [ ] **Step 3: Implementar `TermoConsentimento` e `FolhaTermo`.**
  - **Na tela, em ordem:** `h3` com `termo.titulo`, o aviso em `<p role="note">` destacado, `termo.intro`, o formulário, a prévia, os 2 botões e os avisos de privacidade e de celular.
  - **Estado local:** `nome`, `todos` (começa `true`), `orgaos`, `familiares` e `modo: 'preenchido' | 'branco'`.
  - **Formulário:**
    - `input` de nome com `<label>`;
    - `fieldset`/`legend` com 2 rádios (`opcaoTodos`, `opcaoAlguns`), e as caixas de órgãos só aparecem quando `!todos`;
    - `fieldset` de familiares com caixas.
    - Alvos de pelo menos 44px.
  - **Prévia:** `role="region"` com `aria-label={termo.rotuloPrevia}`, `max-h-[32rem] overflow-y-auto`, mostrando `<FolhaTermo doc={montarTermo(dados)} />`.
  - **Folha de impressão:** `createPortal(<div id="termo-impressao"><FolhaTermo doc={montarTermo(modo === 'branco' ? null : dados)} /></div>, document.body)`.
  - **Botões:** `imprimir(m)` faz `flushSync(() => setModo(m))` e depois `window.print()`. Um `useEffect` registra `afterprint`, que volta para `'preenchido'`.
  - **`FolhaTermo`:** cabeçalho, título, base legal, declaração, pedido, cláusulas, linhas de `campos` e de `assinaturas` (cada linha de assinatura é uma borda superior com o rótulo embaixo, como no site dos alunos) e o rodapé. Usar `break-words` nos textos para nome longo.

- [ ] **Step 4: Regras de impressão em `src/index.css`:**

```css
#termo-impressao { display: none; }
@media print {
  @page { size: A4; margin: 18mm; }
  body > *:not(#termo-impressao) { display: none !important; }
  #termo-impressao { display: block; color: #000; font-size: 11pt; }
}
```

- [ ] **Step 5: Rodar os testes.** `npx vitest run src/components/sections/TermoConsentimento.spec.tsx` deve dar PASS.

- [ ] **Step 6: Commit.** `feat(termo): formulário, prévia e impressão do termo (sem CPF, sem salvar dados)`

---

### Task 4: Seção Transplantes + hero e menu começando por transplante

**Files:**
- Create: `src/content/transplantes.ts`, `src/components/sections/Transplantes.tsx`
- Modify:
  - `src/content/doacao.ts` (sai `orgaos`/`tecidos`/`ItemDoavel`)
  - `src/components/sections/Doacao.tsx` (sai a grade)
  - `src/content/site.ts` (hero, menu, `descricao`)
  - `index.html` (meta `description` e texto do aviso sem JS)
  - `src/App.tsx`
  - `src/components/hero/Hero.spec.tsx`
- Test: `src/components/sections/Transplantes.spec.tsx`, `src/App.spec.tsx`

**Interfaces:**
- Consumes: `numeros.hero.ateOitoVidas`; `Contador`, `LinhaFonte` (`ui/Contador`)
- Produces: `export type ItemDoavel` (movido para `transplantes.ts`), `export const transplantes`, `export function Transplantes()`, seção `id="transplantes"`

- [ ] **Step 1: Escrever os testes que falham.**
  - `Transplantes.spec.tsx`:
    - existe o `h2` "O que é um transplante" dentro de `section#transplantes`;
    - aparecem "Rins" e "Córneas";
    - existe o `h3` "Vidas transformadas";
    - o número 8 aparece com fonte contendo "ABTO";
    - há links para `#relatos` e `#rim`.
  - Em `Hero.spec.tsx`, trocar a asserção do link secundário para `{ name: 'O que é um transplante' }` → `'#transplantes'` e acrescentar `expect(within(screen.getByRole('heading', { level: 1 }).closest('section')!).queryByText(/morte encefálica/i)).toBeNull()`.
  - Em `App.spec.tsx`, acrescentar:

```tsx
it('todo link interno aponta para um elemento que existe', () => {
  const { container } = render(<App />)
  const alvos = new Set([...container.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href')!).filter((h) => h.length > 1))
  for (const h of alvos) expect(document.getElementById(h.slice(1)), h).not.toBeNull()
})
```

- [ ] **Step 2: Rodar e confirmar que falha.** `npx vitest run src/components/sections/Transplantes.spec.tsx src/components/hero/Hero.spec.tsx src/App.spec.tsx` deve dar FAIL.

- [ ] **Step 3: Escrever `transplantes.ts`.**
  - `eyebrow: 'Comece por aqui'`, `titulo: 'O que é um transplante'`
  - `intro: 'Transplante é a cirurgia que troca um órgão ou tecido doente por um saudável, vindo de um doador. Para muitas doenças graves, é o tratamento que devolve saúde e tempo de vida.'`
  - `podeTitulo: 'O que pode ser transplantado'`
  - `orgaosTitulo`, `orgaos`, `tecidosTitulo` e `tecidos` movidos **sem mudança** de `doacao.ts`
  - `vidas`:
    - `titulo: 'Vidas transformadas'`
    - `intro: 'Um transplante muda a rotina de quem recebe e de toda a família.'`
    - `cartoes` (`Bloco[]`):
      - sair-dialise · "Sair da diálise" · "Com um rim novo, muitas pessoas deixam as sessões de diálise e ganham tempo livre."
      - voltar-enxergar · "Voltar a enxergar" · "Uma córnea doada pode devolver a visão a quem a perdeu."
      - voltar-rotina · "Voltar à rotina" · "Trabalhar, estudar, viajar e cuidar da família voltam a fazer parte do dia a dia."
    - `destaque: numeros.hero.ateOitoVidas`
    - `historias: { rotulo: 'Conheça histórias de quem passou por isso', href: '#relatos' }`
    - `equilibrio: { texto: 'O transplante também exige remédios e acompanhamento por toda a vida.', link: { rotulo: 'Compare com a diálise', href: '#rim' } }`

- [ ] **Step 4: Implementar `Transplantes`.**
  - `<Section id="transplantes" … tom="cinza">`.
  - Mover para cá a `Grade` e os ícones de itens de `Doacao.tsx` (`Doacao` fica só com os blocos).
  - Bloco "Vidas transformadas": `h3`, os 3 cartões com ícone lucide, um cartão de número com `Contador`/`LinhaFonte` e os dois links.
  - Montar em `App.tsx` entre `<Hero />` e `<Numeros />`.

- [ ] **Step 5: Ajustar hero, menu e meta.**
  - `site.hero.subtitulo`: `['Informação ética e acessível sobre transplante e doação de órgãos —', 'para você decidir com calma e contar sua vontade a quem você ama.']`.
  - `site.hero.secundario`: `{ rotulo: 'O que é um transplante', href: '#transplantes' }`.
  - `site.menu.links`: `Transplantes #transplantes`, `Morte encefálica #morte-encefalica`, `Doação #doacao`, `Família #familia`, `Mitos #mitos`, `Quiz #quiz` (sai Rim).
  - `site.descricao`: "Site educativo sobre transplante, doação de órgãos e morte encefálica, com foco no rim, feito por acadêmicos de Medicina da UFPB com a SBN – Regional Paraíba."
  - Em `index.html`, a meta `description` e o parágrafo do aviso sem JS passam a começar por "transplante e doação de órgãos". `indexHtml.spec.ts` não verifica esse texto.

- [ ] **Step 6: Rodar os testes.** `npx vitest run` deve dar PASS em tudo.

- [ ] **Step 7: Commit.** `feat(secoes): transplantes primeiro, com vidas transformadas`

---

### Task 5: "Quando um órgão pode ser doado?"

**Files:**
- Create: `src/content/quandoDoar.ts`, `src/components/sections/QuandoDoar.tsx`
- Modify:
  - `src/content/morteEncefalica.ts` (`eyebrow`/`titulo` → `subtitulo: 'O que é morte encefálica'`)
  - `src/components/sections/MorteEncefalica.tsx`
  - `src/content/diagnostico.ts` (`titulo: 'Como a morte é confirmada'`)
  - `src/content/doacao.ts` (sai o bloco `doacao-em-vida`)
  - `src/content/site.ts` (menu)
  - `src/App.tsx`
- Test: `src/components/sections/QuandoDoar.spec.tsx`. `MorteEncefalica.spec.tsx` continua passando.

**Interfaces:**
- Produces:
  - `export function QuandoDoar()`, seção `id="quando-doar"`
  - `MorteEncefalica()` passa a devolver um bloco (`<div>`), não mais uma `<Section>`. O título dela vira `h3`, e "Compare três situações" e "Por que o coração ainda bate?" viram `h4`.

- [ ] **Step 1: Escrever o teste que falha** em `QuandoDoar.spec.tsx`:
  - `section#quando-doar` tem o `h2` "Quando um órgão pode ser doado?".
  - O primeiro bloco depois da introdução tem o título "Os órgãos só são retirados depois que a morte é confirmada" e o texto "Lei 9.434/1997, art. 3º". A ordem é verificada assim: `garantia.compareDocumentPosition(situacoes) & Node.DOCUMENT_POSITION_FOLLOWING`.
  - Aparecem os 3 títulos: "Em vida", "Depois da morte encefálica" e "Depois que o coração para".
  - Existe o link "Veja como a morte é confirmada" → `#diagnostico`.
  - Existem `getByRole('heading', { level: 3, name: 'O que é morte encefálica' })` e `getByRole('heading', { level: 4, name: 'Por que o coração ainda bate?' })`.

- [ ] **Step 2: Rodar e confirmar que falha.** `npx vitest run src/components/sections/QuandoDoar.spec.tsx` deve dar FAIL.

- [ ] **Step 3: Escrever `quandoDoar.ts`.**
  - `eyebrow: 'Entenda'`, `titulo: 'Quando um órgão pode ser doado?'`
  - `intro: 'Em duas situações: em vida, quando uma pessoa saudável decide doar, ou depois que a morte é confirmada por médicos, seguindo regras nacionais.'`
  - `garantia`:
    - `titulo: 'Os órgãos só são retirados depois que a morte é confirmada'`
    - `texto: 'Na doação depois da morte, a lei exige que a morte seja confirmada antes (Lei 9.434/1997, art. 3º). Os médicos que fazem o diagnóstico não fazem parte da equipe de transplante. A família é informada em cada etapa e pode chamar um médico de sua confiança.'`
    - `link: { rotulo: 'Veja como a morte é confirmada', href: '#diagnostico' }`
  - `situacoes` (`Bloco[]`):
    - `em-vida` · "Em vida" · texto movido **sem mudança** do bloco `doacao-em-vida` de `doacao.ts`
    - `apos-morte-encefalica` · "Depois da morte encefálica" · "Quando todo o encéfalo para de forma definitiva, a pessoa morreu, mesmo que o coração ainda bata com a ajuda de aparelhos. É nessa situação que órgãos como rins, fígado e coração podem ser doados."
    - `apos-parada-cardiaca` · "Depois que o coração para" · "Quando a morte acontece pela parada do coração, alguns tecidos, como as córneas, ainda podem ser doados."

- [ ] **Step 4: Implementar `QuandoDoar`.**
  - `<Section id="quando-doar" … tom="cinza">`.
  - A garantia vem num cartão escuro em destaque (`bg-ink text-white`, ícone `ShieldCheck`), seguida da grade com 3 cartões e de `<MorteEncefalica />`.
  - Em `MorteEncefalica.tsx`, trocar `<Section>` por um `<div className="mt-16">` com `h3` (`m.subtitulo`), intro e pontos, e descer os títulos internos para `h4`.
  - `App.tsx`: `<MorteEncefalica />` vira `<QuandoDoar />`.
  - Menu: `{ rotulo: 'Quando doar', href: '#quando-doar' }` no lugar de "Morte encefálica".

- [ ] **Step 5: Rodar os testes.** `npx vitest run` deve dar PASS em tudo. O teste de links internos da Task 4 pega qualquer `#morte-encefalica` que tenha sobrado.

- [ ] **Step 6: Commit.** `feat(secoes): "Quando um órgão pode ser doado?" no lugar de morte encefálica`

---

### Task 6: "Como funciona no Brasil e como ser doador" + AEDO + ordem final

**Files:**
- Create: `src/content/comoSerDoador.ts`, `src/components/sections/ComoSerDoador.tsx`
- Delete: `src/content/doacao.ts`, `src/components/sections/Doacao.tsx`
- Modify: `src/content/familia.ts` (sai `aedo`), `src/components/sections/Familia.tsx`, `src/content/site.ts` (menu), `src/App.tsx`
- Test: `src/components/sections/ComoSerDoador.spec.tsx`, `src/components/sections/Familia.spec.tsx` (novo), `src/App.spec.tsx`

**Interfaces:**
- Consumes: `TermoConsentimento` (Task 3)
- Produces: `export function ComoSerDoador()`, seção `id="como-ser-doador"`

- [ ] **Step 1: Escrever os testes que falham.**
  - `ComoSerDoador.spec.tsx`:
    - `section#como-ser-doador` tem o `h2` "Como funciona no Brasil e como ser doador";
    - aparecem os 6 títulos de bloco (abaixo);
    - o texto contém "Lei 10.211/2001";
    - a lista ordenada "Como ser doador" tem 3 itens;
    - existe o link "Montar minha mensagem" → `#familia`;
    - existe o link "Conhecer a AEDO" → `https://www.aedo.org.br`, com `target="_blank"`;
    - existe o heading `termo.titulo`.
  - `Familia.spec.tsx`: `queryByRole('heading', { name: /AEDO/ })` é `null`, e o heading "Não doar também é uma escolha legítima" existe.
  - Em `App.spec.tsx`:

```tsx
it('as seções aparecem na ordem nova', () => {
  const { container } = render(<App />)
  const ordem = ['transplantes', 'numeros', 'quando-doar', 'diagnostico', 'como-ser-doador', 'rim', 'familia', 'relatos', 'mitos', 'quiz', 'quem-somos']
  const ids = [...container.querySelectorAll('main section[id]')].map((s) => s.id).filter((id) => ordem.includes(id))
  expect(ids).toEqual(ordem)
})
```

- [ ] **Step 2: Rodar e confirmar que falha.** `npx vitest run src/components/sections/ComoSerDoador.spec.tsx src/components/sections/Familia.spec.tsx src/App.spec.tsx` deve dar FAIL.

- [ ] **Step 3: Escrever `comoSerDoador.ts`.**
  - `eyebrow: 'No Brasil'`, `titulo: 'Como funciona no Brasil e como ser doador'`
  - `intro: 'O Brasil tem um dos maiores sistemas públicos de transplante do mundo. Pelo SUS, o processo é gratuito e segue regras claras.'`
  - `comoFuncionaTitulo: 'Como funciona'`
  - `blocos` (`Bloco[]`):
    - `snt-sus` · "Público e gratuito" · "O Sistema Nacional de Transplantes (SNT), do SUS, coordena a doação e a distribuição dos órgãos no país. Exames, cirurgia e remédios depois do transplante são pagos pelo SUS."
    - `fila-unica` · "Fila única" · o texto atual + " Os critérios são técnicos e podem ser auditados."
    - `quem-autoriza` · "Quem autoriza" · "Depois da morte, a doação só acontece com autorização da família: cônjuge, companheiro(a) ou parente maior de idade até o 2º grau (pais, filhos, irmãos, avós ou netos), com 2 testemunhas. Desde 2001, anotações no RG ou na CNH não valem mais. (Lei 9.434/1997, art. 4º, com a redação da Lei 10.211/2001; Decreto 9.175/2017, art. 20)"
    - `sigilo`, `cuidado-corpo` e `sem-custo`: movidos **sem mudança** de `doacao.ts`
  - `passosTitulo: 'Como ser doador'`
  - `passos` (`Bloco & { link?: Link }`):
    - `decida` · "Decida com calma" · "Informe-se e pense no que faz sentido para você. Não doar também é uma escolha legítima."
    - `conte` · "Conte à sua família" · "É a família que autoriza a doação. Quando ela sabe o que você quer, a decisão fica mais leve." · `link: { rotulo: 'Montar minha mensagem', href: '#familia' }`
    - `registre` · "Se quiser, registre sua vontade" · "A AEDO registra sua vontade em cartório, de graça. O termo abaixo é um modelo para imprimir e mostrar à família."
  - `aedo`: o objeto movido **sem mudança** de `familia.ts`.

- [ ] **Step 4: Implementar `ComoSerDoador`.**
  - `<Section id="como-ser-doador" … tom="cinza">`.
  - Grade de blocos: reaproveitar a marcação e os `ICONES_BLOCO` de `Doacao.tsx`, mais o ícone `Landmark` para `snt-sus`.
  - `<ol>` com os 3 passos numerados.
  - O cartão AEDO, com a marcação movida de `Familia.tsx`, fica ao lado de `<TermoConsentimento />` (`lg:grid-cols-[1fr_1.6fr]`).
  - Apagar `Doacao.tsx` e `doacao.ts`.
  - Em `Familia.tsx`, remover o cartão AEDO e deixar o `aside` "legítimo" ocupando a largura toda (sem `lg:grid-cols-2`).
  - Menu: `{ rotulo: 'Como ser doador', href: '#como-ser-doador' }` no lugar de "Doação".
  - `App.tsx`: `<Doacao />` vira `<ComoSerDoador />`, e o comentário passa a dizer "12 seções".

- [ ] **Step 5: Rodar os testes e checar os tipos.** `npx vitest run` e `npm run typecheck` devem dar PASS, sem erro de tipo.

- [ ] **Step 6: Commit.** `feat(secoes): como funciona no Brasil e como ser doador, com AEDO e termo`

---

### Task 7: Logos e dados pendentes dos alunos (só quando chegarem)

**Files:**
- Modify: `scripts/otimizar-imagens.mjs`, `src/content/logos.ts`, `src/content/equipe.ts`
- Create: `src/assets/logos/*`

- [ ] **Step 1: Preparar os logos.**
  - SVG: copiar para `src/assets/logos/`.
  - PNG ou JPG: colocar em `assets-originais/logos/`. No script, acrescentar um segundo laço que gera `src/assets/logos/<nome>.webp` com 80px de altura, sem recorte, qualidade 90 e preservando a transparência. Rodar `node scripts/otimizar-imagens.mjs`.
- [ ] **Step 2: Registrar os logos.** Importar cada arquivo em `logos.ts` (`{ id, src, alt: 'Logo da UFPB' … }`), na ordem: UFPB, CCM/Nefrologia, parceiro.
- [ ] **Step 3: Atualizar os dados da equipe.** Em `equipe.ts`: `parceiro` (se os alunos confirmarem "Sociedade Paraibana de Nefrologia" ou outro nome), `orientador` e a ordem e os papéis dos alunos, se mudarem.
  - O nome do parceiro também está fixo em `index.html` (meta `description`, linha 9), que não importa módulos: atualize à mão.
  - Com `orientador` preenchido, o teste "sem orientador confirmado, não mostra 'Orientação'" (`FaixaInstitucional.spec.tsx`) passa a falhar: troque-o por um teste que mostre "Orientação: {nome}".
  - Confira o `alt` de cada logo ("Logo da UFPB" etc.).
- [ ] **Step 4: Testar.** `npx vitest run` deve dar PASS (o teste de logos da Task 1 cobre o `alt`). `npm run check` deve dar `OK` e ficar abaixo de 6 MB.
- [ ] **Step 5: Commit.** `feat(layout): logos oficiais e dados da equipe confirmados`

---

### Task 8: Revisão de conteúdo, verificação e entrega

**Files:**
- Modify: `docs/REVISAO_CONTEUDO.md`

- [ ] **Step 1: Atualizar `REVISAO_CONTEUDO.md`.**
  - Acrescentar a seção "## 13. Ajustes do feedback — 02/12", no formato `- [ ] afirmação — fonte` / `Correção:`, com cada texto novo das Tasks 1–6:
    - os papéis da equipe;
    - a introdução e os cartões de Transplantes;
    - a garantia e as 3 situações;
    - os blocos `snt-sus`, `fila-unica` e `quem-autoriza` e os 3 passos;
    - as 3 cláusulas e a base legal do Termo;
    - a frase "um dos maiores sistemas públicos".
  - Marcar com ⚠ o cartão "Depois que o coração para".
  - Atualizar as seções 3–5, cujos títulos e arquivos mudaram.
- [ ] **Step 2: Rodar a verificação completa.** `npm test`, `npm run typecheck` e `npm run check` devem passar, e o último deve imprimir `OK: dist/index.html (… MB)`.
- [ ] **Step 3: Conferir no navegador** (`preview_start`, a partir de `.claude/launch.json` com `npm run dev`):
  - em 1440px, 1024px e 375px: faixa, menu, as seções novas na ordem e o Termo;
  - **em 1024px, o menu cabe numa linha.** Se não couber, aplicar `hidden xl:flex` nos `FontControls` do desktop. Se ainda não couber, trocar o rótulo para "Ser doador";
  - em 375px, a faixa fica fechada atrás de "Ver equipe";
  - a impressão: emular `print` (Playwright `browser_emulate_media`) ou abrir a visualização de impressão. Só a folha aparece, ela cabe em A4, e um nome longo quebra a linha;
  - zero erros no console.
- [ ] **Step 4: Gerar a entrega.** `npm run entrega` deve imprimir `OK: entrega/MaisVida.html (…)`.
- [ ] **Step 5: Commit.** `docs: revisão de conteúdo dos ajustes do feedback`
