import { describe, expect, it } from "vitest";
import { filterServices, matchesServiceCategory, proximityRank, serviceFilterOptions } from "@/lib/service-filters";

const providers = [
  { display_name: "Jéssica", profession_tags: ["Manicure", "Designer de sobrancelhas"], neighborhood: "Rocinha", city: "Rio de Janeiro", payment_methods: ["pix", "dinheiro"], avg_rating: 4.8, review_count: 2 },
  { display_name: "Ana", profession_tags: ["Trancista", "Manicure"], neighborhood: "Maré", city: "Rio de Janeiro", payment_methods: ["debito"], avg_rating: 4, review_count: 6 },
  { display_name: "Bia", profession_tags: ["Cabeleireira"], neighborhood: "Centro", city: "Niterói", payment_methods: ["pix"], avg_rating: null, review_count: 0 },
];

describe("Busca e filtros de serviços", () => {
  it("busca nome e local sem exigir acentos ou maiúsculas", () => {
    expect(filterServices(providers, { q: " JESSICA rocinha " }).map((p) => p.display_name)).toEqual(["Jéssica"]);
  });
  it("encontra profissões personalizadas e qualquer tag do perfil", () => {
    expect(filterServices(providers, { q: "designer sobrancelhas" }).map((p) => p.display_name)).toEqual(["Jéssica"]);
    expect(filterServices(providers, { profissao: "Manicure" })).toHaveLength(2);
  });
  it("combina profissão, pagamento, bairro, cidade e pesquisa", () => {
    expect(filterServices(providers, { q: "jessica", profissao: "Manicure", pagamento: "pix", bairro: "Rocinha", cidade: "Rio de Janeiro" }).map((p) => p.display_name)).toEqual(["Jéssica"]);
    expect(filterServices(providers, { profissao: "Trancista", pagamento: "pix" })).toEqual([]);
  });
  it("ordena por nota, quantidade de avaliações ou nome sem alterar os dados", () => {
    expect(filterServices(providers, {}).map((p) => p.display_name)).toEqual(["Jéssica", "Ana", "Bia"]);
    expect(filterServices(providers, { ordem: "avaliacoes" }).map((p) => p.display_name)).toEqual(["Ana", "Jéssica", "Bia"]);
    expect(filterServices(providers, { ordem: "nome" }).map((p) => p.display_name)).toEqual(["Ana", "Bia", "Jéssica"]);
    expect(providers[0]?.display_name).toBe("Jéssica");
  });
  it("limpar filtros recupera todos os profissionais", () => {
    expect(filterServices(providers, { q: "inexistente" })).toEqual([]);
    expect(filterServices(providers, {})).toHaveLength(3);
  });
  it("usa atendimentos confirmados na ordenação padrão", () => {
    const examples = [
      { id: "00000000-0000-0000-0000-000000000001", display_name: "Jéssica", avg_rating: 5 },
      { id: "00000000-0000-0000-0000-000000000004", display_name: "Tia Neide", avg_rating: 4 },
      { id: "2b61f198-d10f-48e5-9e45-687cc12d0221", display_name: "Pessoa real", avg_rating: 5 },
    ];
    expect(filterServices(examples, {}).map((provider) => provider.display_name)).toEqual(["Tia Neide", "Jéssica", "Pessoa real"]);
  });
  it("filtra as categorias Manicure, Trança e Cabelo por tags relacionadas", () => {
    expect(matchesServiceCategory({ profession_tags: ["Manicure e nail designer"] }, "manicure")).toBe(true);
    expect(matchesServiceCategory({ profession_tags: ["Trancista"] }, "tranca")).toBe(true);
    expect(matchesServiceCategory({ profession_tags: ["Cachos e finalização"] }, "cabelo")).toBe(true);
    expect(matchesServiceCategory({ profession_tags: ["Maquiadora"] }, "cabelo")).toBe(false);
    expect(filterServices(providers, { categoria: "manicure" }).map((provider) => provider.display_name)).toEqual(["Jéssica", "Ana"]);
  });
  it("oferece opções dos perfis sem repetir variações de escrita", () => {
    expect(serviceFilterOptions(["Manicure", " manicure ", null, "Trancista", ""])).toEqual(["Manicure", "Trancista"]);
  });
});
describe("perto de mim", () => {
  const people = [
    { display_name: "Ana", neighborhood: "Maré", city: "Rio de Janeiro", avg_rating: 5 },
    { display_name: "Bia", neighborhood: "Rocinha", city: "Rio de Janeiro", avg_rating: 3 },
    { display_name: "Cris", neighborhood: "Centro", city: "Niterói", avg_rating: 4 },
  ];
  it("mostra mesmo bairro, depois mesma cidade, depois o resto", () => {
    const result = filterServices(people, {}, { neighborhood: "rocinha", city: "rio de janeiro" });
    expect(result.map((p) => p.display_name)).toEqual(["Bia", "Ana", "Cris"]);
  });
  it("ignora acentos e maiúsculas", () => {
    expect(proximityRank(people[0]!, { neighborhood: "MARE", city: "Rio De Janeiro" })).toBe(0);
  });
  it("sem origem mantém a ordem por nota", () => {
    expect(filterServices(people, {}).map((p) => p.display_name)).toEqual(["Ana", "Cris", "Bia"]);
  });
});

describe("Categorias do catálogo", () => {
  it.each([
    ["barbearia", "Barbeiro"],
    ["maquiagem", "Maquiadora"],
    ["sobrancelhas", "Designer de sobrancelhas"],
    ["estetica", "Esteticista"],
  ])("filtra a categoria %s", (category, profession) => {
    expect(matchesServiceCategory({ profession_tags: [profession] }, category)).toBe(true);
    expect(matchesServiceCategory({ profession_tags: ["Manicure"] }, category)).toBe(false);
  });
});
