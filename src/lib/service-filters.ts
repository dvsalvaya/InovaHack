import { getProfessionTags } from "@/lib/profession-tags";
import { professionalHistory } from "@/lib/professional-history";

type ServiceProvider = {
  id?: string | null;
  display_name?: string | null;
  profession_tags?: string[] | null;
  profession?: string | null;
  neighborhood?: string | null;
  city?: string | null;
  payment_methods?: string[] | null;
  avg_rating?: number | null;
  review_count?: number | null;
};

export type ServiceFilters = {
  q?: string | undefined;
  pagamento?: string | undefined;
  profissao?: string | undefined;
  categoria?: string | undefined;
  bairro?: string | undefined;
  cidade?: string | undefined;
  ordem?: string | undefined;
};

export function normalizeServiceText(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR").trim();
}

export type ProximityOrigin = { neighborhood?: string | null; city?: string | null };

/** 0 = mesmo bairro (e cidade, quando ambas informadas), 1 = mesma cidade, 2 = demais. */
export function proximityRank(provider: ServiceProvider, origin: ProximityOrigin) {
  const same = (a?: string | null, b?: string | null) => Boolean(a?.trim() && b?.trim() && normalizeServiceText(a) === normalizeServiceText(b));
  const sameCity = same(provider.city, origin.city);
  const cityKnown = Boolean(provider.city?.trim() && origin.city?.trim());
  if (same(provider.neighborhood, origin.neighborhood) && (sameCity || !cityKnown)) return 0;
  if (sameCity) return 1;
  return 2;
}

export function matchesServiceCategory(provider: ServiceProvider, category?: string) {
  if (!category) return true;
  const tags = normalizeServiceText(getProfessionTags(provider).join(" "));
  if (category === "manicure") return tags.includes("manicure") || tags.includes("nail");
  if (category === "tranca") return tags.includes("tranc");
  if (category === "estetica") return tags.includes("estetic");
  if (category === "barbearia") return tags.includes("barbe");
  if (category === "maquiagem") return tags.includes("maquia");
  if (category === "sobrancelhas") return tags.includes("sobrancelha");
  if (category === "cabelo") return tags.includes("cabel") || tags.includes("cacho");
  return true;
}

export function filterServices<T extends ServiceProvider>(providers: T[], filters: ServiceFilters, origin?: ProximityOrigin | null) {
  const terms = normalizeServiceText(filters.q ?? "").split(/\s+/).filter(Boolean);
  const matches = providers.filter((provider) => {
    const tags = getProfessionTags(provider);
    const text = normalizeServiceText([provider.display_name, ...tags, provider.neighborhood, provider.city].join(" "));
    return terms.every((term) => text.includes(term))
      && (!filters.pagamento || (provider.payment_methods ?? []).includes(filters.pagamento))
      && (!filters.profissao || tags.some((tag) => normalizeServiceText(tag) === normalizeServiceText(filters.profissao ?? "")))
      && matchesServiceCategory(provider, filters.categoria)
      && (!filters.bairro || normalizeServiceText(provider.neighborhood ?? "") === normalizeServiceText(filters.bairro))
      && (!filters.cidade || normalizeServiceText(provider.city ?? "") === normalizeServiceText(filters.cidade));
  });
  return matches.sort((a, b) => {
    if (origin) {
      const diff = proximityRank(a, origin) - proximityRank(b, origin);
      if (diff) return diff;
    }
    if (filters.ordem === "nome") return (a.display_name ?? "").localeCompare(b.display_name ?? "", "pt-BR");
    if (filters.ordem === "avaliacoes") return (b.review_count ?? 0) - (a.review_count ?? 0) || (b.avg_rating ?? 0) - (a.avg_rating ?? 0);
    if (filters.ordem === "nota" || filters.ordem === "perto") return (b.avg_rating ?? 0) - (a.avg_rating ?? 0) || (b.review_count ?? 0) - (a.review_count ?? 0);
    return professionalHistory(b.id).confirmedAppointments - professionalHistory(a.id).confirmedAppointments
      || (b.avg_rating ?? 0) - (a.avg_rating ?? 0)
      || (b.review_count ?? 0) - (a.review_count ?? 0);
  });
}

export function serviceFilterOptions(values: (string | null | undefined)[]) {
  const options = new Map<string, string>();
  for (const value of values) {
    const label = value?.trim();
    if (label && !options.has(normalizeServiceText(label))) options.set(normalizeServiceText(label), label);
  }
  return [...options.values()].sort((a, b) => a.localeCompare(b, "pt-BR"));
}