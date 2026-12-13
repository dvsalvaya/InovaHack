import { DEMO_PROFILE_IDS } from "./demo-profiles";

const people = [
  ["Jéssica Nails", "Manicure", "Rocinha", "Unhas em gel, fibra e esmaltação."],
  ["Tranças da Dandara", "Trancista", "Complexo do Alemão", "Box braids, nagô e twist."],
  ["Bia Sobrancelhas", "Designer de sobrancelha", "Morro do Estado", "Design com henna."],
  ["Salão da Tia Neide", "Cabeleireira", "Maré", "Corte, escova e coloração."],
  ["Luana Cachos", "Cabeleireira", "Maré", "Cachos e finalização."],
  ["Rafa Barber", "Barbeiro", "Rocinha", "Degradê e barba."],
  ["Kel Makeup", "Maquiadora", "Centro", "Maquiagem para festas."],
  ["Ana Estética", "Esteticista", "Icaraí", "Cuidados com a pele."],
  ["Nina Lash", "Lash designer", "Madureira", "Extensão clássica e manutenção de cílios."],
  ["Caio dos Cortes", "Barbeiro", "Bangu", "Corte infantil e masculino com hora marcada."],
  ["Sol Penteados", "Penteadista", "Santa Cruz", "Coques e penteados para noivas e madrinhas."],
  ["Yasmin Nail Art", "Manicure", "Gradim", "Decoração à mão livre e esmaltação em gel."],
  ["Estúdio Léo", "Colorista", "Penha", "Mechas e coloração para cabelos cacheados."],
  ["Mari Beauty", "Maquiadora", "Itaóca", "Maquiagem social e aulas de automaquiagem."],
] as const;

export const demoProviders = Array.from(DEMO_PROFILE_IDS, (id, index) => {
  const [display_name, profession, neighborhood, bio] = people[index]!;
  return {
    id,
    display_name,
    profession,
    profession_tags: [profession],
    neighborhood,
    bio,
    city: [11, 13].includes(index)
      ? "São Gonçalo"
      : [2, 7].includes(index)
        ? "Niterói"
        : "Rio de Janeiro",
    payment_methods:
      index === 2 ? ["pix", "arariboia"] : ["pix", index % 2 ? "debito" : "dinheiro"],
    is_provider: true,
    whatsapp: null,
    avatar_url: null,
    created_at: "2025-03-01",
    avg_rating: index === 0 ? 4.7 : 5,
    review_count: index === 0 ? 3 : 1,
  };
});

export function demoReviews(id: string) {
  const comments = [
    "Adorei o resultado e o cuidado com os detalhes!",
    "Muito pontual, recomendo.",
    "Vou voltar com certeza!",
  ];
  return comments
    .slice(0, demoProviders.find((p) => p.id === id)?.review_count ?? 0)
    .map((comment, i) => ({
      id: "review-" + i,
      author_id: "author-" + i,
      comment,
      rating: i === 1 ? 4 : 5,
      created_at: "2026-12-10T12:00:00Z",
      author: { display_name: ["Carla", "Fernanda", "Maria"][i]! },
    }));
}

export const demoTopic = {
  id: "00000000-0000-0000-0000-000000000101",
  author_id: demoProviders[0]!.id,
  author: demoProviders[0]!,
  title: "Como organizar os custos de cada atendimento?",
  area: "Demonstração · Finanças",
  body: "Estou começando a anotar o que gasto com materiais. Como vocês fazem para incluir o tempo de trabalho?",
  created_at: "2026-12-10T12:00:00Z",
  community_replies: [{ count: 1 }],
};
export const demoReply = {
  id: "00000000-0000-0000-0000-000000000102",
  author_id: demoProviders[1]!.id,
  author: demoProviders[1]!,
  body: "Na minha planilha, anoto o tempo de cada serviço e separo o custo dos materiais. Assim consigo comparar os atendimentos.",
  created_at: "2026-12-11T12:00:00Z",
};

const conversations = [
  [
    8,
    2,
    "Agenda",
    "Como reduzir faltas na agenda?",
    "Reservo duas horas para cada extensão de cílios e às vezes a cliente esquece. O que funciona com vocês?",
    "Combino o horário por mensagem e mando um lembrete na véspera com uma opção para remarcar.",
  ],
  [
    9,
    5,
    "Atendimento",
    "Como receber crianças no primeiro corte?",
    "Quero deixar o primeiro corte mais tranquilo. Alguém aqui já adaptou o atendimento para crianças?",
    "Marco em um horário mais calmo e deixo a família conhecer o espaço antes de começar.",
  ],
  [
    10,
    6,
    "Parcerias",
    "Alguém faz maquiagem em Santa Cruz?",
    "Estou montando uma equipe para atender madrinhas no mesmo endereço. Como vocês dividem os horários?",
    "Eu faço maquiagem de festa. Costumo alternar as clientes entre penteado e maquiagem e reservar um intervalo para os retoques.",
  ],
  [
    11,
    0,
    "Portfólio",
    "Como fotografar nail art com o celular?",
    "Os detalhes dos desenhos acabam sumindo nas fotos. Como vocês mostram o acabamento?",
    "Uso a luz da janela, um fundo liso e uma foto de perto. Peço autorização antes de publicar.",
  ],
  [
    12,
    4,
    "Divulgação",
    "Como mostrar a cor das mechas nas redes?",
    "O tom muda muito entre a cadeira e a porta do salão. Vocês usam algum filtro?",
    "Fotografo sempre no mesmo canto com luz natural e sem filtro. Assim dá para comparar os resultados.",
  ],
  [
    13,
    10,
    "Aulas",
    "O que levar para uma aula de automaquiagem?",
    "Vou abrir minha primeira turma no bairro. Quero aproveitar os produtos que as alunas já têm.",
    "Quando dou oficinas, mando uma lista curta antes e pergunto o que cada pessoa quer aprender.",
  ],
  [
    1,
    8,
    "Organização",
    "Como separar os pedidos de orçamento?",
    "Recebo mensagens em vários horários e às vezes perco uma conversa. Como vocês organizam os retornos?",
    "Uso etiquetas no WhatsApp Business para separar orçamento enviado, aguardando resposta e horário marcado.",
  ],
  [
    3,
    12,
    "Estoque",
    "Como controlar os produtos do salão?",
    "Tenho várias cores de tinta e às vezes compro uma que já está guardada. Alguma dica?",
    "Anoto a quantidade por tom no celular e confiro a lista antes de fazer o pedido da semana.",
  ],
  [
    4,
    13,
    "Redes sociais",
    "O que postar além de fotos do resultado?",
    "Quero variar os conteúdos sobre finalização de cachos. O que gera mais perguntas por aí?",
    "Uma enquete sobre dúvidas das clientes me rendeu ideias de vídeos para o mês inteiro.",
  ],
  [
    7,
    11,
    "Espaço de trabalho",
    "Quem divide uma sala por turnos?",
    "Quero atender em uma sala compartilhada duas tardes por semana. Como vocês organizam o uso do espaço?",
    "Usamos uma agenda compartilhada com um intervalo entre turnos para organizar a sala.",
  ],
  [
    5,
    9,
    "Bairro",
    "Como indicar a localização da barbearia?",
    "A entrada fica em uma travessa e muita gente passa direto. Como facilitar a chegada?",
    "Envio um ponto de referência e uma foto da fachada com o caminho a partir da rua principal.",
  ],
] as const;

const threads = conversations.map(([asker, responder, area, title, body, answer], index) => {
  const author = demoProviders[asker]!;
  const respondent = demoProviders[responder]!;
  const id = "00000000-0000-0000-0000-000000000" + (103 + index * 2);
  const created_at = new Date(
    Date.parse(demoTopic.created_at) - (index + 1) * 3600000,
  ).toISOString();
  return {
    topic: {
      ...demoTopic,
      id,
      author,
      author_id: author.id,
      area: "Demonstração · " + area,
      title,
      body,
      created_at,
    },
    reply: {
      id: "00000000-0000-0000-0000-000000000" + (104 + index * 2),
      author: respondent,
      author_id: respondent.id,
      body: answer,
      created_at: new Date(Date.parse(created_at) + 1800000).toISOString(),
    },
  };
});
export const demoTopics = [demoTopic, ...threads.map((t) => t.topic)];
export function demoReplies(id: string) {
  if (id === demoTopic.id) return [demoReply];
  const thread = threads.find((t) => t.topic.id === id);
  return thread ? [thread.reply] : [];
}
