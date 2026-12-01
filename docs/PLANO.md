# Mais Vida — Plano do site

Site educativo sobre **morte encefálica, doação de órgãos e transplante renal (subtema)**, produzido por acadêmicos de Medicina da UFPB (Disciplina de Nefrologia) em associação com a SBN – Regional Paraíba.

**Prazo final:** 02/12/2026, 23:59.

O documento tem duas partes:
- **Parte A — Especificação:** o que foi decidido, sobre o design e o conteúdo.
- **Parte B — Plano de implementação:** como construir, em tarefas.

---

# PARTE A — Especificação

## A1. Decisões fechadas

| # | Tema | Decisão |
|---|------|---------|
| Q1 | Prazo | Entrega até 02/12/2026, 23:59 |
| Q2 | Autoria | Os alunos são donos do conteúdo clínico; o dev estrutura, adapta para linguagem leiga e implementa. Nada clínico entra sem revisão dos alunos e do professor. |
| Q3 | Público | Adulto leigo da comunidade paraibana, com atenção às famílias. PT-BR, frases curtas, sem jargão. |
| Q4 | Foco | Morte encefálica + doação de órgãos em geral; transplante renal como subtema. |
| Q5 | Ação principal | Conversar com a família sobre a própria vontade e informar o cidadão, sobretudo nas comunidades. A ação secundária é conhecer a AEDO. O site informa, não pressiona, e diz que **não doar também é legítimo**. |
| Q6 | Stack | React + Tailwind CSS, visual profissional e dinâmico, com bibliotecas de animação. |
| Q7 | Design | Segue o prompt base: página branca, Inter, coral, botão preto com anel de vidro, faixa de 3 painéis, entrada animada. Sem barra promocional, sem métricas falsas e sem vídeo no hero. |
| Q8 | Motivo visual | Fio pixelado contínuo que "liga pessoas" (vida que continua), **sem picos de ECG**. |
| Q9 | Imagens | Fotos de banco gratuito (Unsplash/Pexels) com pessoas brasileiras diversas. Nada de UTI, cirurgia ou órgãos realistas, nem pessoas geradas por IA. |
| Q10 | Acessibilidade | WCAG 2.1 AA + plugin oficial **VLibras** (gov.br). |
| Q11 | Métricas | Nenhuma. O site não vai ao ar publicamente. |
| Q12 | Protótipo Gemini | Reconstruir do zero; o "Mais Vida" do Gemini serve só de rascunho de conteúdo e estrutura, já com as correções. |
| Q13 | "Termo de Consentimento" | **Sai.** Entra uma seção explicando como a autorização acontece de verdade, e o site não coleta CPF nem outros dados. |
| Q14 | Relatos e avaliações | Ficam, aprimorados. |
| Q15 | Identidade | Nome "Mais Vida". Créditos completos: orientador, alunos, contato e data de revisão. |
| Q16 | Estrutura | Página única com 11 seções (ver A4). |
| Q17 | Interatividade | Ver A5. Cortados: leitura em voz alta, botão de alto contraste, "vídeo" simulado, formulário de cartas. |
| Q18 | Stack detalhada | Vite + React + TypeScript + Tailwind v4 + Motion + Lenis + lucide-react + Inter local. Textos em `src/content/`. |
| Q19 | Telas | Desktop/projetor **e** celular como prioridade igual. Abaixo de 1024px, os painéis do hero viram carrossel deslizável com pontos. |
| Q20 | Painéis do hero | (1) pessoa sorrindo sobre o gradiente menta→céu; (2) cartão de dados; (3) flor coral + cartão "recusa familiar" + cartão "até 8 vidas". Fotos aprovadas pelo usuário antes do download. |
| Q21 | Fluxo de conteúdo | O dev escreve tudo e gera `docs/REVISAO_CONTEUDO.md`; os alunos devolvem até **02/12, 14h**; correções aplicadas até 20h. |
| Q22 | Relatos e avaliações (como) | 6 relatos humanizados com aviso "histórias ilustrativas; nomes fictícios". Avaliação por estrelas funcional, salva localmente. Depoimentos rotulados "avaliação piloto". Cartão "Plano de validação". |
| Q23 | Logos | Os alunos enviam os logos oficiais com autorização. Se não chegarem até **02/12, 12h**, os créditos ficam só em texto, sem imitar brasões. |
| Q24 | Entregável | Este plano; a implementação começa com o ok do usuário. |
| Q25 | Distribuição | **Um único arquivo HTML** (`vite-plugin-singlefile`, a mesma técnica do projeto VorionCode, que já abriu no celular via WhatsApp). Link gratuito (Vercel/Netlify) + QR code **opcional**, como plano B, na conta do usuário. |
| Q26 | Paraíba | Cartão "E na Paraíba?" na seção de números, sem alarmismo. |
| Q27 | Parceiro | O nome usado é **"SBN – Regional Paraíba (SBN-PB)"**, salvo se os alunos ou o professor indicarem outro nome formal. |

## A2. Princípios de conteúdo (valem para todo texto)

1. **Informar, não convencer.**
   - Nenhum texto trata a recusa como erro ou "insegurança".
   - A seção Família diz explicitamente que não doar é uma escolha legítima.
2. **Precisão técnica:**
   - Escrever "encéfalo (cérebro + tronco)", não "cérebro".
   - Escrever "Resolução CFM nº 2.173/2017", não "Protocolo".
   - A prova cruzada usa o **soro**.
   - A observação mínima é de 24h **no mínimo** na encefalopatia hipóxico-isquêmica.
   - A cintilografia está entre os exames complementares aceitos.
3. **Sem absolutos:** nada de "segurança absoluta", "100%", "zero risco" ou "Documento Oficial".
4. **Toda estatística tem fonte e ano** (ex.: "RBT/ABTO, dez/2025").
5. **Comparações equilibradas.** O transplante tem benefícios **e** custos: imunossupressão para a vida toda, risco de rejeição e de infecção, duração limitada do enxerto, e nem todos são candidatos.
6. **Conteúdo ilustrativo é sinalizado.** Os relatos e a avaliação piloto trazem rótulo visível.
7. **Linguagem leiga.** Frases de até cerca de 20 palavras; termo técnico só com explicação entre parênteses na primeira ocorrência.

## A3. Design system (adaptado do prompt base)

**Tokens de cor** (definidos em `@theme` no `src/index.css`):

| Token | Valor | Uso |
|---|---|---|
| `page` | `#FEFEFE` | Fundo |
| `ink` | `#000000` | Texto principal e botão principal |
| `nav-ink` | `#3A3C40` | Links do menu |
| `muted` | `#5E6064` | Texto secundário (6,3:1 ✓) |
| `coral` | `#F8533F` | **Só decoração e preenchimentos** (fio pixelado, gráficos, ícones grandes). Não passa AA como cor de texto. |
| `coral-light` | `#FB7565` | Pontos da linha de base do fio |
| `coral-ink` | `#C8321F` | Texto coral sobre branco e fundo coral com texto branco (≥5,2:1 ✓). Barra de anúncio, links e destaques. |
| `violet` | `#7A5CF0` | Linhas de dados e medidor |
| `violet-text` | `#6A4CEB` | Texto do chip lavanda (4,7:1 ✓) |
| `lavender-1` → `lavender-2` | `#F1EDFE` → `#E8E2FD` | Chips |
| `panel` | `#EAEAEA` | Painel de dados, seções em cinza |
| `mint` → `sky` | `#D6F3E6` → `#DCEBFB` | Gradiente do painel 1 |

**Tipografia:**
- Inter Variable (`@fontsource-variable/inter`), pesos 400, 500 e 600.
- Títulos em 500, com `letter-spacing: -0.045em` no hero e `-0.03em` nas seções.
- Texto base de 18px (`html { font-size: 112.5% }`), ajustável por A-/A+.

**Escala do hero (desktop):**
- O hero usa a unidade `--u = min(100cqw/1514, max(100svh/1039, .68px))`, sobre uma prancheta de 1514×1039.
- As demais seções usam rem normal, com conteúdo de no máximo 1200px.
- **Abaixo de 1024px ou em retrato:** o hero passa a usar px reais e os painéis viram carrossel com `scroll-snap` e pontos.

**Componentes:**
- **Botão principal:** pílula preta dentro de um anel de vidro (branco translúcido, borda fina, sombra suave). No hover sobe 1px e a sombra aumenta.
- **Cartões:** raio de 16px.
- **Chips:** lavanda.
- **Pílula secundária:** cinza claro.

**Fio pixelado** (substitui o campo de batimentos do prompt):
- **Grade:** quadrados de 6,2u numa grade de 9,6u ao longo dos 1514u de largura. A linha de base fica 9u abaixo do centro do botão.
- **Forma da linha:**
  - onda suave de **amplitude 14u e comprimento de onda 470u**, desenhada como escada de pixels;
  - nas posições −462, −225, +231 e +468u a partir do centro há **4 "nós"**, cada um um coraçãozinho de pixels coral com a matriz abaixo. O desenho de cada nó é escolha livre do implementador.
- **Extremidades:** a linha afina para pontos esparsos e esmaece.
- **Animação:**
  - cada pixel tem `--t` igual à sua fração em x;
  - animação linear de 3,2s com atraso `calc(var(--t) * 3.2s)`;
  - um "brilho" percorre a linha da esquerda para a direita e os pixels assentam em 58% de opacidade.
- **Movimento reduzido:** fio estático, sem animação.

```
.XX.XX.
XXXXXXX
XXXXXXX
.XXXXX.
..XXX..
...X...
```

**Movimento** (Motion; tudo desligado com `prefers-reduced-motion`):
- **Entrada do hero:** sobem a barra, o logo, os links do menu (com 55ms de intervalo entre eles) e a pílula. Os títulos sobem por máscara, depois o subtítulo, depois o anel do botão. Por fim sobem os painéis, as linhas do gráfico se desenham, os pontos aparecem e o medidor abre do centro.
- **Seções:** aparecem conforme a rolagem (`Reveal`), com contadores numéricos.
- **Diagnóstico:** a linha do tempo se desenha conforme a rolagem.
- **Interações:**
  - cartões de mito que viram;
  - transições do quiz;
  - menu que encolhe após 80px de rolagem;
  - barra de progresso de leitura no topo.
- **Rolagem suave (Lenis):** desligada com movimento reduzido.

## A4. Mapa de seções e conteúdo

Os textos finais são escritos em `src/content/*.ts` e revisados pelos alunos.

### Barra de anúncio, menu e hero

- **Barra** (fundo `coral-ink`, texto branco): "Em 2025, 45% das famílias disseram não à doação. Conversar antes muda isso." Link **ENTENDA POR QUÊ** → `#familia`.
- **Menu:**
  - à esquerda, marca com coração pixelado + "Mais Vida";
  - links: Morte encefálica · Doação · Rim · Família · Mitos · Quiz;
  - pílula "Fazer o quiz";
  - no celular, menu hambúrguer.
- **Título** (2 linhas): "Doar órgãos começa / com uma conversa em família".
- **Subtítulo:** "Informação ética e acessível sobre morte encefálica, doação e transplante — / para você decidir com calma e contar sua vontade a quem você ama."
- **Botões:** principal **"Converse com sua família"** → `#familia`; link secundário "Entenda a morte encefálica" → `#morte-encefalica`.

**Painéis:**

| Painel | Conteúdo |
|---|---|
| 1 | Foto de pessoa sorrindo sobre o gradiente menta→céu, com o chip "Vida que continua". |
| 2 | Fundo `panel` + cartão branco. Título "Transplantes de rim em 2025" ›. Número **6.697** com chip lavanda "+5,9% vs 2024" e o texto "recorde no Brasil". Gráfico decorativo com linhas coral e violeta subindo, marcado `aria-hidden`, e legenda "Fonte: RBT/ABTO 2025". |
| 3 | Foto de flor coral. Cartão de vidro "Recusa familiar" **45%** com medidor violeta e o texto "quase metade das famílias disse não em 2025". Cartão branco com avatares: "Até 8 vidas" / "podem ser salvas por um único doador (ABTO)". |

### Seções do corpo da página

| # | id | Seção | Conteúdo-chave (fonte) | Componentes |
|---|---|---|---|---|
| 2 | `numeros` | Números que importam | **73.877** pessoas na fila por órgão ou córnea, das quais **38.925** aguardam rim (RBT/ABTO, dez/2025) · **6.697** transplantes de rim em 2025 · **45%** de recusa familiar em 2025 (4.200 de 9.261 entrevistas) · **173.408** pessoas em diálise (Censo SBN 2025). Cartão **"E na Paraíba?"**: 11,0 doadores por milhão (Brasil: 20,3), recusa de 49%, 8 transplantes renais em 2025, 132 pessoas na fila do rim. | Contadores, cartão PB |
| 3 | `morte-encefalica` | O que é morte encefálica | Parada completa e irreversível de todas as funções do encéfalo (cérebro + tronco); **é a morte**, médica e legalmente. Comparador entre morte encefálica, coma e estado vegetativo, com 4 critérios: o encéfalo funciona? respira sozinho? pode se recuperar? é morte? Destaque **"Por que o coração ainda bate?"**: com aparelhos, o coração pode bater por um tempo, mas o encéfalo parou de forma irreversível. | Comparador em abas |
| 4 | `diagnostico` | Como é feito o diagnóstico | Resolução CFM 2.173/2017, em 5 etapas: (1) pré-requisitos — causa conhecida e irreversível, sem fatores que confundam (ex.: sedativos), temperatura >35 °C, saturação >94%, pressão adequada; (2) observação mínima de 6h, ou mínimo de 24h após parada cardíaca ou falta de oxigênio; (3) dois exames clínicos por médicos diferentes e capacitados, nenhum da equipe de transplante (intervalo de 1h em quem tem mais de 2 anos, maior em bebês); (4) teste de apneia, feito uma vez; (5) exame complementar — angiografia, EEG, Doppler transcraniano ou cintilografia. Destaque: **a família é informada em cada etapa** e pode pedir um médico de confiança; a doação só é conversada depois do diagnóstico e da comunicação à família. | Linha do tempo que se desenha |
| 5 | `doacao` | Doação de órgãos | **O que pode ser doado:** órgãos (rins, fígado, coração, pulmões, pâncreas, intestino) e tecidos (córneas, pele, ossos, valvas cardíacas). **Quem autoriza:** cônjuge, companheiro(a) ou parente maior de idade até o 2º grau, com 2 testemunhas (Lei 9.434, art. 4º; Decreto 9.175/2017, art. 20). **Fila única** do Sistema Nacional de Transplantes: compatibilidade, gravidade e tempo de espera; ninguém compra nem escolhe lugar. **Sigilo** entre a família doadora e quem recebe. **O corpo é recomposto** e o velório é normal. **A família não paga nada.** **Em vida:** um rim, parte do fígado, parte do pulmão ou medula óssea, para cônjuge, companheiro(a) ou parentes até o 4º grau; para outras pessoas, só com autorização judicial. | Grade de cartões de órgãos com ícones, blocos explicativos |
| 6 | `rim` | Transplante renal | Doença renal crônica em linguagem simples; diálise (hemodiálise cerca de 4h, 3×/semana, ou diálise peritoneal em casa). **Tabela equilibrada** diálise × transplante: benefícios e custos dos dois lados. Compatibilidade: tipo sanguíneo (ABO), HLA e prova cruzada (com o soro). 2025: 853 transplantes com doador vivo e 5.844 com doador falecido (RBT/ABTO). | Tabela comparativa, cartões |
| 7 | `familia` | A conversa com a família | 4 dicas para puxar o assunto. **Gerador de mensagem** com 3 escolhas: "quero ser doador(a)", "ainda estou pensando", "não quero ser doador(a)". **AEDO:** gratuita, em aedo.org.br ou no app e-Notariado, com videoconferência com tabelião, revogável a qualquer momento, e **não substitui a família** (Provimento CNJ 164/2024). Caixa **"Não doar também é uma escolha legítima"**. Funil de 2024: 15.090 potenciais doadores → 8.915 entrevistas familiares → 4.083 recusas → 4.088 doadores efetivos (ABTO). | Gerador de mensagem, cartão AEDO, funil animado |
| 8 | `relatos` | Histórias que continuam | 6 relatos com o arco diagnóstico → espera → transplante → vida hoje: rim de doador falecido; rim entre irmãos; coração; fígado; córnea; e uma **família doadora** (anônima). Aviso visível: "Histórias ilustrativas, inspiradas em experiências reais; nomes fictícios." | Filtro por órgão, cartões com foto |
| 9 | `mitos` | Mitos & verdades + dúvidas | **8 cartões:** corpo deformado (mito); religiões (nuance: a maioria apoia, mas a decisão é pessoal); comprar órgão ou furar a fila (mito); médicos param de tratar (mito: a equipe que trata não é a do transplante); coma é o mesmo que morte encefálica (mito); é possível viver bem com um rim (verdade, com acompanhamento); o registro no RG basta (mito: a família decide, e a AEDO ajuda); idosos podem doar (verdade, avaliação caso a caso). **FAQ de 8 perguntas** com busca, incluindo perguntas da lista Medigence adaptadas ao SUS. | Cartões que viram com filtro, sanfona com busca |
| 10 | `quiz` | Teste seu conhecimento | 8 perguntas com 3 alternativas e explicação. Ao final: placar, mensagem por faixa, "Refazer" e "Converse com sua família". | Quiz |
| 11 | `quem-somos` | Quem somos | O projeto (UFPB · Disciplina de Nefrologia/CCM · SBN-PB); equipe com 6 alunos + professor orientador (a confirmar); avaliação piloto (estrelas + depoimentos rotulados); cartão **Plano de validação**: (1) conteúdo — juízes especialistas (nefrologistas, intensivistas, enfermeiros de OPO), instrumento IVCES, IVC ≥ 0,78; (2) semântica — público-alvo leigo; (3) ajustes. Lista de referências. | Avaliação, cartões, lista |
| — | — | Rodapé | Mais Vida · UFPB · SBN-PB · Central Estadual de Transplantes da Paraíba (SES-PB): (83) 3225-6409, transplante@ses.pb.gov.br · Disque Saúde 136 · "Conteúdo educativo; não substitui orientação profissional." · "Última revisão: 02/12/2026". | — |

## A5. Interatividade

- Quiz.
- Cartões de mito e verdade que viram, com filtro.
- FAQ em sanfona com busca que ignora acentos.
- Gerador de mensagem com os botões "Copiar" e "Abrir no WhatsApp" (`https://wa.me/?text=`).
- Comparador entre morte encefálica, coma e estado vegetativo.
- Filtro de relatos.
- Avaliação por estrelas, salva localmente.
- Controles A-/A+ de fonte (87,5%, 100%, 112,5% e 125%, salvo localmente).
- VLibras oficial.
- Menu móvel.
- Barra de progresso de leitura.

## A6. Referências conferidas

| Fonte | Endereço |
|---|---|
| Resolução CFM nº 2.173/2017 | https://sistemas.cfm.org.br/normas/arquivos/resolucoes/BR/2017/2173_2017.pdf |
| Lei 9.434/1997 (redação da Lei 10.211/2001) | https://www.planalto.gov.br/ccivil_03/leis/l9434.htm |
| Decreto 9.175/2017 | https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/decreto/d9175.htm |
| Provimento CNJ nº 164/2024 (AEDO) | https://cnbsp.org.br/2024/04/03/cnj-publica-provimento-que-institui-a-autorizacao-eletronica-de-doacao-de-orgaos-tecidos-e-partes-do-corpo-humano-aedo/ · www.aedo.org.br |
| ABTO, RBT 2025 | https://site.abto.org.br/wp-content/uploads/2026/05/RBT-2025-Populacao.pdf |
| ABTO, RBT 2024 | https://site.abto.org.br/wp-content/uploads/2025/05/rbt-n4-2024-populacao.pdf |
| ABTO News nº 9/2025 ("até 8 vidas") | https://site.abto.org.br/wp-content/uploads/2025/10/ABTO-News-N9_2025-setembro.pdf |
| Ministério da Saúde/SNT, tipos de doador | https://www.gov.br/saude/pt-br/composicao/saes/snt/tipos-de-doador |
| Ministério da Saúde/SNT, contatos | https://www.gov.br/saude/pt-br/composicao/saes/snt/contatos |
| SBN, Censo Brasileiro de Diálise 2025 | Citado pelos alunos em `docs/motivacao.md` |

## A7. Pendências com os alunos

| Item | Prazo |
|------|-------|
| Ok para trocar a identidade visual de verde-azulado para coral | Hoje |
| Nome do professor orientador e confirmação dos 6 nomes da equipe | 02/12, 12h |
| Logos oficiais da UFPB e da SBN-PB, com autorização de uso | 02/12, 12h (senão, créditos só em texto) |
| Confirmar "SBN – Regional Paraíba" como nome do parceiro | 02/12, 12h |
| Revisão de `docs/REVISAO_CONTEUDO.md` | 02/12, 14h |

## A8. Cronograma

| Quando | O quê |
|---|---|
| 01/12 (hoje) | Tarefas 1–5. Enviar `REVISAO_CONTEUDO.md` aos alunos. Enviar a lista de fotos ao usuário para aprovação. |
| 02/12, até 12h | Tarefas 6–9 |
| 02/12, 12h–14h | Tarefa 10 (imagens e logos) |
| 02/12, 14h–20h | Aplicar a revisão dos alunos |
| 02/12, 20h–23h | Tarefa 11 (QA, build final, teste no celular via WhatsApp) |
| 02/12, 23:59 | Entrega de `entrega/MaisVida.html` (+ link/QR opcional) |

---

# PARTE B — Plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Gerar um site de página única ("Mais Vida") que saia como um único `index.html` capaz de abrir offline no notebook e no celular, enviado pelo WhatsApp.

**Architecture:** SPA em React sem rotas. Cada seção é um componente que lê seus textos de `src/content/*.ts`, que são dados tipados. A lógica pura (busca, quiz, mensagem, formatação, armazenamento) fica em `src/lib/` com testes. O `vite-plugin-singlefile` embute JS, CSS, fontes e imagens num único HTML; o único recurso externo é o script do VLibras.

**Tech Stack:**
- Vite ^8.3.5, React ^19.3.1, TypeScript;
- Tailwind CSS ^4.3.4 (`@tailwindcss/vite`);
- motion ^14.9.1, lenis, lucide-react;
- @fontsource-variable/inter ^5.3.0;
- vite-plugin-singlefile ^2.3.4;
- vitest ^5.1.0 + jsdom + @testing-library/react, user-event e jest-dom;
- sharp, para otimizar as imagens.

As versões são as mesmas do projeto VorionCode, que já funciona nesta máquina.

**Spec:** Parte A deste documento (`docs/PLANO.md`).

## Global Constraints

- O build gera **apenas** `dist/index.html`, com no máximo **6 MB**. O único `<script src>` externo permitido é o de `https://vlibras.gov.br`.
- O site funciona via `file://`, sem servidor e sem internet (exceto o VLibras).
- O idioma é PT-BR (`<html lang="pt-BR">`). As cores e a tipografia são exatamente as de A3. O contraste é WCAG AA: `coral` nunca é usado como cor de texto.
- Todo texto vem de `src/content/`. Os componentes não têm texto clínico fixo no código.
- Frases proibidas em todo o conteúdo: "Documento Oficial", "segurança absoluta", "100%", "Protocolo CFM", "zero risco".
- Todo número exibido traz fonte e ano visíveis (no próprio cartão ou em legenda).
- Com `prefers-reduced-motion: reduce`: nenhuma animação de entrada, nenhum brilho percorrendo o fio, Lenis desligado e contadores já com o valor final.
- Sem rolagem horizontal em 320px de largura. Os alvos de toque têm pelo menos 44×44px.
- `localStorage` sempre passa por `lerLocal`/`gravarLocal`, que nunca lançam erro.
- Git local: um commit por tarefa, sem remoto.

## Review Focus

1. **Abrir o `.html` recebido pelo WhatsApp no celular (Android e iPhone):** o esperado é renderizar completo, com imagens e fontes. → Tarefa 1 (`check-build`) e Tarefa 11 (teste em aparelho real).
2. **Movimento reduzido ativado no sistema:** o conteúdo aparece completo, estático, com números finais. → Testes na Tarefa 4 (`useCountUp`) e na Tarefa 5 (Hero).
3. **`localStorage` bloqueado ou lançando erro** (modo privado, `file://` em alguns navegadores): fonte e avaliação funcionam em memória, sem quebrar. → Tarefa 3 (`storage`).
4. **Sala sem internet:** o VLibras falha em silêncio e o restante funciona. → Tarefa 1 (`check-build`: nada mais é externo) e Tarefa 11 (teste offline).
5. **Link de âncora com menu fixo e Lenis:** o título da seção não fica escondido atrás do menu, e abrir com `#familia` rola até lá. → Teste na Tarefa 4 (`Section` aplica `scroll-mt`).

---

### Task 1: Projeto, tooling, tokens e verificação do build

**Files:**
- Create:
  - `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `.gitignore`;
  - `src/main.tsx`, `src/App.tsx`, `src/index.css`, `src/test/setup.ts`;
  - `scripts/check-build.mjs`, `src/App.spec.tsx`.

**Interfaces:**
- Produces:
  - tokens Tailwind de A3 (`bg-page`, `text-ink`, `text-nav-ink`, `text-muted`, `bg-coral`, `text-coral-ink`, `bg-coral-ink`, `text-violet-text`, `bg-panel`, etc.);
  - scripts npm `dev`, `build`, `test` e `check` (`vite build && node scripts/check-build.mjs`);
  - `src/test/setup.ts` com jest-dom e um mock de `matchMedia` que aceita `reduce` via `globalThis.__REDUCED_MOTION__`.

- [ ] **Step 1:** `git init` e scaffold manual (sem template): instalar as dependências da Tech Stack. `vite.config.ts` usa `react()`, `tailwindcss()` e `viteSingleFile()`, com `test: { environment: 'jsdom', setupFiles: ['./src/test/setup.ts'], include: ['src/**/*.spec.{ts,tsx}'] }`.
- [ ] **Step 2:** `index.html` com `lang="pt-BR"`, `<title>Mais Vida</title>`, meta description, `<meta name="robots" content="noindex">`, a marcação oficial do VLibras (`div[vw]`) e o script `https://vlibras.gov.br/app/vlibras-plugin.js`. A inicialização chama `new window.VLibras.Widget('https://vlibras.gov.br/app')` dentro de `try` e só roda se `window.VLibras` existir.
- [ ] **Step 3:** `src/index.css` com `@import "tailwindcss"`, `@theme` com os tokens de A3, a fonte Inter, `html { font-size: 112.5% }` e `@media (prefers-reduced-motion: reduce)` zerando `animation` e `transition`.
- [ ] **Step 4:** Teste `App.spec.tsx` → `renderiza o título principal`, com `expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()`. Rodar `npm test`, que deve **falhar** (ainda não há h1). Implementar um `App` mínimo com o h1 do hero e rodar `npm test` de novo, que deve **passar**.
- [ ] **Step 5:** `scripts/check-build.mjs`. Ele falha (`exit 1`) se:
  - `dist/` contiver outro arquivo além de `index.html`;
  - o arquivo tiver mais de 6 MB;
  - existir `<script src=` ou `<link href=` que não comece com `https://vlibras.gov.br`;
  - existir `type="module" src=`.

  Rodar `npm run check`. O esperado é imprimir `OK: dist/index.html (<tamanho>)`.
- [ ] **Step 6:** Commit `chore: projeto Vite+React+Tailwind single-file`.

### Task 2: Conteúdo tipado e checklist de revisão

**Files:**
- Create:
  - `src/content/types.ts`;
  - `site.ts`, `numeros.ts`, `morteEncefalica.ts`, `diagnostico.ts`, `doacao.ts`, `rim.ts`, `familia.ts`, `relatos.ts`, `mitos.ts`, `faq.ts`, `quiz.ts`, `referencias.ts` (todos em `src/content/`);
  - `src/content/content.spec.ts`;
  - `docs/REVISAO_CONTEUDO.md`.

**Interfaces:**
- Produces (`src/content/types.ts`):
  ```ts
  export type Fonte = { rotulo: string; ano: number; url?: string }
  export type Numero = { id: string; valor: number; casas?: number; sufixo?: string; rotulo: string; fonte: Fonte }
  export type Etapa = { id: string; titulo: string; resumo: string; detalhes: string[] }
  export type Orgao = 'rim' | 'coracao' | 'figado' | 'cornea' | 'familia-doadora'
  export type Relato = { id: string; nome: string; idade: number; cidade: string; orgao: Orgao; titulo: string; paragrafos: string[]; foto?: string }
  export type Mito = { id: string; tipo: 'mito' | 'verdade'; afirmacao: string; explicacao: string }
  export type PerguntaFaq = { id: string; pergunta: string; resposta: string; tags?: string[] }
  export type PerguntaQuiz = { id: string; enunciado: string; opcoes: [string, string, string]; correta: 0 | 1 | 2; explicacao: string }
  export type Referencia = { id: string; texto: string; url?: string }
  ```
- Cada arquivo de seção exporta um objeto com nome igual ao arquivo (ex.: `export const diagnostico = { eyebrow, titulo, intro, etapas: Etapa[], destaqueFamilia }`), com o texto escrito a partir de A2 e A4.

- [ ] **Step 1:** Escrever `content.spec.ts` com 5 testes:
  - `quiz tem 8 perguntas e cada uma tem explicação`;
  - `mitos tem 8 itens com ao menos 2 verdades`;
  - `relatos tem 6 itens cobrindo os 5 órgãos`;
  - `nenhum texto contém frase proibida` (percorre recursivamente todos os exports e testa as 5 frases de Global Constraints, sem diferenciar maiúsculas);
  - `todo Numero tem fonte com ano >= 2024`.

  Rodar e confirmar que **falham** (módulos inexistentes).
- [ ] **Step 2:** Escrever todos os arquivos de conteúdo seguindo A2 e A4, com os números e fontes de A4 e A6. Rodar `npm test`, que deve **passar**.
- [ ] **Step 3:** Gerar `docs/REVISAO_CONTEUDO.md`:
  - organizado por seção;
  - cada afirmação clínica ou legal vira uma linha `- [ ] <afirmação> — fonte: <fonte>` seguida de `Correção:`;
  - no topo, instruções aos alunos e o prazo de 02/12, 14h.
- [ ] **Step 4:** Commit `feat(conteudo): textos tipados + checklist de revisão`.

### Task 3: Lógica pura (`src/lib`)

**Files:**
- Create: `src/lib/formatar.ts`, `src/lib/storage.ts`, `src/lib/busca.ts`, `src/lib/mensagem.ts`, `src/lib/quiz.ts` e um `*.spec.ts` para cada um.

**Interfaces:**
- Consumes: os tipos `PerguntaFaq` e `PerguntaQuiz` da Task 2.
- Produces:
  - `formatarNumero(n: number, casas = 0): string`, que usa `Intl.NumberFormat('pt-BR')`;
  - `lerLocal<T>(chave: string, padrao: T): T` e `gravarLocal<T>(chave: string, valor: T): void`;
  - `normalizar(t: string): string` e `filtrarFaq(itens: PerguntaFaq[], consulta: string): PerguntaFaq[]`;
  - `type Escolha = 'quero-doar' | 'pensando' | 'nao-quero'`, `montarMensagem(p: { nome?: string; destinatario: string; escolha: Escolha }): string` e `linkWhatsApp(texto: string): string`;
  - `contarAcertos(perguntas: PerguntaQuiz[], respostas: (number | null)[]): number` e `faixaResultado(acertos: number, total: number): { titulo: string; texto: string }`.

- [ ] **Step 1:** Escrever os testes que **falham**:
  - **formatar:** `formatarNumero(73877) === '73.877'` e `formatarNumero(11, 1) === '11,0'`.
  - **storage:** com `localStorage.getItem` e `setItem` lançando erro, `lerLocal('x', 1) === 1` e `gravarLocal` não lança. Com JSON inválido, devolve o padrão.
  - **busca:** `filtrarFaq(itens, 'orgao')` encontra o item com "órgão". Consulta `''` ou `'   '` devolve todos. Busca também em `tags`.
  - **mensagem:**
    - `montarMensagem({ nome: 'Ana', destinatario: 'mãe', escolha: 'quero-doar' })` contém `'Ana'`, `'mãe'` e `'doador'`;
    - a escolha `'nao-quero'` contém `'não quero ser doador'`;
    - a escolha `'pensando'` contém `'ainda estou pensando'`;
    - sem `nome`, começa com `'Oi,'`;
    - `linkWhatsApp('a b&c') === 'https://wa.me/?text=a%20b%26c'`.
  - **quiz:** `contarAcertos` ignora `null`. `faixaResultado(7, 8).titulo === 'Mandou bem!'` (≥80%), `faixaResultado(4, 8).titulo === 'Quase lá!'` (≥50%) e `faixaResultado(1, 8).titulo === 'Bora revisar?'`.
- [ ] **Step 2:** Implementar até passar (`npm test`). O texto das 3 mensagens vai em `src/content/familia.ts` (`modelosMensagem`), e `montarMensagem` só monta a partir desse texto.
- [ ] **Step 3:** Commit `feat(lib): utilitários testados`.

### Task 4: Casca do layout e primitivas

**Files:**
- Create em `src/components/ui/`: `Section.tsx`, `Reveal.tsx`, `GlassButton.tsx`, `Chip.tsx`.
- Create em `src/components/layout/`: `AnnouncementBar.tsx`, `Nav.tsx`, `ProgressBar.tsx`, `FontControls.tsx`, `Footer.tsx`.
- Create em `src/hooks/`: `useCountUp.ts`, `useLenis.ts`, `usePrefersReducedMotion.ts`.
- Testes: `src/components/ui/Section.spec.tsx`, `src/hooks/useCountUp.spec.ts`, `src/components/layout/FontControls.spec.tsx`.
- Modify: `src/App.tsx`.

**Interfaces:**
- Consumes: `lerLocal` e `gravarLocal` (Task 3); `site` (Task 2).
- Produces:
  - `<Section id: string; eyebrow: string; titulo: string; intro?: string; tom?: 'claro' | 'cinza'; children>`, que renderiza `<section id aria-labelledby>` com `scroll-mt-28`;
  - `<Reveal delay?: number; children>`, que é estático com movimento reduzido;
  - `<GlassButton href: string; children>`;
  - `<Chip children>`;
  - `useCountUp(alvo: number, ativo: boolean, duracaoMs = 1600): number`;
  - `usePrefersReducedMotion(): boolean`;
  - `useLenis(): void`.

- [ ] **Step 1:** Testes que **falham**:
  - `Section` renderiza um `region` com nome igual ao título e classe contendo `scroll-mt-`;
  - `useCountUp(6697, true)` com `__REDUCED_MOTION__ = true` devolve `6697` no primeiro render;
  - com `ativo = false` e movimento normal, devolve `0`;
  - `FontControls`: clicar em "Aumentar fonte" 3 vezes deixa `document.documentElement.style.fontSize === '125%'` e não passa disso; "Diminuir" para em `87.5%`.
- [ ] **Step 2:** Implementar.
  - **Nav:** fixa no topo; encolhe após 80px de rolagem; links de A4; menu móvel com `aria-expanded`; fecha ao escolher um link.
  - **Lenis:** só roda sem movimento reduzido; trata cliques em `a[href^="#"]` com `lenis.scrollTo(alvo, { offset: -96 })`.
  - **ProgressBar:** usa `useScroll` do Motion.
  - **Footer:** conteúdo de A4.
- [ ] **Step 3:** `npm test` deve **passar**. Verificar no `npm run dev`, em 1440px e 375px, que o menu e o menu móvel funcionam e que `#familia` rola com o título visível.
- [ ] **Step 4:** Commit `feat(layout): navegação, primitivas e acessibilidade`.

### Task 5: Hero (fio pixelado + faixa de painéis)

**Files:**
- Create em `src/components/hero/`: `Hero.tsx`, `PixelThread.tsx`, `pixelThreadGeometry.ts`, `PanelStrip.tsx`, `PersonPanel.tsx`, `DataPanel.tsx`, `FlowerPanel.tsx`.
- Testes: `src/components/hero/pixelThreadGeometry.spec.ts`, `src/components/hero/Hero.spec.tsx`.

**Interfaces:**
- Consumes: `GlassButton`, `Chip`, `usePrefersReducedMotion` (Task 4); `numeros` (Task 2).
- Produces:
  - `gerarPixels(largura = 1514): { x: number; y: number; t: number; tipo: 'linha' | 'base' | 'no' }[]`, em unidades de referência com origem no centro do botão;
  - `<Hero />`.

- [ ] **Step 1:** Testes que **falham**:
  - `gerarPixels()` gera `x` todos múltiplos de 9,6 (tolerância de 1e-6);
  - `t` fica entre 0 e 1 e é crescente em x;
  - existem exatamente 4 grupos `tipo === 'no'`, centrados perto de −462, −225, +231 e +468 (±10);
  - nenhum pixel `linha` tem `|y - 9| > 14 + 6.2`, ou seja, sem picos;
  - `Hero` renderiza o h1 com as 2 linhas de A4 e o link "Converse com sua família" com `href="#familia"`;
  - com movimento reduzido, nenhum elemento tem `data-animating="true"`.
- [ ] **Step 2:** Implementar a geometria (algoritmo de A3: onda, coraçõezinhos e afinamento nas pontas) e o `PixelThread` como SVG de `<rect>` com `style={{'--t': t}}` e a animação CSS de varredura de 3,2s.
- [ ] **Step 3:** Implementar o `Hero`: unidade `--u` em `container-type: inline-size`; timeline de entrada do Motion (A3); 3 painéis de A4 com placeholders em gradiente até a Task 10. Abaixo de 1024px: px reais, carrossel `snap-x` com pontos que acompanham o painel visível (IntersectionObserver).
- [ ] **Step 4:** `npm test` deve **passar**. Comparar no `npm run dev`, em 1440×900, com o checklist do prompt base: barra, menu, título em 2 linhas, subtítulo, botão com anel, fio de ponta a ponta com 4 nós e brilho percorrendo, e faixa de 3 painéis. Em 375px: carrossel deslizável sem rolagem horizontal na página.
- [ ] **Step 5:** Commit `feat(hero): fio pixelado e painéis`.

### Task 6: Números, Morte encefálica e Diagnóstico

**Files:**
- Create em `src/components/sections/`: `Numeros.tsx`, `MorteEncefalica.tsx`, `Diagnostico.tsx`.
- Teste: `src/components/sections/MorteEncefalica.spec.tsx`.

**Interfaces:**
- Consumes: `Section`, `Reveal`, `useCountUp` (Task 4); `formatarNumero` (Task 3); `numeros`, `morteEncefalica`, `diagnostico` (Task 2).

- [ ] **Step 1:** Teste que **falha**: no comparador, abas `role="tab"` "Morte encefálica", "Coma" e "Estado vegetativo"; clicar em "Coma" deixa essa aba `aria-selected="true"` e mostra "pode se recuperar" com a resposta do conteúdo; as setas ←/→ trocam de aba.
- [ ] **Step 2:** Implementar:
  - **Numeros:** contadores começam ao entrar na tela (`useInView`); cartão "E na Paraíba?"; fonte embaixo de cada número.
  - **MorteEncefalica:** comparador + destaque "Por que o coração ainda bate?".
  - **Diagnostico:** 5 etapas em linha vertical; a linha coral se desenha com `useScroll` + `pathLength`; destaque da família.
- [ ] **Step 3:** `npm test` deve **passar**. Conferir visualmente em 1440px e 375px.
- [ ] **Step 4:** Commit `feat(secoes): números, morte encefálica e diagnóstico`.

### Task 7: Doação, Rim e Família

**Files:**
- Create em `src/components/sections/`: `Doacao.tsx`, `Rim.tsx`, `Familia.tsx`, `GeradorMensagem.tsx`.
- Teste: `src/components/sections/GeradorMensagem.spec.tsx`.

**Interfaces:**
- Consumes: `montarMensagem`, `linkWhatsApp` (Task 3); `doacao`, `rim`, `familia` (Task 2).

- [ ] **Step 1:** Teste que **falha**: digitar "Ana", escolher "mãe" e escolher "Ainda estou pensando" faz a prévia conter "ainda estou pensando"; o link "Abrir no WhatsApp" tem `href` igual a `linkWhatsApp(prévia)` e `target="_blank"`; "Copiar" chama `navigator.clipboard.writeText` com a prévia e mostra "Copiado!".

  Se o clipboard falhar, aparece "Selecione e copie o texto" e a prévia é selecionada.
- [ ] **Step 2:** Implementar:
  - **Doacao:** grade de órgãos e tecidos com ícones lucide e entrada escalonada; blocos "Quem autoriza", "Fila única", "Sigilo", "Cuidado com o corpo", "Doação em vida".
  - **Rim:** tabela equilibrada de diálise × transplante, que vira cartões empilhados abaixo de 768px.
  - **Familia:** dicas, gerador, cartão AEDO com link externo para `https://www.aedo.org.br`, caixa "Não doar também é legítimo" e funil animado.
- [ ] **Step 3:** `npm test` deve **passar**. Conferir que o link do WhatsApp abre o app no celular (manual, junto com a Task 11).
- [ ] **Step 4:** Commit `feat(secoes): doação, rim e família`.

### Task 8: Relatos, Mitos e FAQ

**Files:**
- Create em `src/components/sections/`: `Relatos.tsx`, `Mitos.tsx`, `Faq.tsx`.
- Testes: `src/components/sections/Mitos.spec.tsx`, `src/components/sections/Faq.spec.tsx`.

**Interfaces:**
- Consumes: `filtrarFaq` (Task 3); `relatos`, `mitos`, `faq` (Task 2).

- [ ] **Step 1:** Testes que **falham**:
  - **Mitos:** clicar no cartão (um botão) alterna `aria-pressed` e mostra o texto `explicacao`; o filtro "Mitos" esconde todas as verdades.
  - **Faq:** digitar "orgao" mostra só os itens que contêm "órgão"; consulta sem resultado mostra "Nenhuma pergunta encontrada"; cada item é um `button` com `aria-expanded`.
- [ ] **Step 2:** Implementar:
  - **Relatos:** filtro por órgão com `AnimatePresence` e layout animado; aviso de histórias ilustrativas visível acima da grade.
  - **Mitos:** cartões viram em 3D (`rotateY`); com movimento reduzido, trocam de lado sem rotação.
  - **Faq:** sanfona com altura animada.
- [ ] **Step 3:** `npm test` deve **passar**.
- [ ] **Step 4:** Commit `feat(secoes): relatos, mitos e FAQ`.

### Task 9: Quiz e Quem somos

**Files:**
- Create em `src/components/sections/`: `Quiz.tsx`, `QuemSomos.tsx`, `Avaliacao.tsx`.
- Testes: `src/components/sections/Quiz.spec.tsx`, `src/components/sections/Avaliacao.spec.tsx`.
- Modify: `src/App.tsx`, para montar as 11 seções na ordem de A4.

**Interfaces:**
- Consumes: `contarAcertos`, `faixaResultado`, `lerLocal`, `gravarLocal` (Task 3); `quiz`, `site`, `referencias` (Task 2).

- [ ] **Step 1:** Testes que **falham**:
  - **Quiz:** escolher uma alternativa trava as opções e mostra a explicação; "Próxima" avança e o contador mostra "2 de 8"; responder as 8 mostra o placar e o título de `faixaResultado`; "Refazer" volta a "1 de 8".
  - **Avaliacao:** clicar na 4ª estrela marca 4 e grava `mv:avaliacao`; com `localStorage` lançando erro, continua funcionando.
- [ ] **Step 2:** Implementar:
  - **Quiz:** transição entre perguntas com `AnimatePresence`; barra de progresso; no fim, os botões "Refazer" e "Converse com sua família" (`#familia`).
  - **QuemSomos:** descrição do projeto, equipe, parceiros (logos ou texto, conforme A7), avaliação + depoimentos rotulados "avaliação piloto", cartão "Plano de validação" e referências com links.
- [ ] **Step 3:** `npm test` e `npm run check` devem **passar**.
- [ ] **Step 4:** Commit `feat(secoes): quiz e quem somos`.

### Task 10: Imagens e logos

**Files:**
- Create: `scripts/otimizar-imagens.mjs` (sharp), `src/assets/img/*.webp`.
- Modify: `PersonPanel.tsx`, `FlowerPanel.tsx`, `Relatos.tsx`, `src/content/relatos.ts`, `QuemSomos.tsx`.

- [ ] **Step 1:** Montar a lista de 8 a 10 fotos (Unsplash/Pexels): painel 1, flor coral do painel 3 e 6 retratos para os relatos. Cada item com arquivo, URL de origem, licença e tamanho. Enviar ao usuário e **esperar a aprovação antes de baixar**.
- [ ] **Step 2:** Baixar as fotos aprovadas para `assets-originais/` (fora de `src/`). Rodar `node scripts/otimizar-imagens.mjs`, que gera WebP de no máximo 900px de largura, qualidade 72, cerca de 120 KB cada, em `src/assets/img/`.
- [ ] **Step 3:** Importar as imagens nos componentes com `alt` descritivo, ou `alt=""` quando forem decorativas. Inserir os logos oficiais se chegaram até as 12h; senão, créditos em texto.
- [ ] **Step 4:** `npm run check` deve **passar**, com o arquivo em no máximo 6 MB.
- [ ] **Step 5:** Commit `feat(imagens): fotos otimizadas e logos`.

### Task 11: Revisão dos alunos, QA e entrega

**Files:**
- Modify: `src/content/*.ts`, conforme `docs/REVISAO_CONTEUDO.md`.
- Create: `scripts/entrega.mjs`, que copia `dist/index.html` para `entrega/MaisVida.html`.

- [ ] **Step 1:** Aplicar todas as correções marcadas pelos alunos. `npm test` deve **passar**, incluindo o teste de frases proibidas.
- [ ] **Step 2:** QA de acessibilidade:
  - navegação só por teclado, com foco visível e ordem lógica;
  - leitor de tela nos landmarks;
  - contraste dos tokens;
  - zoom de 200%;
  - a skill `design:accessibility-review` sobre o build.
- [ ] **Step 3:** QA responsivo e de movimento:
  - larguras de 320, 375, 768, 1024, 1440 e 1920px, sem rolagem horizontal;
  - emulação de `prefers-reduced-motion`;
  - Chrome sem rede, com `file://`, renderizando tudo exceto o VLibras.
- [ ] **Step 4:** `npm run check && node scripts/entrega.mjs`. Enviar `entrega/MaisVida.html` por WhatsApp para **um Android e um iPhone** e confirmar que renderiza por completo. Se o iPhone falhar, acionar o plano B: deploy na Vercel/Netlify na conta do usuário, com a aprovação dele, + QR code.
- [ ] **Step 5:** Commit `chore: versão final de entrega`.
