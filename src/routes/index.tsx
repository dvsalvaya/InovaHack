import { useNearby } from "@/hooks/use-nearby";
import { distanceToNeighborhood } from "@/lib/bairro-distance";
import { DemoBanner } from "@/components/DemoBanner";
import { adAfter } from "@/lib/ad-placement";
import { useDemoProgress, demoProfessionalId } from "@/lib/demo-progress";
import { demoMode } from "@/lib/demo-mode";
import { createFileRoute, Link, useHydrated } from "@tanstack/react-router";
import { SponsorSpot } from "@/components/SponsorSpot";
import { Fragment, useEffect, useRef, useState } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { z } from "zod";
import { demoPortfolio } from "@/lib/demo-portfolio";
import { useFavorites } from "@/hooks/use-favorites";
import { Flower2, Heart, ArrowUpDown, MapPin, LayoutGrid, Paintbrush, Waves, Scissors, Sparkles, Eye, ArrowRight, LocateFixed, Search, SlidersHorizontal, Star, X } from "lucide-react";
import { providersQuery } from "@/lib/queries";
import { useSessionUser } from "@/hooks/use-session";
import { useProfileAvatarUrls } from "@/hooks/use-avatar-urls";
import { PAYMENT_METHODS, paymentLabel } from "@/lib/payments";
import { PersonAvatar } from "@/components/Avatar";
import { Input } from "@/components/ui/input";
import { isDemoProfile } from "@/lib/demo-profiles";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { getProfessionTags, SUGGESTED_PROFESSIONS } from "@/lib/profession-tags";
import { filterServices, serviceFilterOptions } from "@/lib/service-filters";
import { isNewOnConfia, professionalHistory } from "@/lib/professional-history";

const searchSchema = z.object({
  salvos: z.number().optional(),
  q: z.string().optional(),
  pagamento: z.string().optional(),
  profissao: z.string().optional(),
  categoria: z.string().optional(),
  bairro: z.string().optional(),
  cidade: z.string().optional(),
  ordem: z.string().optional(),
  perto: z.number().optional(),
});

export const Route = createFileRoute("/")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Quem o bairro indica | Confia" },
      { name: "description", content: "Ache manicure, trancista, barbeiro e mais, perto de você, com avaliações de quem é do bairro." },
      { property: "og:title", content: "Quem o bairro indica | Confia" },
      { property: "og:description", content: "Profissionais da periferia avaliados por quem é do bairro." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(providersQuery()),
  errorComponent: () => <p className="p-8 text-center">Não foi possível carregar os serviços.</p>,
  notFoundComponent: () => <p className="p-8 text-center">Nada aqui.</p>,
  component: Feed,
});

const categories = [
  { id: "", label: "Todas", icon: LayoutGrid },
  { id: "manicure", label: "Manicure", icon: Paintbrush },
  { id: "tranca", label: "Tranças", icon: Waves },
  { id: "cabelo", label: "Cabelo", icon: Scissors },
  { id: "barbearia", label: "Barbearia", icon: Scissors },
  { id: "maquiagem", label: "Maquiagem", icon: Sparkles },
  { id: "sobrancelhas", label: "Sobrancelhas", icon: Eye },
  { id: "estetica", label: "Estética", icon: Flower2 },
];

function Feed() {
  const hydrated = useHydrated();
  const { data } = useSuspenseQuery(providersQuery());
  const filters = Route.useSearch();
  const { q = "", pagamento, profissao = "", categoria = "", bairro = "", cidade = "", ordem = "atendimentos", perto } = filters;
  const navigate = Route.useNavigate();
  const { user, ready } = useSessionUser();
  const nearOn = perto === 1 || ordem === "perto";
  const gps = useNearby(nearOn);
  const position = nearOn ? gps.coords : undefined;
  function setNearby(on: boolean) {
    if (on) gps.locate();
    navigate({ to: ".", search: previous => ({ ...previous, ordem: previous.ordem === "perto" ? undefined : previous.ordem, perto: on ? 1 : undefined }) });
  }
  const progress = useDemoProgress();
  const catalog = data.map(provider => {
    if (provider.id !== demoProfessionalId || !progress.rating) return provider;
    const count = provider.review_count ?? 0;
    return {
      ...provider, review_count: count + 1,
      avg_rating: ((provider.avg_rating ?? 0) * count + progress.rating) / (count + 1),
    };
  });
  const { saved, toggle } = useFavorites(user?.id ?? "visitante");
  const favoritesOnly = filters.salvos === 1;
  const list = filterServices(favoritesOnly ? catalog.filter(p => p.id && saved.includes(p.id)) : catalog, filters);
  const distances = new Map(list.map(p => [p.id, position ? distanceToNeighborhood(position,p) : Infinity]));
  const mapped = list.some(p => Number.isFinite(distances.get(p.id)));
  if (position && mapped) {
    // Stable sort preserves the selected ordering within each neighborhood.
    list.sort((a,b) => distances.get(a.id)! - distances.get(b.id)!);
  } else if (!demoMode && ordem === "atendimentos") {
    list.sort((a, b) => Number(isDemoProfile(a.id)) - Number(isDemoProfile(b.id)));
  }
  const avatarUrls = useProfileAvatarUrls(list.map((p) => p.id));
  const professions = serviceFilterOptions([...SUGGESTED_PROFESSIONS, ...data.flatMap(getProfessionTags)]);
  const neighborhoods = serviceFilterOptions(data.map((p) => p.neighborhood));
  const cities = serviceFilterOptions(data.map((p) => p.city));
  const hasFilters = Boolean(favoritesOnly || q || nearOn || pagamento || profissao || categoria || bairro || cidade || (ordem !== "atendimentos"));
  const clearFilters = () => navigate({ to: ".", search: {}, replace: true });
  const selectClass = "mt-1.5 min-h-12 w-full min-w-0 rounded-xl border border-input bg-card px-3 text-sm disabled:opacity-50";
  const [filtersOpen, setFiltersOpen] = useState(false);
  const filtersRef = useRef<HTMLDivElement>(null);
  const activeFilters = [nearOn, pagamento, profissao, bairro, cidade].filter(Boolean).length;

  useEffect(() => {
    if (!filtersOpen) return;
    const closeOnOutside = (event: PointerEvent) => {
      if (filtersRef.current && !filtersRef.current.contains(event.target as Node)) setFiltersOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setFiltersOpen(false);
        filtersRef.current?.querySelector<HTMLButtonElement>("[aria-controls]")?.focus();
      }
    };
    document.addEventListener("pointerdown", closeOnOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [filtersOpen]);

  function chooseOrder(value: string) {
    navigate({ to: ".", search: (previous) => ({ ...previous, ordem: value === "atendimentos" ? undefined : value, perto: nearOn ? 1 : undefined }) });
  }

  return (
    <main className="directory">
      <section aria-label="Busca de profissionais">
        <div className="neighborhood">
          <div className="hero-copy">
            <h1>{favoritesOnly ? "Meus favoritos" : <>Quem o bairro <em>indica</em></>}</h1>
            <p>{favoritesOnly ? "Profissionais que você salvou neste navegador." : "Encontre profissionais de beleza perto de você."}</p>
          </div>
          <div ref={filtersRef} className="search-tools">
          <div className="search-line">
            <div className="relative min-w-0 flex-1">
              <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
              <Input
                aria-label="Buscar serviço"
                placeholder="Nome, serviço ou bairro"
                className={cn("h-13 rounded-2xl border-transparent bg-white pl-11 text-base md:text-[15px]", q ? "pr-10" : "pr-4")}
                value={q}
                disabled={!hydrated}
                onChange={(event) => {
                  const value = event.target.value;
                  navigate({ to: ".", search: (previous) => ({ ...previous, q: value || undefined }), replace: true });
                }}
              />
              {q && <button type="button" aria-label="Limpar pesquisa" className="absolute right-1 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-accent" onClick={() => navigate({ to: ".", search: (previous) => ({ ...previous, q: undefined }), replace: true })}><X className="size-4" /></button>}
            </div>
            <Button
              type="button"
              variant="default"
              className="h-13 shrink-0 gap-2 rounded-2xl px-4"
              aria-expanded={filtersOpen}
              aria-label="Filtros" aria-controls="servicos-filtros"
              disabled={!hydrated}
              onClick={() => setFiltersOpen((open) => !open)}
            >
              <SlidersHorizontal className="size-4" />
              <span className="hidden min-[480px]:inline">Filtros</span>
              {activeFilters > 0 && <span className="flex size-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{activeFilters}</span>}
            </Button>
          </div>
          {filtersOpen && (
            <div id="servicos-filtros" className="filter-panel">
              <p className="text-sm font-semibold">Filtrar profissionais</p>
              <div className="mt-3">
                <button type="button" aria-pressed={!!position} disabled={!hydrated}
                  onClick={() => setNearby(!nearOn || (!position && !gps.pending))}
                  className={cn("inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium", position ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:bg-accent")}>
                  <LocateFixed className="size-4" /> Perto de mim{gps.pending ? " · Cancelar" : ""}
                </button>
                <p role="status" className="mt-1.5 text-xs text-muted-foreground">{nearOn && gps.error ? gps.error : gps.pending ? "Buscando sua localização…" : "Usa sua localização para estimar a distância até os bairros do RJ."}</p>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {([
                  { key: "profissao", label: "Profissão", value: profissao, all: "Todas as profissões", options: professions },
                  { key: "cidade", label: "Cidade", value: cidade, all: "Todas as cidades", options: cities },
                  { key: "bairro", label: "Bairro", value: bairro, all: "Todos os bairros", options: neighborhoods },
                ] as const).map((filter) => (
                  <label key={filter.key} className="min-w-0 text-sm font-medium">{filter.label}
                    <select className={selectClass} value={filter.value} disabled={!hydrated} onChange={(event) => {
                      const value = event.target.value;
                      navigate({ to: ".", search: (previous) => ({ ...previous, [filter.key]: value || undefined, ...(filter.key === "profissao" ? { categoria: undefined } : {}) }) });
                    }}>
                      <option value="">{filter.all}</option>
                      {filter.value && !filter.options.includes(filter.value) && <option value={filter.value}>{filter.value}</option>}
                      {filter.options.map((option) => <option key={option} value={option}>{option}</option>)}
                    </select>
                  </label>
                ))}
              </div>
              <p className="mt-4 text-sm font-medium">Forma de pagamento</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {[{ id: undefined, label: "Todos" }, ...PAYMENT_METHODS].map((method) => (
                  <button
                    key={method.label}
                    type="button"
                    aria-pressed={pagamento === method.id}
                    disabled={!hydrated}
                    onClick={() => navigate({ to: ".", search: (previous) => ({ ...previous, pagamento: pagamento === method.id ? undefined : method.id }) })}
                    className={cn("min-h-11 rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors", pagamento === method.id ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:bg-accent")}
                  >
                    {method.label}
                  </button>
                ))}
              </div>
              {hasFilters && <Button variant="ghost" size="sm" className="mt-3 -ml-2" onClick={clearFilters}><X className="size-4" /> Limpar filtros</Button>}
              <Button className="mt-3 w-full" onClick={() => setFiltersOpen(false)}>Ver resultados ({list.length})</Button>
            </div>
          )}
        </div>

        </div>
        <div aria-label="Categorias" className="service-categories">
          {categories.map((category) => (
            <button
              key={category.label}
              type="button"
              aria-pressed={categoria === category.id}
              disabled={!hydrated}
              onClick={() => navigate({ to: ".", search: (previous) => ({ ...previous, categoria: category.id || undefined, profissao: undefined }) })}
              className={cn("min-h-11 shrink-0 rounded-full border px-4 text-sm font-semibold", categoria === category.id ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:bg-accent")}
            ><category.icon aria-hidden="true" size={17} />{category.label}</button>
          ))}
        </div>

        <div className="results-row">
          <h2 role="status">{list.length} {list.length === 1 ? "profissional" : "profissionais"}</h2>
          <label className="flex min-w-0 items-center gap-2 text-sm font-semibold">
            <ArrowUpDown size={16} aria-hidden="true" />
            <select aria-label="Ordenar profissionais" className="min-h-11 min-w-0 bg-transparent text-sm font-semibold" value={ordem === "perto" ? "nota" : ordem} disabled={!hydrated} onChange={(event) => chooseOrder(event.target.value)}>
              <option value="atendimentos">Mais atendimentos</option>
              <option value="nota">Melhor avaliadas</option>
              <option value="avaliacoes">Mais avaliações</option>
              <option value="nome">Nome</option>
            </select>
          </label>
        </div>
        {nearOn && <div role="status" className="mt-3 text-sm">
          {position ? (mapped ? "Distâncias em linha reta até pontos de referência dos bairros, não até o endereço de atendimento." : "Sem bairros mapeados nesta busca. Mantivemos a ordem selecionada.") :
          gps.pending ? "Buscando sua localização…" : gps.error || "Use sua localização para ordenar por proximidade."}
          {position && position.accuracy > 1000 && " A localização do dispositivo tem baixa precisão."}
          {!gps.pending && <button className="ml-2 min-h-11 font-semibold text-primary underline" onClick={gps.locate}>{position ? "Atualizar localização" : "Usar localização"}</button>}
          <button className="ml-2 min-h-11 font-semibold text-primary underline" onClick={()=>setNearby(false)}>Desativar</button>
        </div>}
        {hasFilters && <Button variant="ghost" size="sm" className="mt-2 -ml-3" onClick={clearFilters}><X className="size-4" /> Limpar filtros</Button>}
      </section>

      {list.length === 0 ? (
        <div className="rounded-2xl border border-dashed bg-card p-8 text-center"><p className="font-semibold">{favoritesOnly && !saved.length ? "Você ainda não salvou nenhum perfil." : "Nenhum serviço encontrado."}</p><p className="mt-2 text-sm text-muted-foreground">{favoritesOnly && !saved.length ? "Toque no coração de um perfil para encontrá-lo aqui." : "Tente outro termo ou remova os filtros para ampliar sua busca."}</p>{hasFilters && <Button variant="outline" className="mt-4" onClick={clearFilters}>Ver todos os profissionais</Button>}</div>
      ) : (
        <ul className="provider-grid">
          {list.map((provider, index) => {
            const id = provider.id ?? "";
            const name = provider.display_name ?? "Profissional";
            const professions = getProfessionTags(provider);
            const profession = professions[0] ?? "Serviços";
            const place = [provider.neighborhood, provider.city].filter(Boolean).join(", ");
            const reviews = provider.review_count ?? 0;
            const rating = provider.avg_rating ?? 0;
            const history = professionalHistory(id);
            const appointments = history.confirmedAppointments + (progress.confirmed && id === demoProfessionalId ? 1 : 0);
            const isNew = isNewOnConfia(reviews);
            const ratingText = rating.toFixed(1).replace(".", ",");
            const accessibleLabel = `${name}, ${profession}, ${isNew ? "nova no Confia" : `nota ${ratingText}`}, ${reviews} ${reviews === 1 ? "avaliação" : "avaliações"}`;
            const ad = adAfter("services", index + 1);
            const photo = demoPortfolio(id)[0];
            const km = distances.get(provider.id)!;
            return (
              <Fragment key={id}>
              <li className="provider-card">
                <Link to="/p/$id" params={{ id }} aria-label={accessibleLabel + (isDemoProfile(id) ? ", perfil fictício" : "")}>
                  <div className="work-cover">
                    {photo ? <img src={photo.url} loading="lazy" alt={photo.alt} /> :
                      isDemoProfile(id) ? <DemoBanner id={id} /> : <PersonAvatar name={name} url={avatarUrls[id] ?? null} size={92} />}
                    {isDemoProfile(id) && <span className="fiction">Perfil fictício</span>}
                  </div>
                  <div className="provider-body">
                    <div className="provider-meta">
                      <span>{profession}</span>
                      {isNew ? <span className="new-provider">Nova no Confia</span> :
                        <span className="review-count"><Star size={16} fill="currentColor" aria-hidden="true" />{ratingText} <small>({reviews})</small></span>}
                    </div>
                    <h2>{name}</h2>
                    <p className="place"><MapPin size={16} />{place || "Local não informado"}</p>
                    {position && <p className="text-sm font-semibold text-primary">{Number.isFinite(km) ? (km < 1 ? "A menos de 1 km do bairro" : "Aprox. " + Math.round(km).toLocaleString("pt-BR") + " km até o bairro") : "Distância indisponível"}</p>}
                    <p className="payments">{(provider.payment_methods ?? []).map(paymentLabel).join(" · ") || "Pagamento não informado"}</p>
                    <div className="card-bottom">
                      <span>{appointments ? appointments + " atendimentos" : "Histórico em formação"}</span>
                      <strong>Ver perfil <ArrowRight size={16} /></strong>
                    </div>
                  </div>
                </Link>
                <button type="button" disabled={!hydrated || !ready} className="heart" aria-pressed={saved.includes(id)} aria-label={"Favoritar " + name} onClick={() => toggle(id)}>
                  <Heart size={20} fill={saved.includes(id) ? "currentColor" : "none"} />
                </button>
              </li>
              {ad && <li><SponsorSpot compact placement={ad} /></li>}
              </Fragment>
            );
          })}
        </ul>
      )}
    </main>
  );
}
