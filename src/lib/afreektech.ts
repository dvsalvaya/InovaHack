import type { Course } from "./courses";
import braids from "@/assets/demo-braids.asset.json";
import makeup from "@/assets/demo-makeup.asset.json";
import barber from "@/assets/demo-barber.asset.json";
import curls from "@/assets/demo-curls.asset.json";
import nails from "@/assets/demo-nails.asset.json";

export const moverAudience = "Para pessoas negras (pretas ou pardas) a partir de 18 anos.";
export const moverEnrollment =
  "No site do MOVER, escolha um combo que inclua esta trilha. Confira a disponibilidade e siga as orientações para a inscrição gratuita.";
export const moverUrl = "https://mover.afreektech.com.br/";
const mover = {
  category: "complementary",
  provider: "Afreektech × MOVER",
  format: "Online",
  audience: moverAudience,
  enrollment: moverEnrollment,
  url: moverUrl,
} as const;

export const opportunity: Course = {
  category: "complementary",
  area: "Empreendedorismo",
  slug: "afreektech-sao-goncalo",
  provider: "Afreektech × Petrobras",
  title: "Empreendedorismo e tecnologia em São Gonçalo",
  format: "Trilhas online e presencial",
  cover: "/bairro.webp",
  audience:
    "Seleção para quem tem 18 anos ou mais na matrícula e mora em Itaóca, Gradim, Boa Vista ou Praia das Pedrinhas.",
  description:
    "Aprenda a apresentar seus serviços, organizar custos e pedidos e usar ferramentas digitais para alcançar novos clientes.",
  intro: [
    {
      title: "Quem encontra o seu trabalho?",
      body: "Rita faz bolos por encomenda em São Gonçalo. Hoje, quase todo pedido vem de alguém que já conhece sua família.",
    },
    {
      title: "Uma vitrine no celular",
      body: "Ela reúne fotos dos bolos, descreve os sabores e explica quanto tempo precisa para preparar uma encomenda.",
    },
    {
      title: "O que acontece depois do pedido?",
      body: "Além da divulgação, Rita quer organizar a agenda e entender os custos de cada receita. A formação reúne esses temas e aborda a formalização do negócio.",
    },
  ],
  topics: [
    "Apresentar seu trabalho nas redes e no atendimento",
    "Usar ferramentas digitais e inteligência artificial",
    "Organizar custos, preços, agenda e pedidos",
    "Conhecer o processo de formalização como MEI",
  ],
  enrollment:
    "Confira as turmas e os critérios na página do projeto em São Gonçalo. É necessário ter CPF regular e documento com foto. A equipe do programa seleciona os participantes.",
  faq: [
    "Preciso ter CNPJ para me inscrever?",
    "Não. O programa também atende quem trabalha na informalidade. Consulte as condições de cada etapa no site oficial.",
  ],
  url: "https://rio.afreektech.com.br/",
};

export const moverTracks: Course[] = [
  {
    ...mover,
    area: "Marketing",
    slug: "ia-marketing-digital",
    title: "IA & Marketing Digital",
    cover: makeup.url,
    description:
      "Explore como a inteligência artificial pode ajudar a planejar campanhas, criar conteúdo e divulgar serviços.",
    intro: [
      {
        title: "Agenda de festas",
        body: "Kel quer divulgar os horários disponíveis para maquiagem de festa. Ela tem boas fotos, mas trava na hora de escrever a legenda.",
      },
      {
        title: "Do pedido ao rascunho",
        body: "Ela descreve para uma ferramenta de IA o serviço, a ocasião e o público que quer alcançar. Recebe sugestões de texto para as redes.",
      },
      {
        title: "A voz de quem atende",
        body: "Kel revisa as informações e adapta o texto ao jeito como conversa com as clientes. A trilha explora essa combinação de criação e tecnologia.",
      },
    ],
    topics: [
      "Planejar a comunicação digital",
      "Desenvolver ideias de conteúdo com IA",
      "Usar dados para avaliar campanhas",
    ],
    faq: [
      "É uma trilha de programação?",
      "O foco aqui é a aplicação de IA na comunicação e no marketing digital.",
    ],
  },
  {
    ...mover,
    area: "Vendas",
    slug: "vendas-b2b",
    title: "Vendas B2B",
    cover: barber.url,
    description:
      "Aprenda a apresentar seu serviço a empresas, entender o que elas precisam e construir relações comerciais.",
    intro: [
      {
        title: "Um cliente diferente",
        body: "Rafa recebeu um convite para levar a barbearia a um evento de uma empresa do bairro.",
      },
      {
        title: "Entender a demanda",
        body: "Antes de enviar uma proposta, ele quer saber quantas pessoas serão atendidas, em quais horários e com qual estrutura.",
      },
      {
        title: "Uma proposta clara",
        body: "Rafa organiza as respostas e explica o que consegue entregar. A trilha trata da venda para empresas, também chamada de B2B.",
      },
    ],
    topics: [
      "Identificar oportunidades comerciais",
      "Entender as necessidades de uma empresa",
      "Apresentar o valor de uma proposta",
    ],
    faq: ["O que significa B2B?", "É a venda de um produto ou serviço de um negócio para outro."],
  },
  {
    ...mover,
    area: "Marketing",
    slug: "creator-economy",
    title: "Creator Economy",
    cover: curls.url,
    availability: "Consulte a liberação desta trilha no combo.",
    description:
      "Conheça formas de criar conteúdo, construir uma marca pessoal e transformar conhecimento em oportunidades de trabalho.",
    intro: [
      {
        title: "Uma pergunta que sempre volta",
        body: "Luana recebe a mesma pergunta no salão toda semana. Como manter a definição dos cachos no dia seguinte?",
      },
      {
        title: "Da conversa à publicação",
        body: "Com autorização da cliente, ela registra uma finalização e prepara uma sequência curta de dicas.",
      },
      {
        title: "Um portfólio com identidade",
        body: "As publicações ajudam outras pessoas a conhecer o trabalho de Luana. A trilha aborda criação de conteúdo e desenvolvimento de negócios digitais.",
      },
    ],
    topics: [
      "Explorar formatos de conteúdo",
      "Construir uma presença digital reconhecível",
      "Conhecer oportunidades na economia dos criadores",
    ],
    faq: [
      "Como saber quando posso começar?",
      "Consulte a oferta atual no site do MOVER. A liberação do conteúdo pode ocorrer depois da inscrição no combo.",
    ],
  },
  {
    ...mover,
    area: "Vendas",
    slug: "e-commerce-de-guerrilha",
    title: "E-commerce de Guerrilha",
    cover: "/estetica.webp",
    availability: "Consulte a liberação desta trilha no combo.",
    description:
      "Conheça a rotina de uma loja online, da criação dos anúncios ao acompanhamento dos pedidos e do estoque.",
    intro: [
      {
        title: "Uma loja além do balcão",
        body: "Ana vende produtos de cuidados pessoais no espaço onde atende. Os clientes querem fazer pedidos pelo celular.",
      },
      {
        title: "Uma oferta fácil de entender",
        body: "Ela fotografa cada produto e reúne informações sobre tamanho, preço e entrega.",
      },
      {
        title: "Depois da primeira venda",
        body: "Ana precisa acompanhar o que vendeu e o que ainda está disponível. A trilha apresenta a operação de vendas pela internet.",
      },
    ],
    topics: [
      "Organizar a presença comercial online",
      "Conhecer plataformas de venda e anúncios",
      "Acompanhar pedidos e estoque",
    ],
    faq: [
      "A trilha já está disponível?",
      "Confira a data de liberação no site do programa antes de escolher o combo.",
    ],
  },
  {
    ...mover,
    area: "Tecnologia",
    slug: "ia-no-dia-a-dia",
    title: "IA no Dia a Dia",
    cover: braids.url,
    description:
      "Descubra como usar IA para criar textos e imagens e organizar tarefas recorrentes.",
    intro: [
      {
        title: "Mensagens entre atendimentos",
        body: "Dandara responde várias vezes por dia quanto tempo demora cada estilo de trança e como marcar um horário.",
      },
      {
        title: "Um ponto de partida",
        body: "Ela usa uma ferramenta de IA para organizar perguntas frequentes e rascunhar respostas sem incluir dados de clientes.",
      },
      {
        title: "Revisão antes de enviar",
        body: "Dandara confere preços e horários e adapta a mensagem. A trilha apresenta usos cotidianos dessas ferramentas.",
      },
    ],
    topics: [
      "Elaborar pedidos para ferramentas de IA",
      "Criar rascunhos de textos e imagens",
      "Organizar tarefas da rotina profissional",
    ],
    faq: ["Preciso de experiência em tecnologia?", "O programa MOVER não exige formação prévia."],
  },
  {
    ...mover,
    area: "Tecnologia",
    slug: "transformacao-digital",
    title: "Transformação Digital",
    cover: nails.url,
    description:
      "Veja como ferramentas digitais podem melhorar processos de atendimento e organização do trabalho.",
    intro: [
      {
        title: "Duas clientes no mesmo horário",
        body: "Jéssica marcou uma cliente pelo celular e outra na agenda de papel. Só percebeu o conflito na véspera.",
      },
      {
        title: "Onde a informação se perde?",
        body: "Ela observa como cada pedido chega, quem confirma o horário e onde registra as mudanças.",
      },
      {
        title: "Um processo mais simples",
        body: "Uma agenda compartilhada pode reunir essas informações. A trilha aborda como repensar processos com tecnologia.",
      },
    ],
    topics: [
      "Reconhecer dificuldades nos processos de trabalho",
      "Explorar ferramentas digitais",
      "Planejar mudanças na rotina do negócio",
    ],
    faq: [
      "A formação serve para pequenos negócios?",
      "Sim. O programa contempla também empreendedores que querem usar tecnologia no trabalho.",
    ],
  },
  {
    ...mover,
    area: "Tecnologia",
    slug: "carreiras-em-tech",
    title: "Carreiras em Tech",
    cover: "/bairro.webp",
    description:
      "Explore áreas de trabalho em tecnologia e entenda como apresentar suas experiências ao buscar novas oportunidades.",
    intro: [
      {
        title: "Uma mudança de área",
        body: "Pedro organiza os pedidos de uma loja do bairro e quer saber como aproveitar essa experiência em tecnologia.",
      },
      {
        title: "Habilidades que já existem",
        body: "Ao revisar o que faz, ele percebe que registra problemas, orienta clientes e acompanha soluções.",
      },
      {
        title: "Um caminho profissional",
        body: "Pedro quer entender em quais funções essas habilidades são úteis. A trilha apresenta possibilidades de carreira e formas de comunicar sua experiência.",
      },
    ],
    topics: [
      "Conhecer funções em tecnologia",
      "Identificar habilidades e interesses profissionais",
      "Apresentar sua trajetória e planejar próximos passos",
    ],
    faq: [
      "A formação garante emprego?",
      "Não. A formação é uma oportunidade de aprendizagem. Contratações dependem de processos seletivos.",
    ],
  },
  {
    ...mover,
    area: "Tecnologia",
    slug: "ciencia-de-dados",
    title: "Ciência de Dados",
    cover: "/salao.webp",
    description:
      "Aprenda a organizar informações e identificar padrões que ajudam a tomar decisões no trabalho.",
    intro: [
      {
        title: "Quais horários têm mais procura?",
        body: "Neide quer ampliar o horário do salão. Para começar, ela consulta os últimos meses da agenda.",
      },
      {
        title: "Uma pergunta por vez",
        body: "Ela organiza a quantidade de atendimentos por dia da semana e compara os horários de maior movimento.",
      },
      {
        title: "Um padrão na agenda",
        body: "Neide percebe que o movimento muda ao longo do mês. A trilha explora como transformar registros em informações úteis.",
      },
    ],
    topics: [
      "Organizar dados para análise",
      "Formular perguntas e identificar padrões",
      "Interpretar resultados para apoiar decisões",
    ],
    faq: [
      "Qual é o nível da trilha?",
      "O catálogo da Afreektech indica nível intermediário para Ciência de Dados.",
    ],
  },
];
