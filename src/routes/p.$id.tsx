import { DemoBanner } from "@/components/DemoBanner";
import { useFavorites } from "@/hooks/use-favorites";
import { Heart, ArrowLeft } from "lucide-react";
import { whatsappNumber } from "@/lib/whatsapp";
import { listServicePosts } from "@/lib/public-reads.functions";
import { useQuery } from "@tanstack/react-query";
import { demoProfessionalId, useDemoProgress } from "@/lib/demo-progress";
import { demoMode } from "@/lib/demo-mode";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Home, MapPin, MessageCircle, Navigation } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { profileQuery, reviewsQuery } from "@/lib/queries";
import { paymentLabel } from "@/lib/payments";
import { supabase } from "@/integrations/supabase/client";
import { useSessionUser } from "@/hooks/use-session";
import { useProfileAvatarUrls } from "@/hooks/use-avatar-urls";
import { Stars } from "@/components/Stars";
import { PersonAvatar } from "@/components/Avatar";
import { isDemoProfile } from "@/lib/demo-profiles";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { getProfessionTags } from "@/lib/profession-tags";
import { professionalHistory } from "@/lib/professional-history";
import { demoPortfolio } from "@/lib/demo-portfolio";

export const Route = createFileRoute("/p/$id")({
  loader: async ({ context, params }) => {
    const profile = await context.queryClient.ensureQueryData(profileQuery(params.id));
    if (!profile?.is_provider) throw notFound();
    await context.queryClient.ensureQueryData(reviewsQuery(params.id));
    const demoImagePath = demoPortfolio(params.id)[0]?.url;
    const demoImage = demoImagePath ? new URL(demoImagePath, "https://periferia-servicos-perto.lovable.app").toString() : undefined;
    const externalAvatar = profile.avatar_url?.startsWith("https://") ? profile.avatar_url : undefined;
    return { name: profile.display_name, profession: profile.profession_tags.join(", "), image: demoImage ?? externalAvatar };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.name} — ${loaderData.profession} | Confia` },
          { name: "description", content: `Veja histórico, trabalhos e avaliações de ${loaderData.name} no Confia.` },
          { property: "og:title", content: `${loaderData.name} | Confia` },
          { property: "og:description", content: loaderData.profession },
          { property: "og:type", content: "profile" },
          { name: "twitter:card", content: loaderData.image ? "summary_large_image" : "summary" },
          ...(loaderData.image ? [
            { property: "og:image", content: loaderData.image },
            { name: "twitter:image", content: loaderData.image },
          ] : []),
        ]
      : [{ title: "Perfil | Confia" }, { name: "robots", content: "noindex" }],
  }),
  errorComponent: () => <p className="p-8 text-center">Não foi possível carregar o perfil.</p>,
  notFoundComponent: () => (
    <div className="p-10 text-center">
      <p>Perfil não encontrado.</p>
      <Link to="/" className="text-primary underline">Voltar para Serviços</Link>
    </div>
  ),
  component: ProfilePage,
});

const reviewSchema = z.object({
  rating: z.number().int().min(1, "Escolha uma nota").max(5),
  comment: z.string().trim().max(1000, "Máximo de 1000 caracteres"),
});

function reviewerName(name: string | undefined) {
  const parts = (name || "Vizinha").trim().split(/\s+/);
  if (parts.length === 1) return parts[0];
  return `${parts[0]} ${parts.at(-1)?.[0] ?? ""}.`;
}

function ProfilePage() {
  const { id } = Route.useParams();
  const { data: profile } = useSuspenseQuery(profileQuery(id));
  const { data: reviews } = useSuspenseQuery(reviewsQuery(id));
  const { user, ready } = useSessionUser();
  const qc = useQueryClient();
  const avatarUrls = useProfileAvatarUrls([id]);
  const progress = useDemoProgress();
  const { saved, toggle } = useFavorites(user?.id ?? "visitante");
  const portfolio = useQuery({
    queryKey: ["service-posts", "portfolio", id],
    enabled: !demoMode && !isDemoProfile(id) && Boolean(profile?.is_provider),
    queryFn: () => listServicePosts({ data: { offset: 0, authorId: id } }),
    staleTime: 5 * 60 * 1000,
  });
  if (!profile?.is_provider) return <p className="p-8 text-center">Este perfil não oferece serviços.</p>;

  const demo = isDemoProfile(id);
  const history = professionalHistory(id);
  const professions = getProfessionTags(profile);
  const place = [profile.neighborhood, profile.city].filter(Boolean).join(", ");
  const payments = profile.payment_methods.map(paymentLabel);
  const photos = demo ? demoPortfolio(id) : portfolio.data?.posts.flatMap(post =>
    post.photoUrl ? [{ url: post.photoUrl, alt: post.caption || "Trabalho de " + profile.display_name }] : []
  ) ?? [];
  const mine = user ? reviews.find((review) => review.author_id === user.id) : undefined;
  const wa = whatsappNumber(profile.whatsapp);
  const whatsappText = encodeURIComponent("Oi! Vi seu perfil no Confia");

  return (
    <main className="mx-auto max-w-3xl px-4 py-3 pb-10 sm:py-5">
      <div className="mb-3 flex items-center justify-between">
        <Link to="/" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary"><ArrowLeft size={17}/> Serviços</Link>
        {demo && <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">Perfil fictício</span>}
      </div>
      <section className="profile-intro relative rounded-2xl border bg-card shadow-sm">
        {demo && !photos[0] && <DemoBanner id={id} />}
        {demo && photos[0] && <a href={photos[0].url} target="_blank" rel="noreferrer"><img className="aspect-[2.8] w-full rounded-t-2xl object-cover" src={photos[0].url} alt={photos[0].alt} /></a>}
        <button type="button" className="heart" aria-pressed={saved.includes(id)} aria-label={"Favoritar " + profile.display_name} onClick={() => toggle(id)}>
          <Heart size={20} fill={saved.includes(id) ? "currentColor" : "none"} />
        </button>
        <div className="p-5 sm:p-7">
        <div className={demo ? "flex items-center gap-3" : "flex items-center gap-3 pr-10"}>
          <PersonAvatar name={profile.display_name} url={avatarUrls[id] ?? null} size={60} />
          <div className="min-w-0 flex-1">
            <h1 className="break-words text-2xl sm:text-3xl font-extrabold leading-tight">{profile.display_name}</h1>
            <p className="mt-1 font-medium">{professions.join(" · ") || "Serviços"}</p>
            <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground"><MapPin className="size-4 shrink-0" /> {place || "Localidade não informada"}</p>
          </div>
        </div>
        <p className="mt-5 text-sm font-semibold">{history.startingPrice !== null ? `A partir de R$ ${history.startingPrice}` : "Valor a combinar"}{payments.length ? ` · ${payments.join(", ")}` : ""}</p>
        {demo && <div className="mt-4 flex flex-wrap gap-2"><span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground"><Home className="size-3.5" /> Atende em casa</span><span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground"><Navigation className="size-3.5" /> Vai até você</span></div>}
        {profile.bio && <p className="mt-5 border-t pt-5 text-sm leading-relaxed text-muted-foreground">{profile.bio}</p>}
        </div>
      </section>

      <section aria-labelledby="historico" className="mt-5 rounded-2xl border bg-card p-4 shadow-sm sm:p-5">
        <h2 id="historico" className="font-display text-xl font-extrabold">Histórico no Confia</h2>
        <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
          <div className="flex flex-col"><dt className="order-2 mt-1 text-xs leading-tight text-muted-foreground">atendimentos realizados</dt><dd className="font-display text-3xl font-extrabold text-primary">{history.confirmedAppointments + (id === demoProfessionalId && progress.confirmed ? 1 : 0)}</dd></div>
          <div className="flex flex-col"><dt className="order-2 mt-1 text-xs leading-tight text-muted-foreground">clientes diferentes</dt><dd className="font-display text-3xl font-extrabold text-primary">{history.differentClients}</dd></div>
          <div className="flex flex-col"><dt className="order-2 mt-1 text-xs leading-tight text-muted-foreground">ativa desde</dt><dd className="font-display text-3xl font-extrabold text-primary">{history.activeSince ?? "—"}</dd></div>
        </dl>
      </section>

      {!demo && <section aria-labelledby="trabalhos" className="mt-7">
        <h2 id="trabalhos" className="text-2xl font-extrabold">Trabalhos</h2>
        {photos.length ? (
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {photos.map(photo => <a key={photo.url} href={photo.url} target="_blank" rel="noreferrer">
              <img src={photo.url} alt={photo.alt} className="aspect-square w-full rounded-[14px] object-cover" />
            </a>)}
          </div>
        ) : portfolio.isError ? (
          <Button variant="outline" onClick={() => portfolio.refetch()}>Tentar carregar trabalhos</Button>
        ) : <p className="mt-3 text-sm text-muted-foreground">{portfolio.isFetching ? "Carregando trabalhos…" : "Nenhum trabalho publicado ainda."}</p>}
      </section>}

      <div className="mt-6">
        {demo ? <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground"><MessageCircle size={17} /> Contato indisponível na demonstração</p> : wa ? (
          <Button asChild className="w-full"><a href={`https://wa.me/${wa}?text=${whatsappText}`} target="_blank" rel="noreferrer"><MessageCircle /> Chamar no WhatsApp</a></Button>
        ) : <Button className="w-full" disabled><MessageCircle /> WhatsApp não informado</Button>}
      </div>

      <section className="mt-9" aria-labelledby="avaliacoes">
        <h2 id="avaliacoes" className="text-2xl font-extrabold">Avaliações</h2>
        {!demo && ready && !user && <p className="mt-4 rounded-2xl bg-secondary p-4 text-secondary-foreground"><Link to="/entrar" search={{ voltar: "/p/" + id }} className="font-semibold underline">Entre</Link> para deixar sua avaliação.</p>}
        {!demo && user && user.id !== id && (
          <ReviewForm
            key={mine?.id ?? "new"}
            providerId={id}
            userId={user.id}
            initial={mine ? { rating: mine.rating, comment: mine.comment } : undefined}
            onSaved={() => {
              qc.invalidateQueries({ queryKey: ["reviews", id] });
              qc.invalidateQueries({ queryKey: ["providers"] });
            }}
          />
        )}
        <ul className="mt-5 space-y-3">
          {id === demoProfessionalId && progress.rating > 0 && (
            <li className="rounded-2xl border bg-card p-4">
              <p className="font-semibold">Cliente da demonstração</p>
              <Stars value={progress.rating} />
              <p className="mt-2 text-sm text-muted-foreground">Avaliação fictícia desta sessão</p>
            </li>
          )}
          {reviews.length === 0 && !(id === demoProfessionalId && progress.rating) && <li className="rounded-2xl border bg-card p-4 text-muted-foreground">Ainda sem avaliações.</li>}
          {reviews.map((review) => (
            <li key={review.id} className="rounded-2xl border bg-card p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div><p className="font-semibold">{reviewerName(review.author?.display_name)}</p><p className="mt-1 text-xs text-muted-foreground">{review.rating} de 5 · {new Date(review.created_at).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" })}</p></div>
                <Stars value={review.rating} size={16} />
              </div>
              {review.comment && <p className="mt-3 text-sm leading-relaxed">{review.comment}</p>}
              {demo && <p className="mt-3 w-fit rounded-full bg-success px-3 py-1 text-xs font-semibold text-success-foreground">Avaliação fictícia</p>}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

function ReviewForm({ providerId, userId, initial, onSaved }: {
  providerId: string; userId: string; initial: { rating: number; comment: string } | undefined; onSaved: () => void;
}) {
  const [rating, setRating] = useState(initial?.rating ?? 0);
  const [comment, setComment] = useState(initial?.comment ?? "");
  useEffect(() => { setRating(initial?.rating ?? 0); setComment(initial?.comment ?? ""); }, [initial?.rating, initial?.comment]);
  const save = useMutation({
    mutationFn: async () => {
      const parsed = reviewSchema.parse({ rating, comment });
      const { error } = await supabase.from("reviews").upsert(
        { provider_id: providerId, author_id: userId, ...parsed },
        { onConflict: "provider_id,author_id" },
      );
      if (error) throw error;
    },
    onSuccess: () => { toast.success("Avaliação salva!"); onSaved(); },
    onError: (error) => toast.error(error instanceof z.ZodError ? (error.issues[0]?.message ?? "Dados inválidos") : "Não foi possível salvar."),
  });
  return (
    <form className="mt-4 space-y-3 rounded-2xl border bg-card p-4" onSubmit={(event) => { event.preventDefault(); save.mutate(); }}>
      <p className="font-semibold">{initial ? "Editar sua avaliação" : "Deixe sua avaliação"}</p>
      <Stars value={rating} size={28} onChange={setRating} />
      <Textarea aria-label="Comentário" placeholder="Como foi o atendimento?" maxLength={1000} value={comment} onChange={(event) => setComment(event.target.value)} />
      <Button type="submit" disabled={save.isPending}>Publicar avaliação</Button>
    </form>
  );
}
