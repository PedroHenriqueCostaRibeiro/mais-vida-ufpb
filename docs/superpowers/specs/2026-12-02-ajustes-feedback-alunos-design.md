# Mais Vida — Ajustes do feedback dos alunos (design)

**Data:** 02/12/2026 · **Status:** aguardando aprovação · **Base:** `docs/PLANO.md` (Parte A continua valendo, salvo o que este documento muda)

## 1. Por quê

Os alunos leram o site e pediram ajustes. O motivo principal veio deles:

> o medo de muitos idosos é que eles estejam vivos e tirem os órgãos deles.

Hoje o site abre com "Morte encefálica" logo depois dos números, e o menu começa por "Morte encefálica" e "Rim". Para quem tem esse medo, começar pela morte assusta antes de explicar. Os alunos querem que a página **comece pelo transplante e pelo bem que ele faz**. A morte encefálica deve aparecer como resposta a uma pergunta direta: **"Quando um órgão pode ser doado?"**

## 2. Pedidos → mudanças

| # | Pedido dos alunos | O que muda |
|---|---|---|
| P1 | "Transplantes primeiro, sem necessariamente a parte do rim, depois morte encefálica — ou nenhum dos dois" | Nova seção **Transplantes** logo após o hero. O menu passa a começar por "Transplantes", e "Rim" sai do menu (a seção continua na página). O hero deixa de citar morte encefálica. |
| P2 | "No lugar de morte encefálica, algo tipo 'Quando um órgão pode ser doado?'" | A seção `morte-encefalica` vira **"Quando um órgão pode ser doado?"** (`#quando-doar`). Ela abre com a garantia de que os órgãos só são retirados depois que a morte é confirmada. |
| P3 | Cabeçalho com nomes e logos | Nova **faixa institucional** no topo, com logos, instituições e equipe. |
| P4 | Explicação geral sobre transplantes antes dos números | A seção **Transplantes** (P1) fica entre o hero e "Números que importam". |
| P5 | Impacto e transformação de vidas | Bloco **"Vidas transformadas"** dentro da seção Transplantes, com link para as Histórias. |
| P6 | Aba "Como funciona no Brasil e como ser doador" + Termo de Consentimento do site deles | A seção `doacao` vira **"Como funciona no Brasil e como ser doador"** (`#como-ser-doador`) e ganha um item no menu. Ela inclui o **Termo** na opção C (detalhes na seção 8). |

## 3. Objetivos, não objetivos e antiobjetivos

**Objetivos**
- Quem chega lê primeiro o que é um transplante e o que ele muda na vida das pessoas. Só depois vê os números.
- Quem tem medo de "estar vivo e tirarem os órgãos" encontra a resposta no **primeiro parágrafo** de "Quando um órgão pode ser doado?".
- A página mostra quem fez o site: instituições, logos e alunos.
- Quem quer ser doador encontra, num só lugar, como o sistema funciona e o que fazer: decidir, contar à família e, se quiser, registrar a vontade (AEDO ou o Termo).

**Não objetivos**
- Não vira site de várias páginas: continua uma página única, num só arquivo HTML.
- Não muda a identidade visual (coral, Inter, painéis do hero, fio pixelado).
- Não muda Quiz, Mitos, FAQ e Histórias, exceto links internos que deixarem de existir.
- Não remove o conteúdo de rim. Ele só sai do menu e desce na ordem.
- Os painéis do hero ficam iguais, inclusive o gráfico de transplantes de rim.

**Antiobjetivos** (seria uma falha mesmo funcionando)
- O Termo parecer documento oficial ou dar a entender que substitui a autorização da família no hospital.
- O site guardar ou enviar qualquer dado digitado no Termo.
- Pedir CPF/RG na tela (essa foi a razão de o Termo ter saído em `PLANO.md` Q13).
- O texto novo pressionar a doação ou sumir com "não doar também é legítimo".
- Absolutos como "100%" (o texto dos alunos tem "100% gratuito" e "100% custeados", e o teste `content.spec.ts` bloqueia esse termo).
- Quebrar a entrega em arquivo único (`npm run check` precisa passar).

## 4. Restrições

- **Entrega:** um único `dist/index.html` de até 6 MB, verificado por `scripts/check-build.mjs`. Os logos entram embutidos.
- **Acessibilidade:** WCAG 2.1 AA, alvos de toque de pelo menos 44px e respeito a `prefers-reduced-motion`. O VLibras continua.
- **Conteúdo:** os textos ficam em `src/content/*.ts` e seguem os princípios de `PLANO.md` A2 (linguagem leiga, sem absolutos, todo número com fonte e ano).
- **Autoria clínica (Q2):** os alunos são donos do conteúdo clínico e legal. Todo texto novo deste documento entra em `docs/REVISAO_CONTEUDO.md` para revisão.
- **Logos (Q23):** só com os arquivos e a autorização dos alunos. Sem eles, os créditos ficam só em texto, sem imitar brasões.
- **Prazo:** `PLANO.md` ainda marca 02/12/2026, 23:59. A confirmar com o usuário.

## 5. Abordagens consideradas

| Decisão | Escolhida | Alternativas descartadas |
|---|---|---|
| Formato da "aba" | **Seção da página única com item no menu.** Mantém a rolagem contínua, a barra de progresso, o destaque do menu e o arquivo único. | Página separada por hash (`#/ser-doador`), como no site dos alunos: exigiria um roteador e quebraria a narrativa e o destaque do menu. |
| Saída do Termo | **Impressão do navegador** (`window.print()`) com folha de estilo de impressão, onde a pessoa pode "Salvar como PDF". Não precisa de dependência e funciona offline. | `.docx` com a biblioteca `docx`, como no site deles: pesa centenas de KB e abre mal no celular. PDF com `jsPDF`: aumenta o arquivo e dá trabalho com os acentos. |
| Termo: o que se preenche | **Opção C (escolhida pelo usuário):** nome, órgãos e familiares, mais um modelo em branco. CPF/RG viram linha para preencher à mão. | A: só o modelo em branco. B: formulário com CPF, igual ao deles. |
| Cabeçalho | **Faixa no topo da página que some ao rolar.** O menu fixo continua como está. | Logos dentro do menu fixo: lotaria a barra, sobretudo no celular. |

## 6. Nova ordem da página

```
[faixa institucional]       ← nova (P3), some ao rolar
[barra de anúncio]          ← igual
[menu fixo]                 Transplantes · Quando doar · Como ser doador · Família · Mitos · Quiz   [Fazer o quiz]
<main>
  Hero                      ← subtítulo e botão secundário mudam
  Transplantes              ← NOVA  #transplantes   (P1, P4, P5)
  Números que importam      ← igual  #numeros
  Quando um órgão pode ser doado?   ← antiga Morte encefálica  #quando-doar  (P2)
  Como a morte é confirmada ← antigo Diagnóstico, só o título muda  #diagnostico
  Como funciona no Brasil e como ser doador  ← antiga Doação  #como-ser-doador  (P6, com o Termo)
  Transplante renal         ← igual, fora do menu  #rim
  A conversa com a família  ← sem o cartão AEDO  #familia
  Histórias · Mitos · Quiz · Quem somos   ← iguais (Quem somos ganha os nomes)
</main>
[rodapé]
```

Agora são 12 seções no `<main>`, contra 11 antes. É preciso atualizar o comentário em `App.tsx`.

## 7. Cada parte em detalhe

### 7.1 Faixa institucional (nova) — `src/components/layout/FaixaInstitucional.tsx`, textos em `site.ts`

- Fica acima da barra de anúncio, não é fixa e rola junto com a página. A âncora `#inicio` passa a envolver a faixa.
- **Linha 1:** os logos, seguidos de "Universidade Federal da Paraíba · Centro de Ciências Médicas · Disciplina de Nefrologia · em parceria com {parceiro}".
- **Linha 2:** "Equipe: {6 nomes}" e, quando houver, "· Orientação: {nome}". Sem orientador confirmado, a parte de orientação não aparece (nada de "Nome a confirmar" no topo).
- Os nomes vêm do site dos alunos (`docs/index.html`), na ordem em que aparecem lá: Luiz Otávio Chaves Silva, Ryan Lucas de Oliveira Fernandes, Carlos Emanuel da Silva Gomes, Raylan Magalhães Maia, Elio Ribeiro de Moraes Filho, Gabriel Braz dos Santos. Ficam numa única fonte de dados, usada pela faixa e por "Quem somos".
- **Logos:** os arquivos ficam em `src/assets/logos/` (SVG de preferência; se vierem em PNG, passam por `scripts/otimizar-imagens.mjs`). A altura é de cerca de 32–40px e o `alt` é do tipo "Logo da UFPB". Sem arquivos, a faixa mostra só texto.
- **Celular (375px):** os nomes ficam em texto pequeno e quebram em várias linhas. Se a faixa passar de cerca de 120px de altura, a linha da equipe vira um botão "Ver equipe" que abre e fecha, com `aria-expanded`.
- Entrada: um fade simples, sem animação quando o usuário prefere movimento reduzido.

### 7.2 Hero — `site.ts`

- **Subtítulo:** "Informação ética e acessível sobre transplante e doação de órgãos — para você decidir com calma e contar sua vontade a quem você ama." Continuam duas linhas e "morte encefálica" sai.
- **Botão secundário:** "O que é um transplante" → `#transplantes` (antes era "Entenda a morte encefálica" → `#morte-encefalica`).
- `site.descricao` (meta) passa a falar de transplante e doação primeiro.

### 7.3 Seção Transplantes (nova) — `Transplantes.tsx` + `content/transplantes.ts`

- Eyebrow "Comece por aqui". Título: **"O que é um transplante"**.
- **Introdução:** transplante é a cirurgia que troca um órgão ou tecido doente por um saudável, vindo de um doador. Para muitas doenças graves, é o tratamento que devolve saúde e tempo de vida.
- **"O que pode ser transplantado":** a grade de órgãos e tecidos sai de `doacao.ts` e vem para cá, reaproveitando os dados e a marcação.
- **"Vidas transformadas" (P5):** 4 cartões curtos e qualitativos:
  - sair da diálise (rim);
  - voltar a enxergar (córnea);
  - voltar a trabalhar, estudar e cuidar da família;
  - **até 8 vidas por doador** (o número que já existe, com fonte ABTO 2025).
- Fecha com o link "Conheça histórias reais de quem passou por isso" → `#relatos`.
- **Equilíbrio (A2.5):** uma linha diz que o transplante exige remédios e acompanhamento por toda a vida, com link para o comparativo em `#rim`.
- Só entram números que já têm fonte em `fontes.ts`.

### 7.4 Quando um órgão pode ser doado? — o antigo `MorteEncefalica` (`#quando-doar`)

- Título: **"Quando um órgão pode ser doado?"** No menu: "Quando doar".
- **Primeiro bloco, em destaque (resposta ao medo):** "Na doação depois da morte, os órgãos só são retirados depois que a morte é confirmada." O texto explica que a lei exige o diagnóstico antes (Lei 9.434/1997, art. 3º), que os médicos que fazem o diagnóstico não fazem parte da equipe de transplante e que a família acompanha cada etapa e pode chamar um médico de confiança. Link: "Veja como a morte é confirmada" → `#diagnostico`.
- **Três cartões, um por situação:**
  1. **Em vida:** uma pessoa saudável doa um rim, parte do fígado, parte do pulmão ou medula. O texto vem do bloco "Doação em vida", que sai de `doacao.ts`.
  2. **Depois da morte encefálica:** é quando os órgãos podem ser doados.
  3. **Depois que o coração para:** tecidos, como as córneas, também podem ser doados. ⚠ É texto clínico novo e vai para revisão dos alunos.
- Logo depois, um subtítulo h3 "O que é morte encefálica" e o conteúdo atual: pontos, comparador com coma e estado vegetativo e o cartão "Por que o coração ainda bate?".
- O `id` muda de `morte-encefalica` para `quando-doar`. Hero, menu e testes precisam ser atualizados.

### 7.5 Diagnóstico

- Título "Como a morte é confirmada" (antes "Como é feito o diagnóstico"). O resto fica igual.

### 7.6 Como funciona no Brasil e como ser doador — o antigo `Doacao` (`#como-ser-doador`)

- Eyebrow "No Brasil". Título: **"Como funciona no Brasil e como ser doador"**.
- **Parte 1 — "Como funciona":** cartões feitos a partir do texto dos alunos e dos blocos atuais, sem repetir nada:
  - SNT/SUS, público e gratuito: exames, cirurgias e remédios pelo SUS, sem "100%";
  - fila única (o texto atual, com o reforço dos alunos sobre critérios técnicos);
  - quem autoriza (o texto atual + Lei 10.211/2001: anotações no RG ou na CNH não valem mais, quem decide é a família);
  - sigilo;
  - cuidado com o corpo;
  - sem custo e sem pagamento.
  - A frase dos alunos sobre o tamanho do sistema vira "um dos maiores sistemas públicos de transplante do mundo", o que fica marcado para revisão.
- **Parte 2 — "Como ser doador", em 3 passos numerados:**
  1. **Decida com calma:** informe-se, e não doar também é legítimo.
  2. **Conte à sua família:** é ela quem autoriza. Link para o gerador de mensagem em `#familia`.
  3. **Se quiser, registre sua vontade:** o **cartão AEDO** sai de `Familia.tsx` e vem para cá, sem mudar o conteúdo, ao lado do **Termo** (parte 3).
- **Parte 3 — o Termo (seção 8).**
- Em `Familia.tsx`, a caixa "Não doar também é uma escolha legítima" passa a ocupar a largura que dividia com o cartão AEDO.

### 7.7 Quem somos

- A equipe recebe os 6 nomes e as funções que aparecem no site dos alunos, tirados da mesma fonte da faixa.
- Orientador, contato e nome do parceiro continuam pendentes (seção 9).

### 7.8 Menu e links internos

- `site.menu.links`: Transplantes `#transplantes` · Quando doar `#quando-doar` · Como ser doador `#como-ser-doador` · Família `#familia` · Mitos `#mitos` · Quiz `#quiz`. O CTA "Fazer o quiz" fica igual.
- Procurar em `src/` as âncoras `#morte-encefalica` e `#doacao` e atualizar todas. Hoje só aparecem em `site.ts` e `Hero.spec.tsx`.
- **Risco de largura:** os rótulos novos são cerca de 15 caracteres mais longos que os atuais. Conferir o menu em 1024px, já que o menu de desktop aparece a partir de `lg`. Se não couber, a primeira saída é mostrar os controles de fonte só a partir de `xl` (eles continuam no menu do celular). A segunda é encurtar "Como ser doador" para "Ser doador".

## 8. Termo de Consentimento (opção C) — `TermoConsentimento.tsx` + `content/termo.ts`

**O que é:** uma **declaração de vontade em vida**, feita pela própria pessoa, para mostrar à família. O site dos alunos também gerava a autorização assinada por um familiar. Essa parte **fica de fora**, porque é o papel que a família assina no hospital e imitá-lo faria o modelo parecer oficial (antiobjetivo).

**Na tela:**
- Título: "Termo de Consentimento e Declaração de Vontade (modelo educativo)".
- Aviso em destaque, com o texto dos alunos: "Este é um modelo educativo para registrar e comunicar sua vontade à família. Ele não substitui a autorização que a família assina no hospital, que é o que a lei exige."
- Formulário:
  - **Seu nome completo** (opcional). Se ficar vazio, o termo sai com uma linha em branco.
  - **Órgãos e tecidos:** botão de opção "Todos" ou "Só os que eu marcar", e caixas de seleção com rins, coração, pulmões, fígado, pâncreas, córneas e "tecidos (pele, ossos e valvas cardíacas)", que é a lista dos alunos.
  - **Quem da sua família vai saber:** caixas com cônjuge ou companheiro(a), mãe, pai, filhos, irmãos, avós, netos e "toda a minha família".
  - **Não há campo de CPF/RG nem de cidade.**
- **Prévia do documento** num cartão com rolagem. É o mesmo componente usado na impressão e se atualiza enquanto a pessoa preenche.
- Botões **"Imprimir ou salvar em PDF"**, com os dados preenchidos, e **"Imprimir modelo em branco"**, que ignora o formulário.
- Avisos curtos:
  - "O que você digitar fica só nesta tela: não é salvo nem enviado."
  - "No celular, escolha 'Salvar como PDF' na tela de impressão. Se abriu pelo WhatsApp, abra no navegador antes."

**O documento (A4, uma página):**
- Cabeçalho institucional: os mesmos nomes da faixa, mais "Modelo educativo".
- Título.
- Base legal (texto dos alunos).
- "Eu, {nome ou ______}, CPF ou RG nº ______________, declaro que é minha vontade doar, após a minha morte: {lista ou "todos os órgãos e tecidos"}".
- "Peço que {familiares} conheçam e respeitem esta vontade."
- **Cláusulas dos alunos, ajustadas:**
  - 1ª, Diagnóstico: o texto atual já está correto.
  - 2ª, Gratuidade e fila única: "100% gratuito" vira "gratuito".
  - 3ª, Integridade do corpo: "recomposição estética e anatômica íntegra" vira "o corpo é recomposto com cuidado e entregue à família, e o velório acontece normalmente", sem prometer absoluto.
- Linhas de "Local e data", assinatura do(a) declarante e "Familiar ciente / testemunha", seguindo o modelo deles.
- Rodapé com o aviso de modelo educativo.

**Como funciona por dentro:**
- O estado fica só no React: sem `localStorage` e sem rede. Recarregar a página limpa tudo.
- A impressão usa um nó próprio para o termo (um portal no `body`). Um `@media print` em `index.css` esconde todo o resto (site, VLibras, barra de progresso). O modo (preenchido ou em branco) é definido antes de chamar `window.print()` e volta ao normal no `afterprint`.
- A lógica de montar o texto fica em `src/lib/termo.ts`, como uma função pura e testável, igual a `lib/mensagem.ts`.

## 9. O que depende dos alunos

| Item | Se não vier |
|---|---|
| Arquivos dos logos (UFPB, CCM/Nefrologia, parceiro) + autorização de uso | A faixa sai só com texto (Q23) |
| Nome formal do parceiro: o site deles diz "Sociedade Paraibana de Nefrologia", o nosso diz "SBN – Regional Paraíba (SBN-PB)" | Mantém o atual (Q27) |
| Nome do(a) orientador(a) | A parte "Orientação" não aparece |
| Confirmar os 6 nomes, a ordem e as funções (tirados do site deles) | Usa a ordem do site deles |
| Revisar os textos novos: Transplantes, "Vidas transformadas", bloco de garantia, cartão "depois que o coração para", "Como funciona", cláusulas do Termo | Os textos entram, marcados em `REVISAO_CONTEUDO.md` |

## 10. Testes e entrega

- **Atualizar:** `Hero.spec.tsx` (botão secundário), `MorteEncefalica.spec.tsx` (título e `id`) e o comentário e a ordem em `App.tsx`.
- **Novos testes:**
  - faixa: logos ou texto, nomes, botão "Ver equipe";
  - Transplantes;
  - Como ser doador: 3 passos e AEDO;
  - Termo: não existe campo de CPF; nome e órgãos aparecem na prévia; "Todos" lista tudo; o modelo em branco ignora o formulário; o botão chama `window.print`; nada é gravado no `localStorage`;
  - `lib/termo.ts`.
- `content.spec.ts` já cobre frases proibidas em todos os módulos de `src/content/`, então os módulos novos ficam cobertos automaticamente.
- `docs/REVISAO_CONTEUDO.md` ganha uma seção "Ajustes do feedback — 02/12" com cada texto novo.
- Verificação final: `npm test`, `npm run typecheck`, `npm run check`, `npm run entrega` e uma conferência visual no navegador em 1440px e 375px, incluindo a impressão do Termo.

## 11. Decisões que deixei para quem constrói

- A redação final dos textos novos, seguindo A2 e sujeita à revisão dos alunos.
- Ícones (lucide), o tom de fundo de cada seção (claro ou cinza, alternando) e o arranjo dos cartões.
- O layout exato da página de impressão, desde que caiba em uma página A4.
- Se reaproveita componentes de `Doacao.tsx` e `MorteEncefalica.tsx` ou renomeia os arquivos.

## 12. Antes de começar

O repositório tem mudanças fora de commit: fotos do hero, `sharp`, `scripts/otimizar-imagens.mjs` e `docs/index.html`, que é o site dos alunos e pesa 1,6 MB. Elas devem virar um commit próprio antes deste trabalho, com o ok do usuário. Falta decidir se `docs/index.html` entra no git ou fica só como referência local.
