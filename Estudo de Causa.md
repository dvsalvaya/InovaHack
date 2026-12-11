---
tags: [inovahack, estudo-de-causa, credito, beleza, periferia]
projeto: "InovaHack Rio 2026"
trilha: "Inclusão Sociourbana"
time: "Vini, Jeane, Jéssica, Davi"
atualizado: 2026-12-11
---

# Estudo de Causa: histórico de atendimentos como caminho para crédito

Este documento junta, num lugar só, a tese do projeto, a arquitetura proposta, os dados levantados e uma **análise crítica** que aponta onde a ideia é frágil. O objetivo é que o time inteiro chegue ao pitch de domingo sabendo o que defendemos, com que provas, e onde a banca pode nos derrubar.

## Como ler

Separamos todo conteúdo em três tipos. Mantenham essa separação no pitch e nos slides.

| Tipo | O que é | Como falar |
| :--- | :--- | :--- |
| **Fato** | Pesquisa publicada ou norma citada, com fonte | "Segundo o BNDES..." |
| **Cenário** | Conta feita por nós, com premissas declaradas | "Num cenário em que..." |
| **Hipótese** | O que acreditamos, mas ainda precisa ser testado | "Nossa hipótese é..." |

> ⚠️ **Aviso de verificação.** Parte deste conteúdo veio de um dossiê compilado com ajuda de IA. Os selos de confiança desse dossiê foram **autoatribuídos**. Itens marcados com ⚠️ **não foram conferidos** na fonte. A lista completa está na seção 9. Nada marcado com ⚠️ vai para o palco sem checagem.

---

## 1. Resumo em cinco linhas

- **Dor:** empreendedoras de beleza da periferia não conseguem crédito porque o trabalho delas não gera histórico que os bancos consigam avaliar.
- **Solução:** cada atendimento confirmado pela cliente vira histórico; o histórico vira uma ficha que a profissional autoriza um credor a consultar.
- **Posição regulatória:** a plataforma **não empresta**. Quem decide e concede o crédito é a instituição parceira.
- **Ponto forte:** a dor humana é real e bem documentada.
- **Ponto fraco:** ainda não provamos que falta de informação é o gargalo, nem que um credor aceitaria a ficha. Isso é **hipótese** e deve ser apresentado assim.

---

## 2. A dor (Fato)

Empreendedoras de beleza da periferia (manicures, trancistas, cabeleireiras, designers de sobrancelha, esteticistas) trabalham, em grande parte, sozinhas e sem conta bancária do negócio. Recebem em dinheiro e em Pix na conta pessoal, misturado com transferências da família.

| Indicador | Valor | Fonte | Ressalva |
| :--- | :--- | :--- | :--- |
| Sem conta bancária **do negócio** | 70% | BNDES Periferias, Rocinha Empreende (1.670 negócios, set–out/2026) | Nunca dizer "70% sem conta bancária". É sem conta **do negócio**. |
| Faturamento médio mensal | Mulheres R$ 4.060 × homens R$ 6.060 (33% menor) | BNDES Periferias, Rocinha | Faturamento **bruto**, de todos os setores, não lucro. |
| Beleza entre os negócios | 28% (83% liderados por mulheres) | BNDES Periferias, Rocinha | — |
| Capital próprio / sem capital semente | 84% / 95% | BNDES Periferias, Rocinha | 84% se financiarem sozinhas também pode indicar que não querem dívida (ver seção 8). |
| Sem crédito formal | 63% | Instituto Acredita, 8 favelas do Rio (via InfoMoney, fev/2026) | Amostra e lista de favelas não divulgadas. Estudo de vários setores. |
| Conseguem estimar a receita do mês | 28% | Instituto Acredita | Mesma ressalva. |
| Negócio é a única renda | 85% | Instituto Acredita | Mesma ressalva. |
| Investimento inicial médio, MEI de beleza | R$ 4.905,68 | Sebrae-SP, 800 MEIs | Recorte de MEIs formalizados em SP. Ano da pesquisa a confirmar. Usar como ordem de grandeza. |
| Sobrevivência do MEI em 5 anos | ~41,5% | Sebrae | Não citar mês/ano de publicação sem conferir. |
| Uso de WhatsApp como canal principal | 82% | Sebrae, Pulso dos Pequenos Negócios ⚠️ | Pequenos negócios em geral. |

**Por que as maquininhas não resolvem (Fato, com ressalva ⚠️):** o crédito de adquirentes (Stone, InfinitePay, Mercado Pago, SumUp) se apoia nos recebíveis de cartão, registrados em registradoras autorizadas pelo Banco Central, com trava sobre as vendas futuras. Dinheiro vivo e Pix para pessoa física não geram esses recebíveis. Quem não usa maquininha fica fora desse crédito.

---

## 3. A solução proposta

1. **Agenda pelo WhatsApp:** a profissional registra o atendimento (data, serviço, valor). A cliente não precisa baixar app nem criar senha.
2. **Confirmação da cliente:** um link ou botão no WhatsApp. Antes do atendimento, serve de lembrete contra faltas; depois, confirma que o atendimento aconteceu.
3. **Histórico e score:** de 3 a 6 meses de atendimentos viram indicadores (seção 5).
4. **Ficha para o credor:** com autorização expressa da profissional, uma instituição consulta a ficha por PDF assinado ou API. Sem dados das clientes, só números agregados.

### Diferencial (com cuidado)

Já existe quem ligue agenda de beleza a crédito: **Stone + Trinks**, **Avec** (Vale Rápido, para salões) e, nos EUA, **Square** e **Vagaro**. Todos dependem de maquininha ou de salão estruturado.

A frase segura para o pitch é:

> "**Não encontramos** no Brasil quem transforme o histórico de atendimentos da profissional autônoma da periferia, que recebe em Pix pessoal e dinheiro, num histórico de crédito portátil."

Nunca dizer "ninguém faz". Uma afirmação negativa absoluta é fácil de derrubar.

Outros nomes do mercado, para referência ⚠️ (situações relatadas no dossiê, não conferidas): FinMatch (começou em beleza, hoje é correspondente de crédito amplo), Beautyfull (descontinuada), Zippi (capital de giro via Pix, recusa CPF negativado), Booksy, Singu e GetNinjas (não oferecem crédito), Quipu (score alternativo via WhatsApp na América Latina hispânica).

---

## 4. O que o credor exige (arquitetura de aceitação)

### 4.1 Quem pode aceitar primeiro

Um banco grande não aceita um score novo sem histórico de inadimplência para comparar. A ordem realista é:

1. **Piloto:** operadores de microcrédito produtivo orientado (PNMPO, Lei 13.636/2018), que já aceitam provas alternativas (visita do agente, caderninho, extratos, fotos do local). Candidatos no Rio: AgeRio ⚠️, programa Acredita no Primeiro Passo, bancos comunitários (Preventório em Niterói, Mumbuca em Maricá) ⚠️, cooperativas de crédito, OSCIPs.
2. **Escala:** bancos comerciais e fundos, só depois que um piloto provar que o score separa bom e mau pagador.

**Atenção:** o Crediamigo (BNB) é referência de modelo, mas atua no Nordeste e não é credor disponível no Rio.

### 4.2 Três níveis de prova para cada atendimento

| Nível | O que comprova | Peso no histórico |
| :--- | :--- | :---: |
| **Ouro** | Agendamento + confirmação da cliente + pagamento Pix conciliado | 100% |
| **Prata** | Agendamento feito antes + confirmação da cliente em outro aparelho | 50–70% (Hipótese) |
| **Bronze** | Lançamento manual, sem confirmação | 0% para crédito. Só serve à gestão da profissional |

### 4.3 Travas contra fraude

1. Separar receita conciliada (Ouro) de receita só confirmada (Prata).
2. Limite de atendimentos por cliente por mês, compatível com o serviço (unha semanal, cabelo quinzenal ou mensal).
3. Alerta para lançamentos em lote, horários sobrepostos e saltos de volume logo antes do pedido de crédito.
4. Cruzamento de aparelhos e chaves Pix para achar "clientes" que são a própria profissional.
5. Em salão-parceiro (Lei 13.352/2016), registrar só a parte que fica com a profissional.

### 4.4 Modelos de operação

| Modelo | Como funciona | Para nós |
| :--- | :--- | :--- |
| **Só relatório/API** | A plataforma entrega a ficha; o credor paga pela consulta | Mais simples para o MVP |
| **Correspondente digital** (Res. CMN 4.935) | A plataforma recebe e encaminha propostas em nome da instituição, sem autonomia comercial própria | Permite comissão, mas exige contrato e certificação |
| **Crédito embutido (BaaS)** | Instituição regulada opera o crédito dentro da plataforma | O parceiro vai exigir controles de nós |
| **Virar credor (SCD)** | Fintech que empresta com dinheiro próprio, com autorização do Banco Central | Inviável para nós. ⚠️ A norma da SCD mudou (Res. 4.656 revogada a partir de 1/1/2025 pela Res. CMN 5.177). Conferir a regra vigente. |

Evitar no nome da plataforma palavras como Banco, Financeira, Crédito, Empréstimos e Financiamentos, típicas de instituição financeira.

**Open Finance e Cadastro Positivo não são o caminho do MVP.** O Open Finance compartilha dados que estão em instituições financeiras; agenda de beleza não está lá. No Cadastro Positivo, a "fonte" é quem concede crédito; uma agenda dificilmente se enquadra. ⚠️ O dossiê cita regras específicas (auditoria, patrimônio mínimo, proibição de repassar scores) que não conferimos.

---

## 5. Como medir o histórico

Janela de 3 a 6 meses. Dois números separados: **desempenho** (a operação é estável?) e **confiabilidade** (o registro é confiável?).

| Métrica | O que mede |
| :--- | :--- |
| **Receita mensal verificada (mediana)** | Ouro + Prata ponderado. Mediana, para dezembro não inflar o ano. |
| **Regularidade** | Semanas ativas no período e variação semana a semana |
| **Recorrência** | Parte da receita vinda de clientes que voltaram 2+ vezes (cliente identificada por código irreversível, nunca por nome) |
| **Tempo de histórico** | 0–2 meses: construindo; 3–5: microcrédito inicial; 6+: crédito maior |
| **Índice de confiabilidade** | Parte da receita com lastro Ouro, descontados alertas de fraude. O credor pode usar como nota de corte. |

Os pesos de cada métrica e o poder de prever inadimplência são **Hipótese**. Só um piloto calibra isso.

### Do histórico à parcela (Cenário)

Parcela máxima = receita verificada × margem líquida × comprometimento máximo.

- Margem líquida: 70% (em casa) ou 50% (material caro ou salão-parceiro). ⚠️ **Sem fonte.** Validar nas entrevistas.
- Comprometimento: 12–20% da renda líquida. ⚠️ **Sem fonte.** Validar com o credor.

**Exemplo fictício, "Maria":** receita verificada de R$ 3.600 → líquido de R$ 2.520 → parcela segura de R$ 302 a R$ 378. Comporta R$ 4.906 em 24 meses.
> Cuidado: a receita da Maria foi escolhida para caber no empréstimo. Na apresentação, deixar claro que é um exemplo ilustrativo, não um caso real.

### Parcelas (Cenário, contas conferidas em Python, Tabela Price sem IOF e tarifas)

| Valor | Prazo | 0,25% a.m. | 1,5% a.m. | 2,5% a.m. | 4,0% a.m. | 6,5% a.m. |
| :--- | :---: | ---: | ---: | ---: | ---: | ---: |
| R$ 2.000 | 12m | 169,39 | 183,36 | 194,97 | 213,10 | 245,14 |
| R$ 2.000 | 24m | 85,96 | 99,85 | 111,83 | 131,17 | 166,80 |
| R$ 4.906 | 12m | 415,51 | 449,78 | 478,27 | 522,74 | 601,32 |
| R$ 4.906 | 24m | 210,87 | 244,93 | 274,31 | 321,77 | 409,15 |
| R$ 10.000 | 12m | 846,94 | 916,80 | 974,87 | 1.065,52 | 1.225,68 |
| R$ 10.000 | 24m | 429,81 | 499,24 | 559,13 | 655,87 | 833,98 |

Referências de taxa usadas nas colunas, segundo o dossiê ⚠️: 0,25% a.m. (AgeRio), 4,0% a.m. (teto do PNMPO), 6,5% a.m. (crédito pessoal de mercado). 1,5% e 2,5% são cenários nossos.

Sobre um faturamento de R$ 4.060 (Rocinha), a parcela de R$ 4.906 em 24 meses pesa 6,0% a 6,8% (a 1,5–2,5% a.m.). A de R$ 10.000 pesa 12,3% a 13,8%.

Quantos atendimentos extras de R$ 80 pagam a parcela de R$ 244,93: **5 por mês** com margem de 70%, **7 por mês** com margem de 50%. Nunca calcular com margem de 100%.

---

## 6. Regras do MEI e outras normas ⚠️

Segundo o dossiê, ainda não conferido:
- Em dez/2026, o teto do MEI é R$ 81 mil/ano e 1 empregado.
- A LC 238/2026 ("Prospera MEI") elevaria o teto para R$ 110 mil e 2 empregados a partir de 1/1/2027.
- CNAEs de beleza: 9602-5/01 e 9602-5/02.
- Taxas citadas: Selic de 13,75%, Pronampe a Selic + 6% (exige DASN-SIMEI, exclui informais), Acredita a Selic + 2%, garantia do FGO até 100%.

Conferir tudo antes de usar.

---

## 7. LGPD e proteção de dados

- **Consentimento da profissional:** granular, com prazo e com opção de revogar.
- **Clientes finais:** o credor recebe só números agregados. Nunca nome, CPF ou telefone das clientes.
- **Decisão automatizada (LGPD Art. 20):** a profissional tem direito a revisão e a explicação dos critérios. ⚠️ O dossiê diz que o § 3º (revisão por pessoa) foi vetado; se for o caso, dizer que oferecemos revisão humana **por escolha**, não por obrigação. Conferir também a Nota Técnica 12/2025 da ANPD antes de citar.
- **Aviso na ficha:** "Este documento não garante aprovação. A decisão é da instituição financeira."

---

## 8. Análise crítica: onde a ideia pode cair

Isto é o que a banca pode perguntar. São objeções de raciocínio, em ordem de gravidade.

1. **O dado mais confiável já está no banco dela.** O nível Ouro (Pix conciliado) é o que o extrato da profissional já mostra. Um credor pode ver isso pelo Open Finance, com consentimento dela, sem nós. Nosso diferencial fica no dinheiro vivo (nível Prata), que é justamente o mais fácil de fraudar e o que pesamos menos.
2. **O Ouro nem sempre é Ouro.** Gerar QR Pix no app exige parceiro de pagamentos regulado. "Conciliar comprovante" é conferir imagem, e imagem se falsifica. Sem esse parceiro, quase tudo vira Prata.
3. **A confirmação da cliente é a hipótese mais frágil.** A cliente não ganha nada ao confirmar depois do atendimento. A trava de "aparelho diferente" falha com quem divide celular ou Wi-Fi. Uma amiga pode confirmar atendimentos que não aconteceram, e o banco sabe disso.
4. **Ninguém mostrou que o gargalo é falta de informação.** O próprio levantamento diz que a AgeRio exige avalista e que o Acredita resolve garantia com o FGO. Se o que trava é aval, dinheiro disponível ou medo de dívida, um score não destrava nada. Também falta provar que elas **querem** crédito: 84% se financiam sozinhas, e "não usar crédito formal" não é "querer crédito". Com só ~41,5% dos MEIs vivos em 5 anos, crédito para negócio frágil também pode fazer mal. Numa trilha de inclusão, essa pergunta é provável.
5. **A conta de receita não fecha fácil.** Uma comissão de 1–3% sobre R$ 4.906 dá entre R$ 49 e R$ 147 por contrato. Pagar aquisição, suporte e antifraude com isso exige milhares de contratos. Um piloto de 30–50 profissionais gera dezenas. E o microcrédito orientado exige orientação e plano de uso, então a ficha talvez não substitua a visita do agente.
6. **"Inédito" é uma afirmação negativa.** Fintechs grandes já usam Pix recebido como sinal de crédito para pessoa física. Também não provamos que o público opera só com dinheiro e Pix: o dado comprovado é "70% sem conta do negócio", não "não usam maquininha". E o uso de dinheiro vivo vem caindo.
7. **O exemplo da Maria é circular.** A receita foi escolhida para caber no empréstimo, e as margens e percentuais de comprometimento não têm fonte.
8. **Risco regulatório em aberto.** Vender a credores um score feito com dados de pessoas pode cair em regras além do Cadastro Positivo. Isto aqui não é parecer jurídico; antes de qualquer lançamento real, um advogado de regulação financeira precisa validar.

### O que sobrevive

- A **dor**: invisibilidade financeira de quem trabalha por conta própria.
- O **produto de entrada**: agenda com confirmação e lembrete pelo WhatsApp, útil para a profissional mesmo sem crédito.
- A **ideia de histórico portátil**, que pertence à profissional.

### Como apresentar no domingo

- O crédito entra como **hipótese a validar**, não como mecanismo provado.
- A plataforma **não empresta**: a decisão é do parceiro.
- Demo com credor **fictício, marcado como simulação**.
- Mostrar que conhecemos as fragilidades (itens 1 a 4) e como pretendemos testá-las.

---

## 9. Itens a conferir antes de usar no palco ⚠️

- [ ] Selic de 13,75% (Copom de dez/2026)
- [ ] LC 238/2026 (Prospera MEI) e datas de vigência dos novos tetos
- [ ] Taxas e condições da AgeRio (0,25% a.m., faixas, exigência de avalista)
- [ ] Condições do Acredita no Primeiro Passo e do FGO
- [ ] Res. Conjunta 21/2026 e a regra sobre repasse de scores no Open Finance
- [ ] Nota Técnica 12/2025 da ANPD e veto do § 3º do Art. 20 da LGPD
- [ ] Norma vigente da SCD (o dossiê cita a Res. CMN 5.050/2022; conferir com a Res. CMN 5.177)
- [ ] Situação atual de FinMatch, Beautyfull, Avec, Zippi
- [ ] Pesquisa Sebrae de WhatsApp (82%) e ano da pesquisa Sebrae-SP de beleza
- [ ] Bancos comunitários Preventório e Mumbuca: ainda operam crédito?

---

## 10. Próximos passos (até domingo)

**Entrevistas com profissionais (T1)**, pelo menos uma pergunta-chave:
> "O que hoje impede você de pegar um empréstimo: falta de documento, de avalista, de interesse ou medo de dívida?"

**Conversa com quem concede crédito (T2)**, levando a ficha de exemplo:
> "Você aceitaria esta ficha no lugar da visita, ou junto com ela? O que faltaria?"

**Para a banca (T6/T9):** preparar uma resposta curta e honesta para cada item da seção 8.

## Frases proibidas

1. "70% são desbancarizadas" → é **sem conta do negócio**.
2. Comparar R$ 4.060 (faturamento bruto, Rocinha) com rendimentos nacionais de cabeleireiros como se fossem a mesma coisa.
3. "Ninguém no Brasil faz isso" → "não encontramos".
4. "A plataforma concede crédito" → a decisão é da instituição parceira.
5. Crediamigo como opção no Rio.
6. "Já nos conectamos ao Open Finance / Cadastro Positivo."
7. Teto do MEI de R$ 110 mil como já vigente em 2026.
8. Ponto de equilíbrio com margem de 100%, ou prometer que o app aumenta a sobrevivência do negócio.

---

## Fontes principais

- BNDES Periferias, pesquisa Rocinha Empreende (2026), via bndes.gov.br, Agência Brasil e Poder360
- Instituto Acredita, pesquisa em 8 favelas do Rio, via InfoMoney (06/02/2026)
- Sebrae-SP, "Profissionais de beleza e estética" (800 MEIs)
- Sebrae, estudos de sobrevivência de empresas
- Resolução CMN 4.935 (correspondentes) e Resolução CMN 5.177 (que revogou a 4.656)
- Lei 13.636/2018 (PNMPO), Lei 12.414/2011 (Cadastro Positivo), Lei 13.709/2018 (LGPD), Lei 13.352/2016 (salão-parceiro)
- Doc de pesquisa do time: https://claude.ai/artifact/XJUyVXCidmPfbzMekbHXgS
