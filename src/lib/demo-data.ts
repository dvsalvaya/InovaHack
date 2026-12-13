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
] as const;

export const demoProviders = Array.from(DEMO_PROFILE_IDS, (id, index) => {
  const [display_name, profession, neighborhood, bio] = people[index]!;
  return {
    id, display_name, profession, profession_tags: [profession], neighborhood, bio,
    city: [2, 7].includes(index) ? "Niterói" : "Rio de Janeiro",
    payment_methods: index === 2 ? ["pix", "arariboia"] : ["pix", index % 2 ? "debito" : "dinheiro"],
    is_provider: true, whatsapp: null, avatar_url: null, created_at: "2025-03-01",
    avg_rating: index === 0 ? 4.7 : 5, review_count: index === 0 ? 3 : 1,
  };
});

export function demoReviews(id: string) {
  const comments = ["Adorei o resultado e o cuidado com os detalhes!", "Muito pontual, recomendo.", "Vou voltar com certeza!"];
  return comments.slice(0, demoProviders.find(p => p.id === id)?.review_count ?? 0).map((comment, i) => ({
    id: "review-" + i, author_id: "author-" + i, comment, rating: i === 1 ? 4 : 5,
    created_at: "2026-12-10T12:00:00Z", author: { display_name: ["Carla", "Fernanda", "Maria"][i]! },
  }));
}

export const demoTopic = {
  id: "00000000-0000-0000-0000-000000000101", author_id: demoProviders[0]!.id, author: demoProviders[0]!,
  title: "Como organizar os custos de cada atendimento?", area: "Demonstração · Finanças",
  body: "Estou começando a anotar o que gasto com materiais. Como vocês fazem para incluir o tempo de trabalho?",
  created_at: "2026-12-10T12:00:00Z", community_replies: [{ count: 1 }],
};
export const demoReply = {
  id: "00000000-0000-0000-0000-000000000102", author_id: demoProviders[1]!.id, author: demoProviders[1]!,
  body: "Na minha planilha, anoto o tempo de cada serviço e separo o custo dos materiais. Assim consigo comparar os atendimentos.",
  created_at: "2026-12-11T12:00:00Z",
};
