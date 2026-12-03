# Mais Vida — Conteúdo do mais-vida-02 no visual do elio (design)

**Data:** 03/12/2026 · **Status:** aguardando aprovação (perguntas respondidas em 03/12) · **Base:** `docs/PLANO.md` e `2026-12-02-ajustes-feedback-alunos-design.md` (valem no que este documento não muda)

## 1. Por quê

Existem duas versões do site Mais Vida:

- **mais-vida-02** (`C:\Users\pedroribeiro\Documents\mais-vida-02`): site de 8 páginas com React Router, identidade verde-azulada, fonte Plus Jakarta Sans e vários recursos interativos.
- **elio** (este repositório): página única, num só `dist/index.html`, com a identidade coral, Inter, painéis do hero e fio pixelado.

Os alunos **gostaram mais do conteúdo do mais-vida-02 e do layout/design do elio**. O objetivo é juntar as duas coisas: todo o conteúdo do mais-vida-02, incluindo os recursos interativos (opção B, escolhida pelo usuário), refeito com o visual do elio.

## 2. Objetivos, não objetivos e antiobjetivos

**Objetivos**
- Cada texto, número, referência e recurso do mais-vida-02 aparece no elio, com o visual do elio.
- As seções seguem a ordem pedida pelo usuário: **Início → Transplantes → Transplante de rim → Processo de doação → Relatos → Dúvidas → Quiz → Sobre**.
- A entrega continua sendo um único `dist/index.html`, e `npm run check` passa.

**Não objetivos**
- Não vira site de várias páginas. Cada página do mais-vida-02 vira um bloco da página única, sem roteador.
- Não importa a identidade do mais-vida-02 (verde-azulado, Plus Jakarta Sans, Radix, cartões dele). Só o conteúdo e o comportamento.
- Não reescreve os textos. Eles vêm do mais-vida-02 **como estão**. A revisão clínica continua com os alunos (`PLANO.md` Q2).

**Antiobjetivos** (seria uma falha mesmo funcionando)
- O visual parecer uma colagem dos dois sites. Todo componente usa os tokens do elio (`src/index.css`: coral, violeta, lavanda, painel cinza, `--radius-card`), o `Section` dele, o `Reveal`, o botão de vidro e a tipografia.
- Um texto do mais-vida-02 ser parafraseado ou "melhorado" no caminho.
- Animações que ignoram `prefers-reduced-motion`, ou alvos de toque menores que 44px.
- O site enviar ou guardar qualquer dado digitado (gerador de mensagem, termo).

## 3. Restrições

- **Entrega:** arquivo único de até 6 MB (`scripts/check-build.mjs`). Hoje ele tem cerca de 0,85 MB. O mais-vida-02 inteiro, com docx e confete, cabe em cerca de 1,6 MB, então há folga.
- **Acessibilidade:** WCAG 2.1 AA e VLibras (já existe no `index.html` do elio).
- **Stack do elio:** Vite, React 19, TypeScript, Tailwind v4, Motion, Lenis, lucide-react e Inter. As dependências novas aceitas são só as que um recurso exige: `docx` (termo em .docx) e `canvas-confetti` (fim do quiz). Ficam de fora `react-router`, `radix-ui`, `clsx`, `tailwind-merge` e Plus Jakarta Sans.
- **Trabalho em andamento:** a branch `ajustes-feedback-alunos` tem mudanças não commitadas na faixa institucional e nos logos (`FaixaInstitucional.tsx`, `logos.ts`, `site.ts`, `src/assets/logos/`, `AnnouncementBar` removido). Elas são do elio e ficam.

## 4. Abordagens consideradas

| Abordagem | Resultado |
|---|---|
| **A.** Só os textos do mais-vida-02 nos componentes do elio, com os blocos sem equivalente em versão estática | Descartada pelo usuário: perde a interatividade de que os alunos gostaram |
| **B.** Todo o conteúdo e os recursos interativos, redesenhados no visual do elio | **Escolhida pelo usuário** |
| **C.** A, mais alguns recursos escolhidos | Descartada junto com A |

**Como portar (decisão do dev):** os arquivos de conteúdo do mais-vida-02 (`src/content/*.ts`) são copiados **quase literalmente**, mantendo as chaves em inglês. Isso evita erros de transcrição em centenas de frases. Os componentes do elio passam a ler esses arquivos. A lógica pura (`lib/`) e os testes dela vêm junto. Os componentes visuais do mais-vida-02 **não** são copiados: servem de referência de comportamento, e cada um é refeito com as peças do elio. Os conteúdos do elio que deixam de ser usados são apagados (ver §7).

## 5. Nova ordem da página

```
[faixa institucional]          ← do elio, fica como está (logos, instituições, equipe)
[menu fixo]  Transplantes · Rim · Processo de doação · Relatos · Dúvidas · Quiz · Sobre   [Fazer o quiz]
             + controles: tamanho do texto (do elio) e "Ouvir resumo" (novo)
<main>
  INÍCIO                #inicio
    Hero                       painéis do elio + textos do HERO do mais-vida-02
    O que é um transplante?    TransplantIntro          #o-que-e
    O cenário em números       ImpactStats              #numeros
    Funil da doação            DonationFunnel           #funil
    Recusa familiar            RefusalCallout
    O que muda depois          LifeImpact
    Vídeo-roteiro              StoryboardPlayer         #video-roteiro
  TRANSPLANTES          #transplantes
    O que pode ser doado       DonatableOrgans + constelação das 8 vidas
    Doador vivo × falecido     LivingVsDeceased
  TRANSPLANTE DE RIM    #rim
    Doença renal crônica       CkdExplainer + KidneyFilterAnimation
    Compatibilidade            Compatibility
    Hemodiálise × transplante  DialysisVsTransplant + WeekSchedule
  PROCESSO DE DOAÇÃO    #processo-doacao
    Quando um órgão pode ser doado?   #quando-doar
      DonationSafeguards → ConceptIntro (+ BrainActivityLines + tabela) → Prerequisites → ProtocolTimeline
    Como ser doador                    #como-ser-doador
      BrazilSystem (#como-funciona) → FamilyMessageGenerator → ConsentTermBuilder (#termo)
  RELATOS               #relatos     StoryGrid + GratitudeLetters
  DÚVIDAS               #duvidas     MythOrTruth + FaqSearch
  QUIZ                  #quiz        Quiz + QuizResult
  SOBRE                 #sobre       AboutIntro + TeamGrid + ValidationPlan + References
</main>
[rodapé]                       ← layout do elio, textos do mais-vida-02 (créditos, avisos, contatos)
```

**Por que esta divisão (decisão do dev):**
- O usuário listou 8 blocos, e o mais-vida-02 tem 8 páginas. A diferença é que "Transplantes" se divide em dois, Transplantes e Transplante de rim, enquanto "Quando doar" e "Como ser doador" se juntam em "Processo de doação".
- O Início mantém a ordem da página inicial do mais-vida-02. Assim, "O que é um transplante?" continua **antes** dos números, como os alunos pediram no feedback anterior (P4).
- A constelação das 8 vidas era a ilustração do hero no mais-vida-02. O hero do elio já tem os três painéis, então ela vai para "O que pode ser doado", onde ilustra o mesmo ponto: um doador, até 8 pessoas.
- **Ficam de fora**, porque só fazem sentido com várias páginas: `JourneyCards` (a trilha de 7 passos, que repete o menu), `NextStep`, `PageHeader`, "Etapa N de 8", `PageTransition`, `RouteFocusManager`, `NotFoundPage` e o aviso de 6 segundos do arquivo único do mais-vida-02. O elio já tem `index.html` próprio.
- **Cabeçalho de cada bloco:** cada um dos 8 blocos abre com o eyebrow e o título do elio (`Section`). O título e a descrição vêm de `navigation.ts` do mais-vida-02 (`label`/`title` e `description`). As subseções dentro de um bloco usam um título h3 no mesmo estilo.
- **Atalhos de Como ser doador:** `DONOR_PAGE_SHORTCUTS` ("Como funciona no Brasil", "Termo de consentimento") aparecem no topo da subseção, como botões secundários do elio.

## 6. Cada parte em detalhe

Regra geral: **o comportamento** é o do componente do mais-vida-02 (o que mostra, o que reage a clique e teclado, o que lê em voz alta) e **a aparência** é a do elio. A coluna "Visual no elio" diz com quais peças do elio cada parte é montada.

### 6.1 Global

| Peça | Comportamento (mais-vida-02) | Visual no elio |
|---|---|---|
| Faixa institucional | `InstitutionalStrip` + `CreatorsStrip` | A `FaixaInstitucional` do elio já mostra logos, instituições e equipe e substitui as duas. O nome do parceiro segue a resposta da §8, pergunta 4, e é o mesmo em todo o site (faixa, rodapé, Sobre, "Ouvir resumo"). |
| Menu | 8 itens | `Nav` do elio com 7 links: Transplantes, Rim, Processo de doação, Relatos, Dúvidas, Quiz, Sobre. O CTA "Fazer o quiz" continua. O destaque da seção atual segue os 7 ids. **Precisa caber em 1024px** (commit `775ec12`). Se não couber, os rótulos encurtam ("Doação") ou o menu hambúrguer passa a valer até `xl`. |
| Ouvir resumo | `AccessibilityBar` + `useSpeech` (Web Speech API), `SITE_SUMMARY` | Botão "Ouvir resumo" ao lado de `FontControls`, no estilo deles. Sem `speechSynthesis`, o botão não aparece. |
| Botões "Ouvir" | `ListenButton` em várias seções (garantias, como funciona, termo, vídeo-roteiro) | Um `ListenButton` do elio: pílula pequena com ícone `Volume2`/`Square`. Só uma leitura por vez (provedor de fala único). |
| Tamanho do texto | `AccessibilityBar` | Continua o `FontControls` do elio. |
| VLibras | `VLibras.tsx` | Continua o script do `index.html` do elio. |
| Rodapé | `Footer` | `Footer` do elio, com créditos (`CREDITS`), avisos (`DISCLAIMERS.medical`, `privacy`) e as âncoras dos 8 blocos. O contato da Central Estadual de Transplantes da Paraíba continua, porque existe no rodapé do elio. |

### 6.2 Início

| Peça | Visual no elio |
|---|---|
| Hero | `Hero` do elio com os **3 painéis**, o fio pixelado e a entrada animada, tudo igual. Mudam os textos: título "Uma decisão em vida pode transformar até 8 vidas." (o destaque vai em coral), subtítulo do `HERO`, selo `HERO.badge`, os três números (`HERO.numbers`, com contagem animada do `useCountUp` do elio), botão principal "Começar" → `#transplantes` e botão "Ouvir" (lê `SITE_SUMMARY`). **Decisão do dev:** os painéis mantêm os dados de 2025 que já têm (6.697 transplantes de rim e 45% de recusa, RBT/ABTO 2025), com ano e fonte visíveis. Eles convivem com os números de 2024 do funil e com a chamada de recusa do mais-vida-02, que também mostram ano e fonte. Os dois estão certos e são de anos diferentes. A parte de `numeros.ts` usada pelos painéis (`numeros.hero`) e as fontes dela em `fontes.ts` passam para um arquivo `heroPaineis.ts`, e o resto de `numeros.ts` sai. |
| O que é um transplante? | `TRANSPLANT_INTRO`: introdução + 3 cartões (`rounded-card`, fundo lavanda ou painel, ícone lucide). O link vai para `#transplantes`. |
| O cenário em números | `IMPACT_SECTION` + `IMPACT_STATS` de `stats.ts`, com contadores animados e fonte e ano em cada número. Aparece como a faixa escura do mais-vida-02, em versão elio: fundo `ink` com número em coral-light, ou cartões claros se o contraste não fechar AA. |
| E na Paraíba? (do elio) | O cartão "E na Paraíba?" de `numeros.ts` fica logo depois dos contadores, com o texto e a fonte que já tem. |
| Funil da doação | Barras horizontais animadas (largura = valor ÷ potenciais doadores), com rótulo e percentual calculados como em `FUNNEL_ITEMS`. As barras são coral ou violeta, e a escala e a fonte ficam embaixo. Sem animação quando há movimento reduzido. |
| Recusa familiar | Chamada em destaque com o texto de `REFUSAL_CALLOUT`. O botão "Avisar minha família" rola até o gerador de mensagem (`#como-ser-doador`). |
| O que muda depois | `LIFE_IMPACT`: 3 cartões antes/depois dos relatos `helena-costa`, `lucas-andrade` e `beatriz-oliveira`, com o aviso `DISCLAIMERS.storiesLabel`. O link vai para `#relatos`. |
| Vídeo-roteiro | `StoryboardPlayer`: 4 capítulos com legenda, barra de progresso por capítulo, play/pausa, anterior/próximo, narração opcional pela fala do navegador e nota do VLibras. Fica num painel grande `rounded-card` com fundo em gradiente menta→céu (o mesmo do painel da pessoa no hero). Os capítulos podem ser escolhidos pelo teclado. Com movimento reduzido, não avança sozinho. |

### 6.3 Transplantes

| Peça | Visual no elio |
|---|---|
| O que pode ser doado | `DonatableOrgans` + `organs.ts`: grade de órgãos e tecidos que se escolhem (detalhe do órgão selecionado). Os ícones (`OrganIcon` do mais-vida-02) são redesenhados no traço do elio. A grade atual de `Transplantes.tsx` serve de base. |
| Constelação das 8 vidas | `LivesConstellation`: 8 pessoas ao redor de um coração, ligadas por linhas que aparecem em sequência. Fica em versão elio, com o `PixelHeart` no centro e as linhas no estilo do fio pixelado. Tem rótulo acessível (`LIVES_CONSTELLATION.label`) e fica estática com movimento reduzido. |
| Doador vivo × falecido | `LivingVsDeceased`: alternância de duas opções (`SegmentedToggle`) que troca o painel. O toggle é refeito como pílulas do elio, com `role="tablist"` e teclado. |

### 6.4 Transplante de rim

| Peça | Visual no elio |
|---|---|
| Doença renal crônica | `CkdExplainer` + `KidneyFilterAnimation` (o rim filtrando o sangue, com estados "saudável" e "doente" que se alternam). Em SVG, nas cores do elio. Com movimento reduzido, mostra o estado final. |
| Tipos de diálise (do elio) | O bloco "Os tipos de diálise" (hemodiálise × peritoneal) de `rim.ts` fica logo depois da doença renal crônica, com o visual que já tem. |
| Compatibilidade | `Compatibility` (de `kidney.ts`), em cartões interativos do mesmo jeito que no mais-vida-02. |
| Hemodiálise × transplante | `DialysisVsTransplant` (comparativo equilibrado, com custos do transplante) + `WeekSchedule` (a semana de quem faz hemodiálise, com os dias de sessão marcados). Tabela ou cartões do elio. A semana vira uma grade de 7 colunas que rola na horizontal no celular. |
| De onde vieram os rins em 2025 (do elio) | O bloco de `rim.ts` (5.844 de doador falecido e 853 de doador vivo, RBT 2025) fecha o bloco do rim, com o visual que já tem. |

### 6.5 Processo de doação

Um bloco só (`#processo-doacao`), com duas subseções que têm âncora própria.

| Peça | Visual no elio |
|---|---|
| Garantias antes da doação | `DonationSafeguards` + "Ouvir garantias". Abre a subseção "Quando um órgão pode ser doado?" (o medo de "estar vivo e tirarem os órgãos" continua respondido logo no primeiro bloco). |
| Conceito | `ConceptIntro` + `BrainActivityLines` (traçados animados de atividade encefálica) + `ComparisonTable` (morte encefálica × coma × estado vegetativo). A tabela do elio em `MorteEncefalica.tsx` serve de base visual. |
| Por que o coração ainda bate? (do elio) | O bloco de `morteEncefalica.ts` fica logo depois da tabela comparativa. |
| Pré-requisitos e protocolo | `Prerequisites` + `ProtocolTimeline` (etapas do CFM de `protocol.ts`). A linha do tempo vertical do elio em `Diagnostico.tsx` serve de base visual. |
| A família acompanha cada etapa (do elio) | O cartão de `diagnostico.ts` fecha a subseção "Quando um órgão pode ser doado?". |
| Como funciona no Brasil | `BrazilSystem` + "Ouvir como funciona". |
| A conversa com a família (do elio) | O guia de `familia.ts` (como puxar o assunto, "não doar também é legítimo") vem antes do gerador de mensagem. O cartão "AEDO: registre sua vontade" (hoje em `comoSerDoador.ts`) **sai** (resposta do usuário). As citações da AEDO nos textos do mais-vida-02, se houver, ficam. |
| Mensagem para a família | `FamilyMessageGenerator` + `MessageCard`: escolher o destinatário, ver o texto, copiar e abrir no WhatsApp (`lib/whatsapp.ts`). O gerador atual do elio (`GeradorMensagem.tsx`) serve de base visual. |
| Termo | `ConsentTermBuilder` + `ConsentPreview` + `lib/consentTerm.ts` + `lib/consentDocx.ts`: o formulário do mais-vida-02, com prévia ao vivo, download .docx preenchido e download do modelo em branco. O `docx` é carregado com `import()` dinâmico. No arquivo único ele fica embutido de qualquer jeito, mas não pesa na abertura. Mais o "Ouvir termo" e o aviso `DISCLAIMERS.consentNotice`. **Inclui o campo "CPF ou RG", como no mais-vida-02** (resposta do usuário). Isso substitui o antiobjetivo "pedir CPF/RG na tela" do design de 02/12 e a decisão Q13 do `PLANO.md`. Continua valendo que nada é enviado nem guardado. |

### 6.6 Relatos, Dúvidas, Quiz e Sobre

| Peça | Visual no elio |
|---|---|
| Relatos | `StoryGrid` (relatos ilustrativos de `stories.ts`, com `StoryLabel` e filtros, se houver) + `GratitudeLetters` (cartas de gratidão). Usa os cartões de `Relatos.tsx` do elio. |
| Mito ou verdade | `MythOrTruth` (`myths.ts`). Usa os cartões que viram (`.flip`) do elio. |
| Perguntas frequentes | `FaqSearch` (busca com destaque do termo, `lib/faqSearch.ts` + `lib/highlight.ts`). Usa o acordeão de `Faq.tsx` do elio. |
| Quiz | `Quiz` + `QuizResult` (`quiz.ts`, 6 perguntas, explicação a cada resposta, confete no fim com `canvas-confetti` carregado com `import()`, sem confete com movimento reduzido). Usa o visual do `Quiz.tsx` do elio. |
| Sobre | `AboutIntro` (`ABOUT_TEXT`) + `TeamGrid` (**decisão do dev:** uma fonte única, o `equipe.ts` do elio, usada pela faixa e pelo Sobre; os papéis passam a ser os do `TEAM` do mais-vida-02, salvo o ajuste da §8, pergunta 2; o orientador continua e aparece no Sobre quando estiver preenchido) + `ValidationPlan` (`method.ts`, com o botão "Participar da avaliação" desativado enquanto `validationFormUrl` estiver vazio) + avaliação por estrelas do elio (`Avaliacao.tsx`, salva só no aparelho), logo depois do plano de validação + `References` (`references.ts`). Usa o visual de `QuemSomos.tsx` do elio. |

## 7. O que sai do elio e o que fica

O conteúdo do mais-vida-02 substitui o do elio **quando os dois tratam do mesmo assunto**. O que existe só no elio fica, salvo o cartão AEDO (resposta do usuário). Esses blocos estão marcados "(do elio)" no §6.

- **Saem:** os textos do elio que têm equivalente no mais-vida-02, que são `transplantes.ts`, `quandoDoar.ts`, `comoSerDoador.ts`, `relatos.ts`, `mitos.ts`, `faq.ts`, `quiz.ts`, `termo.ts`, `quemSomos.ts` e `referencias.ts`. Sai também o cartão AEDO. Nos arquivos que ficam em parte (`numeros.ts`, `rim.ts`, `morteEncefalica.ts`, `diagnostico.ts`, `familia.ts`), só fica o trecho de cada bloco "(do elio)". O resto sai. Quem implementa decide se esses trechos ficam onde estão ou passam para um arquivo `elio.ts`.
- **Seções** que viram os componentes novos: `Numeros`, `QuandoDoar`, `MorteEncefalica`, `Diagnostico`, `ComoSerDoador`, `Familia`, `GeradorMensagem`, `TermoConsentimento`, `Rim`, `Relatos`, `Mitos`, `Faq`, `Quiz` e `QuemSomos`. As partes visuais que servem de base (ver §6) podem ser reaproveitadas. `Avaliacao` fica como está.
- **Ficam:** `site.ts` (só os textos de interface do elio: menu, acessibilidade e faixa), `equipe.ts` e `logos.ts` (faixa e Sobre), `fontes.ts` (painéis do hero e blocos do elio), o hero e os painéis, `Section`, `Reveal`, `GlassButton`, `Chip`, `PixelHeart`, `Contador`, `useCountUp`, `useLenis` e o `index.css`.

## 8. Decisões do usuário (03/12/2026)

1. **CPF/RG no termo:** fica **igual ao mais-vida-02**. O campo entra na tela e no .docx (ver §6.5).
2. **Termos proibidos:** são **adaptados**, e a regra do `content.spec.ts` continua. São três:
   - "100%", em quatro textos: `brazil.ts`, `consent.ts`, `faq.ts` e `brainDeath.ts`;
   - "segurança absoluta", na introdução de `protocol.ts`;
   - "Protocolo CFM", no título de `protocol.ts`, em `quiz.ts` e no papel do Ryan.

   Só esses trechos mudam, com o mínimo de palavras possível. Por exemplo, "100% gratuito" vira "gratuito, pelo SUS" e "Protocolo CFM" vira "Resolução CFM nº 2.173/2017". Cada troca, com o antes e o depois, vai para `docs/REVISAO_CONTEUDO.md`.
3. **Conteúdo que só existe no elio:** fica, menos o cartão AEDO (ver §7).
4. **Nome do parceiro:** vale **"Sociedade Paraibana de Nefrologia"** no site todo: faixa, rodapé, Sobre, "Ouvir resumo", `site.descricao` e o `alt` do logo. O arquivo `sbn-pb.webp` continua. `equipe.parceiro` muda, e as mudanças não commitadas da faixa são ajustadas para esse nome.

## 9. Testes e verificação

- Os testes de lógica do mais-vida-02 (`format`, `faqSearch`, `highlight`, `quiz`, `consentTerm`, `whatsapp`, `download`) vêm junto, renomeados para `*.spec.ts` (padrão do elio em `vite.config.ts`).
- Cada componente novo ganha um teste de comportamento no estilo dos `*.spec.tsx` do elio. Os casos vêm dos testes do mais-vida-02 para o mesmo componente (`home.test.tsx`, `kidney.test.tsx`, `donor.test.tsx` etc.), sem as partes de rota.
- `content.spec.ts` (regras de conteúdo), `App.spec.tsx` (ordem dos blocos e âncoras do menu) e `indexHtml.spec.ts` são atualizados.
- `npm test`, `npm run typecheck` e `npm run check` passam.
- Verificação no navegador em 1440, 1024 e 375px: menu em 1024px, todos os recursos interativos, movimento reduzido, impressão desligada e download do .docx.
- **Decisão do dev:** os textos que o mais-vida-02 marca com `// REVISAR (feedback 2026-12)` (16 marcações em `home.ts`, `navigation.ts`, `site.ts`, `storyboard.ts`, `brainDeath.ts`, `faq.ts`, `myths.ts` e `organs.ts`) mantêm a marcação na cópia e entram numa seção nova de `docs/REVISAO_CONTEUDO.md`, porque ainda aguardam a equipe. Também entram as adaptações da §8, pergunta 2. O resto do conteúdo do mais-vida-02 é tratado como revisado.

## 10. Deixado para quem implementa

- O desenho de cada componente dentro das regras do §6: espaçamentos, qual cartão usar, ícones.
- Dividir os componentes grandes (`LivesConstellation`, `StoryboardPlayer`, `KidneyFilterAnimation`) em partes menores.
- Os nomes de arquivos e pastas das seções novas, desde que fiquem em `src/components/sections/` e os conteúdos em `src/content/`.
- A ordem das tarefas no plano.
