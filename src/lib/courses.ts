import { moverAudience, moverTracks, moverUrl, opportunity } from "./afreektech";
import nails from "@/assets/demo-nails.asset.json";
import braids from "@/assets/demo-braids.asset.json";
import makeup from "@/assets/demo-makeup.asset.json";
import barber from "@/assets/demo-barber.asset.json";
import curls from "@/assets/demo-curls.asset.json";

export type Course = {
  slug: string;
  area?: "Marketing" | "Vendas" | "Tecnologia" | "Empreendedorismo";
  audience?: string;
  availability?: string;
  category: "business" | "personal" | "complementary";
  title: string;
  provider: string;
  duration?: string;
  format: string;
  description: string;
  cover: string;
  intro: { title: string; body: string }[];
  topics: string[];
  enrollment: string;
  faq: [string, string];
  url: string;
};

const sebraeRJ = {
  category: "business",
  provider: "Sebrae RJ",
  format: "Online",
  enrollment:
    "Na loja do Sebrae RJ, confira se o curso aparece como gratuito. Entre na sua conta ou faça o cadastro e siga as instruções para concluir a inscrição.",
} as const;

const financialCourses: Course[] = [
  {
    category: "business",
    slug: "fluxo-de-caixa",
    title: "Fluxo de caixa para o seu negócio",
    provider: "Sebrae",
    duration: "2 horas",
    format: "WhatsApp",
    cover: nails.url,
    description:
      "Registre o que entra e sai do caixa e monte uma planilha para acompanhar seus pagamentos.",
    intro: [
      {
        title: "Um atendimento de R$ 80",
        body: "Jéssica fez as unhas de uma cliente e recebeu por Pix. No fim do dia, quanto desse dinheiro ainda estava no caixa?",
      },
      {
        title: "O material também entra na conta",
        body: "Jéssica pagou R$ 25 em materiais. Ao anotar essa saída junto dos R$ 80 recebidos, ela encontra um saldo de R$ 55.",
      },
      {
        title: "E o caminho até a cliente?",
        body: "Foram mais R$ 10 de transporte. Sobraram R$ 45 antes dos outros custos do trabalho.",
      },
      {
        title: "Do atendimento ao mês inteiro",
        body: "No curso, você aprende a registrar esses movimentos numa planilha e a acompanhar o saldo do negócio ao longo do mês.",
      },
    ],
    topics: [
      "Identificar pagamentos e recebimentos do negócio",
      "Usar o saldo de caixa para planejar compras",
      "Montar uma planilha de entradas e saídas",
    ],
    enrollment:
      "Na loja do Sebrae, confira o curso de fluxo de caixa, selecione a opção de aquisição gratuita e siga as orientações de cadastro e acesso pelo WhatsApp.",
    faq: ["Preciso de um computador?", "Você pode acompanhar o curso pelo WhatsApp no celular."],
    url: "https://loja.sebrae.com.br/fluxo-de-caixa-como-ferramenta-de-gest-o-financeira-para-sua-empresa-372000005124",
  },
  {
    category: "personal",
    slug: "financas-pessoais",
    title: "Gestão de finanças pessoais",
    provider: "Banco Central · EV.G",
    duration: "20 horas",
    format: "Online",
    cover: "/sobrancelhas.webp",
    description:
      "Organize o orçamento da casa, entenda o uso do crédito e planeje uma reserva. O curso oferece certificado pela Enap.",
    intro: [
      {
        title: "O dinheiro da casa e do trabalho",
        body: "Bia faz design de sobrancelhas. Quando os pagamentos das clientes se misturam com as compras de casa, fica difícil saber o que ainda pode gastar.",
      },
      {
        title: "Quanto entrou em casa?",
        body: "Bia começa pelo valor que retirou para si depois das despesas do negócio. Ela soma essa retirada às outras receitas da casa.",
      },
      {
        title: "O que já tem destino?",
        body: "Aluguel, mercado e transporte fazem parte do orçamento. Bia soma essas despesas e separa também o valor que gostaria de guardar.",
      },
      {
        title: "O orçamento fecha?",
        body: "Ao comparar o que recebe com o que gasta, Bia consegue planejar o mês. O curso também aborda crédito, dívidas e consumo consciente.",
      },
    ],
    topics: [
      "Organizar o orçamento pessoal e familiar",
      "Entender o crédito e o endividamento",
      "Planejar o consumo e conhecer formas de poupar",
    ],
    enrollment:
      "Na Escola Virtual de Governo, escolha “Inscreva-se”. Entre na sua conta ou faça o cadastro e siga as instruções da EV.G.",
    faq: [
      "Quem pode participar?",
      "O curso é aberto ao público. A EV.G oferece 30 dias para concluir as atividades após a inscrição.",
    ],
    url: "https://www.escolavirtual.gov.br/cursos/gestao-de-financas-pessoais",
  },
  {
    ...sebraeRJ,
    slug: "preco-de-vendas-para-beleza",
    title: "Preço de vendas para beleza",
    duration: "3 horas",
    cover: makeup.url,
    description:
      "Aprenda a definir preços de produtos e serviços de beleza considerando seus custos, a concorrência e o perfil da clientela.",
    intro: [
      {
        title: "Quanto cobrar pela maquiagem?",
        body: "Kel recebeu um pedido para maquiar três pessoas em uma festa. Antes de passar o orçamento, quer entender o que muda quando atende fora do salão.",
      },
      {
        title: "O que entra no preço",
        body: "Além dos produtos, Kel considera o tempo de preparação, o deslocamento e os materiais descartáveis de cada atendimento.",
      },
      {
        title: "Serviços diferentes, preços diferentes",
        body: "Uma cliente quer apenas a maquiagem. Outra pede também um teste antes da festa. Kel precisa explicar o que está incluído em cada opção.",
      },
      {
        title: "Conheça o mercado do bairro",
        body: "O curso apresenta os fatores que influenciam os preços no setor de beleza e mostra como considerar o que a clientela valoriza.",
      },
    ],
    topics: [
      "Entender como o preço afeta a competitividade",
      "Identificar custos de produtos e serviços de beleza",
      "Considerar tendências do setor e o perfil dos clientes",
    ],
    faq: [
      "O curso também aborda produtos?",
      "Sim. O conteúdo inclui serviços de beleza e a venda de produtos, como cosméticos.",
    ],
    url: "https://rj.loja.sebrae.com.br/preco-de-vendas-para-beleza-1-372000069337",
  },
  {
    ...sebraeRJ,
    slug: "gestao-financeira",
    title: "Gestão financeira",
    duration: "10 horas",
    cover: barber.url,
    description:
      "Separe as contas pessoais das despesas do negócio e aprenda a interpretar os números que mostram como a empresa está indo.",
    intro: [
      {
        title: "A barbearia vive cheia",
        body: "Rafa atende o dia inteiro, mas tem dificuldade para saber quanto a barbearia rende por mês.",
      },
      {
        title: "Duas contas misturadas",
        body: "No mesmo extrato aparecem as compras do mercado de casa, as lâminas e a conta de luz da barbearia.",
      },
      {
        title: "Cada gasto no seu lugar",
        body: "Ao separar as despesas pessoais, Rafa enxerga melhor quanto custa manter a barbearia aberta.",
      },
      {
        title: "Dos registros às decisões",
        body: "O curso mostra como organizar as informações financeiras e usá-las para acompanhar os resultados do negócio.",
      },
    ],
    topics: [
      "Conhecer os fundamentos da gestão financeira",
      "Distinguir gastos pessoais e empresariais",
      "Interpretar informações financeiras para tomar decisões",
    ],
    faq: [
      "Serve para quem está começando?",
      "Sim. O curso apresenta conceitos básicos para quem começou a empreender ou quer organizar melhor as contas da empresa.",
    ],
    url: "https://rj.loja.sebrae.com.br/gest-o-financeira-1-372000026927",
  },
  {
    ...sebraeRJ,
    slug: "renegociacao-de-dividas",
    title: "Renegociação de dívidas",
    duration: "3 horas",
    cover: curls.url,
    description:
      "Entenda a diferença entre dívida e atraso no pagamento e saiba como se preparar para conversar com os credores.",
    intro: [
      {
        title: "Um mês com menos clientes",
        body: "Luana teve vários cancelamentos no salão. Uma fatura venceu e ela ainda tem parcelas de equipamentos para pagar.",
      },
      {
        title: "O que já venceu?",
        body: "Luana quer distinguir as parcelas que ainda estão em dia da conta que ficou para trás.",
      },
      {
        title: "Antes de conversar com o fornecedor",
        body: "Para entender sua situação, ela reúne os vencimentos, os valores das contas e a previsão de recebimentos.",
      },
      {
        title: "Como avaliar uma proposta",
        body: "O curso aborda a reorganização das finanças e a preparação para buscar um acordo possível para quem deve e para quem recebe.",
      },
    ],
    topics: [
      "Diferenciar compromisso financeiro, dívida e inadimplência",
      "Analisar a situação financeira antes de negociar",
      "Conhecer caminhos para reestruturar as finanças",
    ],
    faq: [
      "O curso trata apenas de dívidas da empresa?",
      "O conteúdo aborda situações de endividamento na vida pessoal e nos negócios.",
    ],
    url: "https://rj.loja.sebrae.com.br/renegociac-o-de-dividas-1-372000069343",
  },
  {
    ...sebraeRJ,
    slug: "microcredito-consciente",
    title: "Microcrédito consciente",
    duration: "4 horas",
    cover: "/estetica.webp",
    description:
      "Conheça os requisitos do microcrédito, as etapas da solicitação e os critérios que as instituições analisam.",
    intro: [
      {
        title: "Uma maca para atender em casa",
        body: "Ana quer comprar uma maca portátil para atender em outros bairros. Ela ouviu falar de microcrédito e quer saber como funciona.",
      },
      {
        title: "O que a instituição pergunta?",
        body: "Ana quer entender quais informações sobre o negócio podem ser solicitadas e como a instituição avalia um pedido.",
      },
      {
        title: "O equipamento e as contas do mês",
        body: "Outra dúvida é como uma parcela entraria no orçamento do negócio nos meses com menos atendimentos.",
      },
      {
        title: "Entenda o processo",
        body: "O curso explica como funciona a análise de crédito, quem oferece microcrédito e qual é o papel do planejamento nessa decisão.",
      },
    ],
    topics: [
      "Conhecer a finalidade e os requisitos do microcrédito",
      "Entender os cinco critérios de análise conhecidos como 5 Cs",
      "Identificar as etapas da contratação e as instituições habilitadas",
    ],
    faq: [
      "A inscrição é um pedido de crédito?",
      "Não. A inscrição dá acesso ao curso. Ela não solicita nem garante a aprovação de crédito.",
    ],
    url: "https://rj.loja.sebrae.com.br/microcredito-consciente-1-372000027024",
  },
  {
    ...sebraeRJ,
    slug: "estrategia-financeira-para-o-crescimento",
    title: "Estratégia financeira para o crescimento",
    duration: "2 horas",
    cover: "/salao.webp",
    description:
      "Aprenda a avaliar se o negócio tem condições de crescer e a planejar os recursos necessários para a expansão.",
    intro: [
      {
        title: "Mais uma cadeira no salão?",
        body: "A agenda de Neide está lotada aos sábados. Ela pensa em ampliar o salão para atender mais gente.",
      },
      {
        title: "Além da compra inicial",
        body: "A mudança envolve equipamentos, materiais e novas despesas mensais. Neide quer entender quanto a ampliação exigiria do caixa.",
      },
      {
        title: "E durante a semana?",
        body: "O movimento de terça é bem diferente do de sábado. Neide quer saber se a demanda ao longo do mês sustentaria o novo espaço.",
      },
      {
        title: "Planeje a expansão",
        body: "O curso mostra como analisar a situação econômica de um pequeno negócio e identificar os recursos necessários para crescer.",
      },
    ],
    topics: [
      "Reconhecer fatores que influenciam o crescimento",
      "Analisar as condições atuais do negócio",
      "Avaliar a capacidade financeira para manter a expansão",
    ],
    faq: [
      "Preciso ter um plano de expansão pronto?",
      "O curso apresenta ferramentas para avaliar uma ideia de expansão e organizar o planejamento financeiro.",
    ],
    url: "https://rj.loja.sebrae.com.br/estrategia-financeira-para-o-crescimento-1-372000018036",
  },
];
export const moverOverview: Course = {
  audience: moverAudience,
  category: "complementary",
  slug: "afreektech",
  title: "Afreektech × MOVER",
  provider: "Movimento Black Money",
  format: "Online",
  cover: braids.url,
  description:
    "Cursos online de inteligência artificial, comércio eletrônico, marketing e vendas para profissionais e empreendedores negros.",
  intro: [
    {
      title: "Como mostrar seu trabalho?",
      body: "Dandara faz tranças no bairro. As clientes indicam o serviço para amigas, mas quem ainda não a conhece tem dificuldade para descobrir o que ela oferece.",
    },
    {
      title: "Da foto à primeira conversa",
      body: "Com autorização da cliente, Dandara publica uma foto das tranças. Na legenda, explica o estilo, o tempo do serviço e onde atende.",
    },
    {
      title: "Quando alguém pede um orçamento",
      body: "Ela prepara uma resposta com o que o serviço inclui e como marcar um horário. Assim, a pessoa sabe qual é o próximo passo.",
    },
    {
      title: "Qual assunto ajuda você hoje?",
      body: "Na Afreektech, você pode conhecer trilhas de marketing, vendas e tecnologia para divulgar seus serviços e chegar a novos clientes.",
    },
  ],
  topics: [
    "Marketing e divulgação de serviços",
    "Vendas e comércio eletrônico",
    "Inteligência artificial aplicada ao trabalho",
  ],
  enrollment:
    "Confira as trilhas disponíveis no site do programa, selecione “Quero me inscrever” e siga as orientações para escolher os cursos.",
  faq: [
    "Para quem é a formação?",
    "O programa é voltado a profissionais e empreendedores negros. Consulte as condições de participação na página da Afreektech × MOVER.",
  ],
  url: moverUrl,
};
export const courses = [opportunity, ...financialCourses, ...moverTracks];
export function findCourse(slug: string) {
  return slug === moverOverview.slug
    ? moverOverview
    : courses.find((course) => course.slug === slug);
}
function normalize(text: string) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}
export function matchesCourse(course: Course, query: string, area: string) {
  const topic = course.area ?? "Finanças";
  if (area !== "Todos" && area !== topic) return false;
  const content = normalize(
    [
      topic,
      course.title,
      course.provider,
      course.description,
      course.format,
      course.audience,
      ...course.topics,
      course.category === "complementary" ? "Movimento Black Money MBM BMinC" : "",
    ].join(" "),
  );
  return normalize(query)
    .trim()
    .split(/\s+/)
    .every((part) => content.includes(part));
}
