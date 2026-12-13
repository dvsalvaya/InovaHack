import { ProfessionTags } from "@/components/ProfessionTags";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery, useSuspenseInfiniteQuery } from "@tanstack/react-query";
import { uuidText } from "@/lib/uuid-text";
import { useSessionUser } from "@/hooks/use-session";
import { communityTopicQuery, communityRepliesQuery } from "@/lib/community";
import { CommunityForm, CommunityLogin, DeleteCommunityMessage } from "@/components/CommunityForms";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/comunidade_/$id")({
  head: () => ({ meta: [
    { title: "Conversa da comunidade — Confia" },
    { name: "description", content: "Participe da conversa e compartilhe sua experiência na comunidade Confia." },
    { property: "og:title", content: "Conversa da comunidade — Confia" },
    { property: "og:description", content: "Troca de experiências e ajuda entre profissionais do bairro." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  loader: async ({ context, params }) => {
    if (!uuidText.safeParse(params.id).success) throw notFound();
    await Promise.all([context.queryClient.ensureQueryData(communityTopicQuery(params.id)), context.queryClient.ensureInfiniteQueryData(communityRepliesQuery(params.id))]);
  },
  pendingComponent: () => <p role="status" className="p-8 text-center">Carregando conversa…</p>,
  errorComponent: () => <p role="alert" className="p-8 text-center">Não foi possível carregar a conversa. Atualize a página para tentar novamente.</p>,
  notFoundComponent: () => <main className="p-8 text-center"><h1 className="text-2xl font-bold">Conversa não encontrada</h1><Link to="/comunidade" className="mt-4 inline-block text-primary underline">Voltar à comunidade</Link></main>,
  component: TopicPage,
});
function TopicPage() {
  const { id } = Route.useParams();
  const { user, ready } = useSessionUser();
  const { data: topic } = useSuspenseQuery(communityTopicQuery(id));
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isFetchNextPageError } = useSuspenseInfiniteQuery(communityRepliesQuery(id));
  const replies = data.pages.flatMap((page) => page.rows);
  return <main className="mx-auto max-w-3xl space-y-6 px-4 py-8 pb-16"><Link to="/comunidade" className="text-sm font-semibold text-primary underline underline-offset-4">← Voltar à comunidade</Link>
    <article className="rounded-2xl border bg-card p-5 sm:p-8"><span className="inline-block max-w-full break-words rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">{topic.area}</span><h1 className="mt-4 break-words text-3xl font-extrabold">{topic.title}</h1><div className="mt-3 text-sm text-muted-foreground">{topic.author?.is_provider ? <Link to="/p/$id" params={{ id: topic.author_id }} className="font-semibold text-primary underline">{topic.author?.display_name || "Pessoa da comunidade"}</Link> : <strong>{topic.author?.display_name || "Pessoa da comunidade"}</strong>}<ProfessionTags profile={topic.author} /></div><p className="mt-6 whitespace-pre-wrap break-words leading-relaxed">{topic.body}</p>{user?.id === topic.author_id && <div className="mt-4"><DeleteCommunityMessage id={id} topic /></div>}</article>
    <section aria-label="Respostas da comunidade" className="space-y-4"><h2 className="text-xl font-bold">Respostas da comunidade</h2>{!replies.length && <p className="rounded-2xl border border-dashed p-6 text-sm text-muted-foreground">Ainda não há respostas. Sua experiência pode abrir caminhos para alguém.</p>}{replies.map((reply) => <article key={reply.id} className="rounded-2xl border bg-card p-5">{reply.author?.is_provider ? <Link to="/p/$id" params={{ id: reply.author_id }} className="font-bold text-primary underline underline-offset-4">{reply.author?.display_name || "Pessoa da comunidade"}</Link> : <strong>{reply.author?.display_name || "Pessoa da comunidade"}</strong>}<ProfessionTags profile={reply.author} /><p className="mt-3 whitespace-pre-wrap break-words leading-relaxed">{reply.body}</p>{user?.id === reply.author_id && <div className="mt-3"><DeleteCommunityMessage id={reply.id} /></div>}</article>)}{isFetchNextPageError && <p role="alert">Não foi possível carregar mais respostas. Tente novamente.</p>}{hasNextPage && <Button variant="secondary" onClick={() => fetchNextPage()} disabled={isFetchingNextPage}>{isFetchingNextPage ? "Carregando…" : "Ver mais respostas"}</Button>}</section>
    {ready ? user ? <section className="rounded-2xl border bg-card p-5"><h2 className="mb-4 text-xl font-bold">Compartilhe sua experiência</h2><CommunityForm topicId={id} /></section> : <CommunityLogin reply /> : <p role="status">Carregando…</p>}
  </main>;
}
