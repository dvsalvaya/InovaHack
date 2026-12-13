import { useDemoProgress, demoProfessionalId } from "@/lib/demo-progress";
import { demoMode } from "@/lib/demo-mode";
import { createFileRoute, Link, useHydrated } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { useQuery, useSuspenseQuery } from "@tanstack/react-query";
import { z } from "zod";
import { ArrowRight, LocateFixed, Search, SlidersHorizontal, Star, X } from "lucide-react";
import { profileQuery, providersQuery } from "@/lib/queries";
import { useSessionUser } from "@/hooks/use-session";
import { useProfileAvatarUrls } from "@/hooks/use-avatar-urls";
import { PAYMENT_METHODS, paymentLabel } from "@/lib/payments";
import { PersonAvatar } from "@/components/Avatar";
import { Input } from "@/components/ui/input";
import { isDemoProfile } from "@/lib/demo-profiles";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { getProfessionTags, SUGGESTED_PROFESSIONS } from "@/lib/profession-tags";
import { filterServices, proximityRank, serviceFilterOptions } from "@/lib/service-filters";
import { isNewOnConfia, professionalHistory } from "@/lib/professional-history";

const searchSchema = z.object({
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
  { id: "", label: "Todas" },
  { id: "manicure", label: "Manicure" },
  { id: "tranca", label: "Trança" },
  { id: "cabelo", label: "Cabelo" },
];

function Feed() {
  const hydrated = useHydrated();
  const { data } = useSuspenseQuery(providersQuery());
  const filters = Route.useSearch();
  const { q = "", pagamento, profissao = "", categoria = "", bairro = "", cidade = "", ordem = "atendimentos", perto } = filters;
  const navigate = Route.useNavigate();
  const { user, ready } = useSessionUser();
  const { data: me } = useQuery({ ...profileQuery(user?.id ?? ""), enabled: Boolean(user) });
  const nearOn = perto === 1 || ordem === "perto";
  const origin = nearOn && demoMode ? { neighborhood: "Rocinha", city: "Rio de Janeiro" } : nearOn && me && (me.neighborhood?.trim() || me.city?.trim()) ? { neighborhood: me.neighborhood, city: me.city } : null;
  const progress = useDemoProgress();
  const catalog = data.map(provider => {
    if (provider.id !== demoProfessionalId || !progress.rating) return provider;
    const count = provider.review_count ?? 0;
    return {
      ...provider, review_count: count + 1,
      avg_rating: ((provider.avg_rating ?? 0) * count + progress.rating) / (count + 1),
    };
  });
  const list = filterServices(catalog, filters, origin);
  if (!demoMode && !origin && ordem === "atendimentos") {
    list.sort((a, b) => Number(isDemoProfile(a.id)) - Number(isDemoProfile(b.id)));
  }
  const avatarUrls = useProfileAvatarUrls(list.map((p) => p.id));
  const professions = serviceFilterOptions([...SUGGESTED_PROFESSIONS, ...data.flatMap(getProfessionTags)]);
  const neighborhoods = serviceFilterOptions(data.map((p) => p.neighborhood));
  const cities = serviceFilterOptions(data.map((p) => p.city));
  const hasFilters = Boolean(q || nearOn || pagamento || profissao || categoria || bairro || cidade || (ordem !== "atendimentos"));
  const clearFilters = () => navigate({ to: ".", search: {}, replace: true });
  const selectClass = "mt-1.5 min-h-12 w-full min-w-0 rounded-xl border border-input bg-card px-3 text-sm disabled:opacity-50";
  const [filtersOpen, setFiltersOpen] = useState(false);
  const filtersRef = useRef<HTMLDivElement>(null);
  const activeFilters = [nearOn ? "perto" : "", pagamento, profissao, categoria, bairro, cidade, ordem !== "atendimentos" && ordem !== "perto" ? ordem : ""].filter(Boolean).length;

  useEffect(() => {
    if (!filtersOpen) return;
    const closeOnOutside = (event: PointerEvent) => {
      if (filtersRef.current && !filtersRef.current.contains(event.target as Node)) setFiltersOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFiltersOpen(false);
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
    <main className="mx-auto max-w-5xl px-4 pb-10">
      {demoMode && <p className="mt-5 rounded-2xl bg-secondary px-4 py-3 text-sm font-semibold text-secondary-foreground">Demonstração · Perfis fictícios</p>}
      <section className="py-7 sm:py-10">
        <h1 className="max-w-2xl text-4xl font-extrabold leading-tight sm:text-5xl">Quem o bairro indica</h1>
        <p className="mt-3 max-w-xl text-muted-foreground">Ache manicure, trancista, barbeiro e mais, perto de você.</p>
        <div ref={filtersRef} className="mt-6 rounded-2xl border bg-card p-4 shadow-sm">
          <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
            <div className="relative min-w-0 flex-1">
              <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
              <Input
                aria-label="Buscar serviço"
                placeholder="Nome, profissão, bairro ou cidade"
                className={cn("h-12 rounded-full pl-11 text-xs sm:text-sm", q ? "pr-10" : "pr-4")}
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
              variant="outline"
              className="h-12 shrink-0 gap-1.5 self-end px-4 sm:self-auto"
              aria-expanded={filtersOpen}
              aria-label="Filtros" aria-controls="servicos-filtros"
              disabled={!hydrated}
              onClick={() => setFiltersOpen((open) => !open)}
            >
              <SlidersHorizontal className="size-4" />
              <span className="hidden min-[360px]:inline">Filtros</span>
              {activeFilters > 0 && <span className="flex size-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{activeFilters}</span>}
            </Button>
          </div>
          {filtersOpen && (
            <div id="servicos-filtros" className="mt-4 border-t pt-4">
              <p className="text-sm font-semibold">Filtrar profissionais</p>
              <div className="mt-3">
                {!demoMode && ready && !user ? (
                  <Link to="/entrar" search={{ voltar: "/?" + new URLSearchParams({ ...Object.fromEntries(Object.entries(filters).filter(([,v]) => v != null).map(([k,v]) => [k,String(v)])), perto: "1" }) }} className="inline-flex min-h-11 items-center gap-1.5 rounded-full border bg-card px-4 py-1.5 text-sm font-medium hover:bg-accent"><LocateFixed className="size-4" /> Perto de mim</Link>
                ) : (
                  <button
                    type="button"
                    aria-pressed={nearOn}
                    disabled={!hydrated}
                    onClick={() => navigate({ to: ".", search: previous => ({ ...previous, ordem: previous.ordem === "perto" ? undefined : previous.ordem, perto: nearOn ? undefined : 1 }) })}
                    className={cn("inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors", nearOn ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:bg-accent")}
                  >
                    <LocateFixed className="size-4" /> Perto de mim
                  </button>
                )}
                {!demoMode && ready && !user && <p className="mt-1.5 text-xs text-muted-foreground">Entre para ver primeiro quem é do seu bairro.</p>}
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
            </div>
          )}
        </div>

        <div aria-label="Categorias" className="mt-5 flex gap-2 overflow-x-auto pb-1">
          {categories.map((category) => (
            <button
              key={category.label}
              type="button"
              aria-pressed={categoria === category.id}
              disabled={!hydrated}
              onClick={() => navigate({ to: ".", search: (previous) => ({ ...previous, categoria: category.id || undefined, profissao: undefined }) })}
              className={cn("min-h-11 shrink-0 rounded-full border px-4 text-sm font-semibold", categoria === category.id ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:bg-accent")}
            >{category.label}</button>
          ))}
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p role="status" className="text-sm font-semibold">{list.length} {list.length === 1 ? "profissional" : "profissionais"}</p>
          <label className="flex min-w-0 items-center gap-2 text-sm font-semibold">
            <span className="shrink-0">Ordenar por</span>
            <select aria-label="Ordenar profissionais" className="min-h-12 w-full min-w-0 rounded-xl border border-input bg-card px-3 text-sm sm:w-auto" value={ordem === "perto" ? "nota" : ordem} disabled={!hydrated} onChange={(event) => chooseOrder(event.target.value)}>
              <option value="atendimentos">Mais atendimentos realizados</option>
              <option value="nota">Melhor avaliadas</option>
              <option value="avaliacoes">Mais avaliações</option>
              <option value="nome">Nome</option>
            </select>
          </label>
        </div>
        {nearOn && demoMode && <p className="mt-3 text-sm">Local de demonstração · Rocinha, Rio de Janeiro</p>}
        {nearOn && user && me && !origin && <p className="mt-3 rounded-xl border border-dashed p-3 text-sm">Coloque seu bairro e cidade em <Link to="/meu-perfil" className="font-semibold text-primary underline">Meu perfil</Link> para ver primeiro quem é perto de você.</p>}
        {hasFilters && <Button variant="ghost" size="sm" className="mt-2 -ml-3" onClick={clearFilters}><X className="size-4" /> Limpar filtros</Button>}
      </section>

      {list.length === 0 ? (
        <div className="rounded-2xl border border-dashed bg-card p-8 text-center"><p className="font-semibold">Nenhum serviço encontrado.</p><p className="mt-2 text-sm text-muted-foreground">Tente outro termo ou remova os filtros para ampliar sua busca.</p>{hasFilters && <Button variant="outline" className="mt-4" onClick={clearFilters}>Ver todos os profissionais</Button>}</div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((provider) => {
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
            return (
              <li key={id}>
                <Link to="/p/$id" params={{ id }} aria-label={accessibleLabel + (isDemoProfile(id) ? ", perfil fictício" : "")} className="flex h-full flex-col rounded-2xl border bg-card p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <div className="flex items-center gap-3">
                    <PersonAvatar name={name} url={avatarUrls[id] ?? null} size={56} />
                    <div className="min-w-0">
                      <h2 className="break-words font-display text-lg font-extrabold leading-tight">{name}</h2>
                      <p className="mt-1 text-sm leading-snug text-muted-foreground">{profession}{place ? ` · ${place}` : ""}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {isNew ? (
                      <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">Nova no Confia</span>
                    ) : (
                      <span className="rounded-full bg-success px-3 py-1 text-xs font-semibold text-success-foreground">{appointments} atendimentos realizados</span>
                    )}
                    {origin && proximityRank(provider, origin) < 2 && <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">{proximityRank(provider, origin) === 0 ? "No seu bairro" : "Na sua cidade"}</span>}
                  </div>
                  <div className="mt-3 text-sm">
                    {isNew ? <span className="font-semibold">{appointments} atendimentos realizados</span> : <p className="flex items-center gap-1.5 font-semibold"><span>{ratingText}</span><Star className="size-4 fill-highlight text-highlight" aria-hidden="true" /><span aria-hidden="true">·</span><span>{reviews} {reviews === 1 ? "avaliação" : "avaliações"}</span></p>}
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">{(provider.payment_methods ?? []).map(paymentLabel).join(" · ") || "Pagamento não informado"}</p>
                  <span className="mt-auto flex items-center gap-1.5 pt-4 text-sm font-semibold text-primary">Ver perfil <ArrowRight className="size-4" aria-hidden="true" /></span>
                  {isDemoProfile(id) && <span className="mt-3 text-xs font-medium text-muted-foreground">Perfil fictício de demonstração</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}
