# Mais Vida — Revisão do conteúdo

**Prazo para devolver: 02/12/2026, 14h.** As correções serão aplicadas até as 20h.

## Como revisar

1. Leia cada afirmação. Se estiver correta, marque `[x]`.
2. Se precisar mudar, escreva o texto certo na linha `Correção:` logo abaixo (e a fonte, se for outra).
3. Se uma afirmação deve sair do site, escreva `Correção: REMOVER`.
4. Os textos foram escritos para **adulto leigo**: frases curtas, sem jargão. Se sugerir texto novo, mantenha esse tom.
5. Princípios que valem para tudo: informar, não convencer; não doar também é legítimo; nada de "100%", "zero risco", "segurança absoluta" ou "Documento Oficial"; todo número com fonte e ano.

Cada seção indica o arquivo onde o texto mora (`src/content/...`), para facilitar a correção.

## Pendências que dependem de vocês (prazo 02/12, 12h)

> Em 03/12/2026 o conteúdo foi trocado pelo do mais-vida-02. As seções 1 a 13 abaixo estão marcadas como substituídas (ou só em parte); vale a seção final.

- [ ] Nome do(a) professor(a) orientador(a): Correção:
- [ ] Nomes e papéis dos 6 alunos: já preenchidos a partir do site dos próprios alunos (`equipe.ts`). Confirmar a ordem e o papel de cada um: Correção:
- [ ] Contato do projeto (e-mail ou Instagram) para o rodapé de "Quem somos": Correção:
- [x] Nome formal do parceiro: **decidido em 03/12/2026** — "Sociedade Paraibana de Nefrologia" em todo o site.
- [ ] Logos oficiais da UFPB e da SBN-PB, com autorização de uso (sem eles, os créditos ficam só em texto): Correção:
- [ ] Ok para a identidade visual coral (no lugar do verde-azulado do protótipo): Correção:

---

## 1. Barra de anúncio e hero (`site.ts`, `numeros.ts`)

> **Substituído em 03/12/2026 pelo conteúdo do mais-vida-02 — ver a seção final.** O arquivo `numeros.ts` não existe mais. Continuam no site só os dois números do painel do hero (6.697 transplantes de rim e 45% de recusa), em `heroPaineis.ts`; o restante é do mv (`stats.ts`, `home.ts`).

- [ ] Em 2025, 45% das famílias disseram não à doação — fonte: RBT/ABTO 2025
  Correção:
- [ ] Em 2025 foram feitos 6.697 transplantes de rim, recorde no Brasil — fonte: RBT/ABTO 2025
  Correção:
- [ ] Os transplantes de rim cresceram +5,9% em relação a 2024 — fonte: RBT/ABTO 2025. **Atenção:** a `motivacao.md` cita 6.297 transplantes de rim em 2024, o que daria +6,4%. Confirmar qual número de 2024 usar. Resolvido em 14/12/2026: a RBT 2025 traz 6.325 transplantes de rim em 2024 (+5,9%) e 20,3 doadores pmp; `stats.ts` usa esses valores.
  Correção:
- [ ] Um único doador pode salvar até 8 vidas — fonte: ABTO News nº 9/2025
  Correção:

## 2. Números que importam (`numeros.ts`)

> **Substituído em 03/12/2026 pelo conteúdo do mais-vida-02 — ver a seção final.** O arquivo `numeros.ts` não existe mais. **Continuam no site** só os 4 números do cartão "E na Paraíba?" (`heroPaineis.ts`): 11,0 doadores por milhão (Brasil 20,3), 49% de recusa, 8 transplantes de rim e 132 na fila do rim. Os demais itens não são mais exibidos.

- [ ] 73.877 pessoas na fila por um órgão ou córnea no fim de 2025 — fonte: RBT/ABTO, dez/2025
  Correção:
- [ ] 38.925 delas aguardam um rim — fonte: RBT/ABTO, dez/2025
  Correção:
- [ ] 45% de recusa familiar em 2025 (4.200 de 9.261 entrevistas) — fonte: RBT/ABTO 2025
  Correção:
- [ ] 173.408 pessoas fazem diálise no Brasil — fonte: Censo Brasileiro de Diálise, SBN 2025
  Correção:
- [ ] Paraíba: 11,0 doadores por milhão de habitantes; Brasil: 20,3 — fonte: RBT/ABTO 2025. **Atenção:** a `motivacao.md` cita 20,2 (Ministério da Saúde). Confirmar qual usar. Resolvido em 14/12/2026: a RBT 2025 traz 6.325 transplantes de rim em 2024 (+5,9%) e 20,3 doadores pmp; `stats.ts` usa esses valores.
  Correção:
- [ ] Paraíba: 49% de recusa familiar nas entrevistas — fonte: RBT/ABTO 2025
  Ao conferir: anotar também o número de entrevistas e de recusas na Paraíba, para o site calcular o percentual (regra R16) em vez de digitar 49 em `stats.ts`.
  Correção:
- [ ] Paraíba: 8 transplantes de rim feitos no estado em 2025 — fonte: RBT/ABTO 2025
  Correção:
- [ ] Paraíba: 132 pessoas na fila do rim — fonte: RBT/ABTO, dez/2025
  Correção:

## 3. O que é morte encefálica, dentro de "Quando um órgão pode ser doado?" (`morteEncefalica.ts`; a seção em si está em `quandoDoar.ts`, ver seção 13)

> **Substituído em 03/12/2026 pelo conteúdo do mais-vida-02 — ver a seção final.** **Continua no site** só "Por que o coração ainda bate" (`morteEncefalica.ts`, bloco de Doação); os comparadores e demais textos vêm de `brainDeath.ts` (mv).

- [ ] Morte encefálica é a parada completa e irreversível de todas as funções do encéfalo (cérebro + tronco encefálico) — fonte: Resolução CFM nº 2.173/2017
  Correção:
- [ ] Médica e legalmente, morte encefálica é a morte da pessoa — fonte: Lei 9.434/1997; Resolução CFM nº 2.173/2017
  Correção:
- [ ] Não existe tratamento que reverta a morte encefálica — fonte: Resolução CFM nº 2.173/2017
  Correção:
- [ ] Comparador — Morte encefálica: encéfalo não funciona; não respira sozinho; não se recupera; é morte — fonte: Resolução CFM nº 2.173/2017
  Correção:
- [ ] Comparador — Coma: encéfalo funciona em parte; às vezes respira sozinho; pode se recuperar; não é morte — fonte: a definir pelos alunos
  Correção:
- [ ] Comparador — Estado vegetativo: tronco funciona, sem consciência; em geral respira sem aparelho; às vezes melhora; não é morte — fonte: a definir pelos alunos
  Correção:
- [ ] Por que o coração ainda bate: o coração tem "marcapasso" próprio; com aparelhos pode bater por um tempo; sem eles, também para — fonte: a definir pelos alunos
  Correção:

## 4. Como a morte é confirmada (`diagnostico.ts`; antes "Como é feito o diagnóstico")

> **Substituído em 03/12/2026 pelo conteúdo do mais-vida-02 — ver a seção final.** **Continua no site** só o destaque "a família é informada em cada etapa" (`diagnostico.ts`); o diagnóstico em si vem de `protocol.ts` (mv).

- [ ] O diagnóstico é igual em todo o país e é feito sempre que há suspeita, com ou sem doação — fonte: Resolução CFM nº 2.173/2017
  Correção:
- [ ] Pré-requisitos: causa conhecida e irreversível; sem fatores que confundam (ex.: sedativos); temperatura > 35 °C; saturação > 94%; pressão arterial adequada — fonte: Resolução CFM nº 2.173/2017
  Correção:
- [ ] Observação mínima de 6 horas; mínimo de 24 horas na encefalopatia hipóxico-isquêmica (após parada cardíaca ou falta de oxigênio) — fonte: Resolução CFM nº 2.173/2017
  Correção:
- [ ] Dois exames clínicos, por médicos diferentes e capacitados, nenhum da equipe de transplante — fonte: Resolução CFM nº 2.173/2017; Lei 9.434/1997, art. 3º
  Correção:
- [ ] Intervalo mínimo entre os exames: 1 hora acima de 2 anos; em bebês, 12 a 24 horas conforme a idade — fonte: Resolução CFM nº 2.173/2017
  Correção:
- [ ] Teste de apneia: feito uma vez; aparelho pausado por alguns minutos com oxigênio garantido — fonte: Resolução CFM nº 2.173/2017
  Correção:
- [ ] Exame complementar: angiografia cerebral, EEG, Doppler transcraniano ou cintilografia — fonte: Resolução CFM nº 2.173/2017
  Correção:
- [ ] A família é informada em cada etapa e pode pedir que um médico de confiança acompanhe — fonte: Resolução CFM nº 2.173/2017
  Correção:
- [ ] A doação só é conversada depois que o diagnóstico termina e é comunicado à família — fonte: Resolução CFM nº 2.173/2017; Decreto 9.175/2017
  Correção:

## 5. O que pode ser transplantado e como funciona no Brasil (`transplantes.ts` e `comoSerDoador.ts`; antes "Doação de órgãos", `doacao.ts`)

> **Substituído em 03/12/2026 pelo conteúdo do mais-vida-02 — ver a seção final.** `transplantes.ts` e `comoSerDoador.ts` (incluindo a AEDO) não existem mais; os textos vêm de `organs.ts`, `brazil.ts` e `consent.ts` (mv).

- [ ] Órgãos que podem ser doados: rins, fígado, coração, pulmões, pâncreas, intestino — fonte: Ministério da Saúde/SNT, tipos de doador
  Correção:
- [ ] Tecidos: córneas, pele, ossos, valvas cardíacas — fonte: Ministério da Saúde/SNT, tipos de doador
  Correção:
- [ ] Descrições curtas dos cartões (ex.: "Fígado: pode ser dividido entre duas pessoas"; "Pâncreas: em geral, junto com o rim"; "Pele: ajuda no tratamento de grandes queimaduras") — fonte: a definir pelos alunos
  Correção:
- [ ] Quem autoriza: cônjuge, companheiro(a) ou parente maior de idade até o 2º grau (pais, filhos, irmãos, avós ou netos), com 2 testemunhas — fonte: Lei 9.434/1997, art. 4º; Decreto 9.175/2017, art. 20
  Correção:
- [ ] Fila única do Sistema Nacional de Transplantes: compatibilidade, gravidade e tempo de espera; ninguém compra nem escolhe lugar — fonte: Decreto 9.175/2017
  Correção:
- [ ] Sigilo entre a família doadora e quem recebe — fonte: Decreto 9.175/2017
  Correção:
- [ ] O corpo é recomposto e entregue à família; o velório acontece normalmente — fonte: Lei 9.434/1997, art. 8º
  Correção:
- [ ] A família não paga nada e não recebe pagamento — fonte: Lei 9.434/1997
  Correção:

## 6. Transplante renal (`rim.ts`)

> **Parcialmente substituído em 03/12/2026 pelo conteúdo do mais-vida-02 (`kidney.ts`).** **Continuam no site** só os tipos de diálise (hemodiálise e diálise peritoneal) e a origem dos rins (853 com doador vivo e 5.844 com doador falecido), em `rim.ts`. Os demais itens (função dos rins, tabela diálise × transplante, compatibilidade) não são mais exibidos.

- [ ] Os rins filtram o sangue, tiram excesso de água, sais e toxinas, e ajudam a controlar a pressão — fonte: a definir pelos alunos (SBN/KDIGO)
  Correção:
- [ ] Na doença renal crônica, a perda é lenta; causas mais comuns: pressão alta e diabetes — fonte: Censo SBN / KDIGO
  Correção:
- [ ] Hemodiálise: cerca de 4 horas, 3 vezes por semana; diálise peritoneal: em casa, todos os dias, usando o peritônio como filtro — fonte: a definir pelos alunos
  Correção:
- [ ] Tabela diálise × transplante (rotina, comida e líquidos, remédios, riscos, qualidade e tempo de vida, quem pode) — conferir linha a linha — fonte: a definir pelos alunos (KDIGO/SBN)
  Correção:
- [ ] Transplante: imunossupressores por toda a vida; risco de rejeição e de infecção; o rim dura tempo limitado; nem todos são candidatos — fonte: KDIGO
  Correção:
- [ ] Compatibilidade: tipo sanguíneo (ABO), HLA e prova cruzada com o soro de quem vai receber — fonte: a definir pelos alunos
  Correção:
- [ ] 2025: 853 transplantes de rim com doador vivo e 5.844 com doador falecido — fonte: RBT/ABTO 2025
  Correção:

## 7. A conversa com a família (`familia.ts`)

> **Parcialmente substituído em 03/12/2026 pelo conteúdo do mais-vida-02.** **Continuam no site** a abertura, as 4 dicas para puxar o assunto e "Não doar também é uma escolha legítima" (`familia.ts`). As mensagens prontas, a AEDO e o funil de 2024 foram substituídos por `familyMessage.ts`, `consent.ts` e `home.ts` (mv).

- [ ] No Brasil, a doação depois da morte só acontece se a família autorizar — fonte: Lei 9.434/1997, art. 4º
  Correção:
- [ ] As 4 dicas para puxar o assunto (momento tranquilo; usar um gancho; dizer e escutar; combinar o respeito) — fonte: texto do projeto
  Correção:
- [ ] Textos das 3 mensagens prontas ("quero ser doador(a)", "ainda estou pensando", "não quero ser doador(a)") — fonte: texto do projeto
  Correção:
- [ ] AEDO (agora em `comoSerDoador.ts`, ver seção 13): gratuita; em aedo.org.br ou no app e-Notariado; videochamada com tabelião; revogável a qualquer momento; não substitui a família — fonte: Provimento CNJ nº 164/2024
  Correção:
- [ ] "Não doar também é uma escolha legítima" — texto da caixa — fonte: texto do projeto
  Correção:
- [ ] Funil 2024: 15.090 potenciais doadores → 8.915 entrevistas → 4.083 recusas → 4.088 doadores efetivos — fonte: RBT/ABTO 2024
  Correção:
- [ ] "De cada 100 potenciais doadores, menos de 30 se tornaram doadores" (4.088/15.090 = 27%) — fonte: RBT/ABTO 2024
  Correção:

## 8. Histórias que continuam (`relatos.ts`)

> **Substituído em 03/12/2026 pelo conteúdo do mais-vida-02 — ver a seção final.** `relatos.ts` não existe mais; os relatos vêm de `stories.ts` (mv).

> **Substituído em 22/12/2026 por relatos reais — ver "Relatos e cartas reais (22/12/2026)" no fim.**

Os 6 relatos eram **ilustrativos, com nomes fictícios**.

- [ ] Josefa, 52, Campina Grande — rim de doador falecido após 4 anos de hemodiálise
  Correção:
- [ ] Marcos, 38, João Pessoa — rim doado pelo irmão; cirurgia no mesmo dia para os dois
  Correção:
- [ ] Antônio, 61, Patos — coração vindo de outro estado, organizado pelo SNT
  Correção:
- [ ] Luana, 9, Sousa — parte de um fígado de doador falecido (fígado dividido)
  Correção:
- [ ] Severino, 70, Cajazeiras — córnea; recuperação com colírios e retornos
  Correção:
- [ ] Socorro, 58, Guarabira — mãe de doador; família informada em cada etapa; não sabe quem recebeu
  Correção:

## 9. Mitos & verdades e perguntas (`mitos.ts`, `faq.ts`)

> **Substituído em 03/12/2026 pelo conteúdo do mais-vida-02 — ver a seção final.** `mitos.ts` e `faq.ts` não existem mais; vêm de `myths.ts` e `faq.ts` (mv).

- [ ] MITO: o corpo fica deformado — o corpo é recomposto — fonte: Lei 9.434/1997, art. 8º
  Correção:
- [ ] MITO: as religiões proíbem — a maioria apoia ou aceita; a decisão é pessoal — fonte: a definir pelos alunos
  Correção:
- [ ] MITO: dá para comprar órgão ou furar a fila — fila única; comércio é crime — fonte: Lei 9.434/1997, art. 15
  Correção:
- [ ] MITO: os médicos param de tratar quem é doador — a equipe que trata não é a do transplante — fonte: Lei 9.434/1997, art. 3º
  Correção:
- [ ] MITO: coma e morte encefálica são a mesma coisa — fonte: Resolução CFM nº 2.173/2017
  Correção:
- [ ] VERDADE: é possível viver bem com um rim, com acompanhamento — fonte: a definir pelos alunos
  Correção:
- [ ] MITO: escrever "doador" no RG ou CNH basta — desde 2001 a família autoriza — fonte: Lei 10.211/2001
  Correção:
- [ ] VERDADE: idosos podem ser doadores; sem idade máxima fixa; avaliação caso a caso — fonte: Ministério da Saúde/SNT
  Correção:
- [ ] FAQ: a retirada leva algumas horas; o velório acontece normalmente — fonte: a definir pelos alunos
  Correção:
- [ ] FAQ: o tempo de espera por rim varia (meses ou anos); a fila é organizada pela Central Estadual — fonte: a definir pelos alunos
  Correção:
- [ ] FAQ: muitos rins transplantados funcionam por mais de 10 anos; o de doador vivo costuma durar mais — fonte: a definir pelos alunos (KDIGO)
  Correção:
- [ ] FAQ: os rins antigos, na maioria dos casos, ficam no corpo; o novo vai na parte de baixo da barriga — fonte: a definir pelos alunos
  Correção:
- [ ] FAQ: imunossupressores enquanto o órgão funcionar; o SUS fornece — fonte: Ministério da Saúde
  Correção:
- [ ] FAQ: a maior parte dos transplantes é feita pelo SUS, incluindo acompanhamento e remédios — fonte: Ministério da Saúde/SNT
  Correção:

## 10. Quiz (`quiz.ts`)

> **Substituído em 03/12/2026 pelo conteúdo do mais-vida-02 — ver a seção final.** `quiz.ts` (elio) não existe mais; o quiz vem de `quiz.ts` (mv).

- [ ] Conferir as 8 perguntas, as 3 alternativas de cada uma, a alternativa certa e a explicação
  Correção:
- [ ] Mensagens por faixa ("Mandou bem!" ≥ 80%; "Quase lá!" ≥ 50%; "Bora revisar?" abaixo disso)
  Correção:

## 11. Quem somos (`quemSomos.ts`, `referencias.ts`)

> **Parcialmente substituído em 03/12/2026 pelo conteúdo do mais-vida-02.** `quemSomos.ts` e `referencias.ts` não existem mais (agora `team.ts`, `method.ts` e `references.ts`, do mv). **Continuam no site** (`sobreElio.ts`) a avaliação piloto com os comentários ilustrativos, o plano de validação, o contato e os créditos.

- [ ] Descrição do projeto (UFPB · Disciplina de Nefrologia/CCM · SBN-PB)
  Correção:
- [ ] Os 3 comentários da "avaliação piloto" estão marcados como **ilustrativos**. Trocar pelos comentários reais do teste, ou escrever `REMOVER`.
  Correção:
- [ ] Plano de validação: (1) conteúdo — juízes especialistas (nefrologistas, intensivistas, enfermeiros de OPO), IVCES, IVC ≥ 0,78; (2) semântica — público leigo; (3) ajustes — fonte: Leite et al., Rev Bras Enferm 2018 (IVCES)
  Correção:
- [ ] Lista de referências (completar o Censo SBN 2025 com link, se houver)
  Correção:

## 12. Rodapé (`site.ts`)

> **Continua valendo** (`site.ts`). A data de "Última revisão" passou para 03/12/2026.

- [ ] Central Estadual de Transplantes da Paraíba (SES-PB): (83) 3225-6409, transplante@ses.pb.gov.br — fonte: Ministério da Saúde/SNT, contatos
  Correção:
- [ ] Disque Saúde 136
  Correção:

## 13. Ajustes do feedback — 02/12 (`equipe.ts`, `transplantes.ts`, `quandoDoar.ts`, `comoSerDoador.ts`, `termo.ts`)

> **Substituído em 03/12/2026 pelo conteúdo do mais-vida-02 — ver a seção final.** `transplantes.ts`, `quandoDoar.ts`, `comoSerDoador.ts` e `termo.ts` não existem mais; os papéis da equipe agora seguem o `TEAM` do mv (`equipe.ts` segue como fonte única).

### Equipe (`equipe.ts`)

- [ ] Luiz Otávio Chaves Silva — Coordenação clínica e conteúdo médico — fonte: site dos alunos
  Correção:
- [ ] Ryan Lucas de Oliveira Fernandes — Diagnóstico (Resolução CFM) e legislação SNT/SUS — fonte: site dos alunos
  Correção:
- [ ] Carlos Emanuel da Silva Gomes — Nefrologia e saúde renal (DRC e transplante) — fonte: site dos alunos
  Correção:
- [ ] Raylan Magalhães Maia — Humanização, relatos e dúvidas — fonte: site dos alunos
  Correção:
- [ ] Elio Ribeiro de Moraes Filho — Acessibilidade, Libras e roteiro audiovisual — fonte: site dos alunos
  Correção:
- [ ] Gabriel Braz dos Santos — Desenvolvimento digital e validação leiga — fonte: site dos alunos
  Correção:

### O que é um transplante (`transplantes.ts`)

- [ ] Transplante é a cirurgia que troca um órgão ou tecido doente por um saudável, vindo de um doador; para muitas doenças graves, é o tratamento que devolve saúde e tempo de vida — fonte: texto do projeto
  Correção:
- [ ] Cartão "Sair da diálise": com um rim novo, muitas pessoas deixam as sessões de diálise e ganham tempo livre — fonte: KDIGO / texto do projeto
  Correção:
- [ ] Cartão "Voltar a enxergar": uma córnea doada pode devolver a visão a quem a perdeu — fonte: Ministério da Saúde/SNT, tipos de doador
  Correção:
- [ ] Cartão "Voltar à rotina": trabalhar, estudar, viajar e cuidar da família voltam a fazer parte do dia a dia — fonte: texto do projeto
  Correção:
- [ ] Introdução de "Vidas transformadas": um transplante muda a rotina de quem recebe e de toda a família — fonte: texto do projeto
  Correção:
- [ ] Destaque "um doador pode salvar até 8 vidas" — fonte: ABTO News nº 9/2025
  Correção:
- [ ] Equilíbrio: o transplante também exige remédios e acompanhamento por toda a vida (com link para a comparação com a diálise) — fonte: KDIGO
  Correção:

### Quando um órgão pode ser doado? (`quandoDoar.ts`)

- [ ] Introdução: a doação acontece em duas situações, em vida ou depois que a morte é confirmada por médicos, seguindo regras nacionais — fonte: Lei 9.434/1997; Decreto 9.175/2017
  Correção:
- [ ] Garantia (título: "Na doação após a morte, os órgãos só são retirados depois que a morte é confirmada"): na doação depois da morte, a morte é confirmada antes da retirada dos órgãos; os médicos do diagnóstico não fazem parte da equipe de transplante; a família é informada em cada etapa e pode chamar um médico de confiança — fonte: Lei 9.434/1997, art. 3º; Resolução CFM nº 2.173/2017
  Correção:
- [ ] Em vida: um rim, parte do fígado, parte do pulmão ou medula óssea; para cônjuge, companheiro(a) ou parentes até o 4º grau; outras pessoas só com autorização judicial (medula óssea é exceção); avaliação médica completa antes — fonte: Lei 9.434/1997, art. 9º; Decreto 9.175/2017
  Correção:
- [ ] Depois da morte encefálica: com todo o encéfalo parado de forma definitiva, a pessoa morreu mesmo que o coração bata com aparelhos; é quando rins, fígado e coração podem ser doados — fonte: Resolução CFM nº 2.173/2017
  Correção:
- [ ] ⚠ Depois que o coração para: alguns tecidos, como as córneas, ainda podem ser doados — **conferir com o médico revisor** (quais tecidos, em quanto tempo, e se o texto não dá a entender que órgãos como rins também entram) — fonte: a definir pelos alunos (Ministério da Saúde/SNT; ABTO)
  Correção:

### Como funciona no Brasil e como ser doador (`comoSerDoador.ts`)

- [ ] "O Brasil tem um dos maiores sistemas públicos de transplante do mundo" — **conferir a fonte** (ABTO/Ministério da Saúde); se não houver fonte, trocar por texto sem comparação — fonte: a definir pelos alunos
  Correção:
- [ ] Pelo SUS, o processo é gratuito e segue regras claras — fonte: Decreto 9.175/2017
  Correção:
- [ ] Bloco "Público e gratuito" (`snt-sus`): o SNT, do SUS, coordena a doação e a distribuição dos órgãos; exames, cirurgia e remédios depois do transplante são pagos pelo SUS — fonte: Decreto 9.175/2017; Ministério da Saúde/SNT
  Correção:
- [ ] Bloco "Fila única" (`fila-unica`): quem recebe é definido pela lista única do SNT; contam compatibilidade, gravidade e tempo de espera; ninguém compra nem escolhe lugar; os critérios são técnicos e podem ser auditados — fonte: Decreto 9.175/2017
  Correção:
- [ ] Bloco "Quem autoriza" (`quem-autoriza`): a família autoriza (cônjuge, companheiro(a) ou parente maior de idade até o 2º grau, com 2 testemunhas); desde 2001, anotações no RG ou na CNH não valem mais — fonte: Lei 9.434/1997, art. 4º, com a redação da Lei 10.211/2001; Decreto 9.175/2017, art. 20
  Correção:
- [ ] Passo 1 "Decida com calma": informe-se e pense no que faz sentido; não doar também é uma escolha legítima — fonte: texto do projeto
  Correção:
- [ ] Passo 2 "Conte à sua família": é a família que autoriza a doação; quando ela sabe o que você quer, a decisão fica mais leve — fonte: Lei 9.434/1997, art. 4º
  Correção:
- [ ] Passo 3 "Se quiser, registre sua vontade": a AEDO registra a vontade em cartório, de graça; o termo é um modelo para imprimir e mostrar à família — fonte: Provimento CNJ nº 164/2024
  Correção:

### Termo de Consentimento (`termo.ts`)

- [ ] Aviso (topo do termo e rodapé da folha): "Este é um modelo educativo para registrar e comunicar sua vontade à família. Ele não substitui a autorização que a família assina no hospital, que é o que a lei exige." — fonte: Lei 9.434/1997, art. 4º
  Correção:
- [ ] Base legal: a doação após o diagnóstico confirmado e irreversível de morte encefálica depende da autorização por escrito do cônjuge/companheiro(a) ou de parente maior de idade até o 2º grau; o documento registra a vontade em vida junto aos familiares — fonte: Lei 9.434/1997, art. 4º; Decreto 9.175/2017, art. 20
  Correção:
- [ ] Cláusula 1ª (Diagnóstico): a retirada só acontece depois do diagnóstico de morte encefálica (dois exames clínicos por médicos diferentes, que não fazem parte das equipes de transplante, teste de apneia e exame complementar) — fonte: Resolução CFM nº 2.173/2017
  Correção:
- [ ] Cláusula 2ª (Gratuidade e fila única): doação voluntária, solidária e gratuita, para pessoas inscritas na lista única do SNT/SUS, com sigilo garantido por lei — fonte: Lei 9.434/1997; Decreto 9.175/2017
  Correção:
- [ ] Cláusula 3ª (Cuidado com o corpo): o corpo é recomposto e entregue à família; o velório acontece normalmente — fonte: Lei 9.434/1997, art. 8º
  Correção:

## Conteúdo do mais-vida-02 (03/12/2026)

Textos vindos de `src/content/mv/` (cópia do `mais-vida-02`). Só as trocas abaixo foram feitas sobre o original.

### 1. Adaptações sobre o texto original

| Arquivo | Antes | Depois |
|---|---|---|
| `brainDeath.ts` | depende 100% do aparelho ventilador | depende totalmente do aparelho ventilador |
| `brazil.ts` | são 100% custeados pelo SUS. | são custeados pelo SUS. |
| `consent.ts` | solidário e 100% gratuito, | solidário e gratuito, |
| `faq.ts` | é 100% gratuito pelo Sistema Único | é gratuito pelo Sistema Único |
| `protocol.ts` | Protocolo CFM nº 2.173/2017 | Resolução CFM nº 2.173/2017 |
| `protocol.ts` | garantindo segurança absoluta antes | garantindo segurança antes |
| `team.ts` | Protocolo CFM & Legislação SNT/SUS | Resolução CFM & Legislação SNT/SUS |
| `quiz.ts` (QUIZ[1].explanation) | O protocolo CFM exige 2 exames clínicos | A Resolução CFM exige 2 exames clínicos |

A última linha não estava na lista da spec: a frase proibida "protocolo cfm" (`content.spec.ts`) a pegou, então recebeu a mesma troca de "Protocolo" por "Resolução".

Também: o parceiro passa a ser "Sociedade Paraibana de Nefrologia" (`equipe.ts` e `alt` da logo em `logos.ts`), os papéis da equipe seguem o `TEAM` do mv, e os links internos de `home.ts` viraram âncoras (`#transplantes`, `#relatos`).

### 2. Textos novos de `src/content/blocos.ts`

- Rim: eyebrow "Em destaque"; título "Transplante de rim"; intro "Doença renal crônica, compatibilidade e como o transplante muda a vida de quem faz hemodiálise."
- Processo de doação: eyebrow "Passo a passo"; título "Processo de doação"; intro "Quando um órgão pode ser doado, como o Brasil organiza a doação e como contar sua vontade à família."
- Eyebrows novos dos demais blocos: "O básico" (Transplantes), "Histórias" (Relatos), "Tire suas dúvidas" (Dúvidas), "Teste-se" (Quiz), "Quem fez" (Sobre). Títulos e introduções deles vêm de `ROUTES`.

### 3. Trechos marcados `REVISAR` (15)

Os 12 primeiros levam `REVISAR (feedback 2026-12)`; os três últimos, outros marcadores do original.

1. `brainDeath.ts`, `DONATION_SAFEGUARDS`: texto novo. Pergunta à equipe: vale citar que tecidos como as córneas também podem ser doados após a parada do coração? A abertura fala só de órgãos.
2. `home.ts`, `HERO.subtitle`: "Entenda como funciona o transplante, quando um órgão pode ser doado e por que conversar com a família faz diferença — especialmente para os milhares de pacientes que esperam um rim."
3. `home.ts`, `intro` de "O que é um transplante?": "Transplante é a cirurgia que substitui um órgão ou tecido que parou de funcionar por um saudável, vindo de um doador."
4. `home.ts`, card `quem-precisa`, `text`: "Pessoas cujos rins, fígado, coração, pulmões ou outros órgãos deixaram de funcionar por causa de uma doença. Para muitas delas, o transplante é o melhor tratamento — às vezes, o único."
5. `home.ts`, card `de-onde-vem`, `text`: "De doadores vivos, que podem doar um rim ou parte do fígado, ou de doadores falecidos, depois que a morte é confirmada e a família autoriza."
6. `home.ts`, card `quem-paga`, `text`: "No Brasil, o SUS cobre todo o processo — exames, cirurgia e os remédios depois do transplante."
7. `home.ts`, `LIFE_IMPACT.intro`: "O transplante devolve rotina, trabalho e tempo com quem a gente ama. Veja o antes e o depois de algumas histórias."
8. `home.ts`, `STORYBOARD_SECTION.intro`: "Um resumo com legenda e narração opcional: o que é um transplante, quando um órgão pode ser doado, a fila do rim e o papel da família."
9. `navigation.ts`, `/transplantes`, `description`: "Veja o que pode ser doado, a diferença entre doador vivo e falecido e, em destaque, como o transplante de rim muda a vida de quem faz hemodiálise."
10. `navigation.ts`, `/quando-doar`, `description`: "Entenda as garantias que existem antes de qualquer doação, o que é morte encefálica e como o protocolo do CFM confirma o diagnóstico com segurança."
11. `site.ts`, `SITE_SUMMARY`: "Mais Vida é um portal educativo da Universidade Federal da Paraíba e da Sociedade Paraibana de Nefrologia. Aqui você entende o que é um transplante, quando um órgão pode ser doado, como funciona a doação no Brasil e por que o transplante de rim muda vidas. No Brasil, quem autoriza a doação é a família. Por isso, converse hoje com quem você ama."
12. `storyboard.ts`, `STORYBOARD`: capítulos 1 (`transplante`) e 2 (`quando-doar`), com título, texto e legenda.
13. `faq.ts`, `duracao-cirurgia-internacao`, `answer`: validar os valores (3 a 4 h; dias a pouco mais de uma semana) com a equipe. "A cirurgia costuma durar algumas horas (em geral de 3 a 4 h). A internação costuma ir de alguns dias a pouco mais de uma semana, conforme o caso e o serviço."
14. `myths.ts`, `comercio-de-orgaos`, `explanation` (REVISAR B10): confirmar a fonte de "auditada pelo Ministério Público" ou reescrever.
15. `organs.ts`, `DONOR_TYPES.living.text` (REVISAR B9): a doação de medula óssea não segue a regra de parentesco até o 4º grau (REDOME).

## Relatos e cartas reais (22/12/2026)

> **Substitui a seção 8.** Pedido do Pedro: trocar os 6 relatos fictícios e as 2 cartas fictícias de `stories.ts` por histórias reais. Sai o aviso "Histórias ilustrativas… nomes fictícios"; entra `DISCLAIMERS.storiesSource` ("Histórias reais, publicadas na imprensa e em canais oficiais e resumidas pela equipe…").

Regras: nenhum relato de quem era menor de idade na matéria e nenhum detalhe que ajude a identificar um doador falecido (LGPD e sigilo da Lei 9.434/1997; decisão de 22/12/2026, que tirou o relato de uma adolescente de 16 anos). O antes e o depois são resumos da equipe, em terceira pessoa (nenhuma fala atribuída à pessoa); fatos conferidos na página de origem em 22/12/2026; idade na data da matéria; cada cartão tem link para a matéria. Nas cartas, trecho literal com menos de 15 palavras. Conferir cada resumo com a matéria e marcar.

- [ ] Alex Carneiro, 41 anos em 2015, Paraíba: rim em 2009, após 8 anos de hemodiálise; em 2015 estudava, trabalhava e viajava — fonte: Jornal da Paraíba, 08/02/2015
  Correção:
- [ ] Rafael Pereira de Souza, 42 anos em 2026, Fortaleza (CE): rim doado pela filha Eduarda (21), jan/2026, HUWC; 14 anos de hemodiálise, ~8 na fila — fonte: Diário do Nordeste, 03/09/2026
  Correção:
- [ ] Ramon Fernandes (idade não informada), João Pessoa (PB): coração, mar/2024, doador de Campina Grande; 1 ano e meio internado — fonte: A União, 16/09/2024
  Correção:
- [ ] Antônio Severino da Silva, 54 anos em 2026, Maranhão: parte do fígado doada pela irmã Rosângela, jan/2026, HU-UFMA (1º intervivos entre adultos no Nordeste) — fonte: UFMA, 30/01/2026
  Correção:
- [ ] Marcelo Fontes Higino Júnior, 25 anos em 2022, João Pessoa (PB): córnea pelo SUS em 2021; ceratocone, ~2,5 anos de espera — fonte: A União, 02/05/2022 (e 04/08/2021)
  Correção:
- [ ] Maria Lopes de Sousa, 40 anos em 2021, Itaporanga (PB): córneas de doador falecido, jun/2021, Campina Grande; preparo com células-tronco da conjuntiva do filho Emanuel (19) — fonte: A União, 28/06/2021
  Correção:
- [ ] Carta de Nielsen de Alencar, 40, à família do doador (15 anos de hemodiálise) — fonte: Diário do Nordeste, "Cartas de Presente", 25/12/2019
  Correção:
- [ ] Carta de Fabieldo Tôrres, 39, transplantado de coração, ao doador — mesma fonte
  Correção:
- [ ] "O que muda depois do transplante" (`home.ts`, `LIFE_IMPACT.storyIds`) mostra Alex, Ramon e Marcelo.
  Correção:
