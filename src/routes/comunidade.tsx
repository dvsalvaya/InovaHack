import { demoMode } from "@/lib/demo-mode";
import { ProfessionTags } from "@/components/ProfessionTags";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Fragment } from "react";
import { useSuspenseInfiniteQuery } from "@tanstack/react-query";
import { MessagesSquare, ArrowUpRight, SquarePen } from "lucide-react";
import { useSessionUser } from "@/hooks/use-session";
import { communityTopicsQuery } from "@/lib/community";
import { CommunityForm, CommunityLogin } from "@/components/CommunityForms";
import { SponsorSpot } from "@/components/SponsorSpot";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

export const Route = createFileRoute("/comunidade")({
  head: () => ({ meta: [
    { title: "Comunidade — Confia" },
    { name: "description", content: "Troque ideias, peça ajuda e compartilhe experiências com profissionais do bairro na comunidade Confia." },
    { property: "og:title", content: "Comunidade — Confia" },
    { property: "og:description", content: "Quem aprende junto vai mais longe. Tire dúvidas e compartilhe o que sabe." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }),
  loader: ({ context }) => context.queryClient.ensureInfiniteQueryData(communityTopicsQuery()),
  pendingComponent: () => <p role="status" className="p-8 text-center">Carregando conversas…</p>,
  errorComponent: () => <p role="alert" className="p-8 text-center">Não foi possível carregar a comunidade. Atualize a página para tentar novamente.</p>,
  notFoundComponent: () => <p className="p-8 text-center">Comunidade não encontrada.</p>,
  component: CommunityPage,
});
function CommunityPage() {
  const { user, ready } = useSessionUser();
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isFetchNextPageError } = useSuspenseInfiniteQuery(communityTopicsQuery());
  const topics = data.pages.flatMap((page) => page.rows);
  return <main className="mx-auto max-w-3xl px-4 pb-28">
    <section className="section-heading"><p className="text-xs font-semibold uppercase tracking-widest text-primary">Troca de experiências</p><h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">Comunidade</h1><p className="mt-3 max-w-2xl text-muted-foreground">Pergunte, compartilhe dicas e aprenda com quem trabalha no bairro.</p></section>
    <section aria-label="Conversas da comunidade" className="min-w-0 space-y-5"><h2 className="text-xl font-bold">Conversas da comunidade</h2>
        {!topics.length && <div className="rounded-2xl border border-dashed px-6 py-12 text-center"><MessagesSquare aria-hidden="true" className="mx-auto size-10 text-primary" /><h3 className="mt-4 text-xl font-bold">A primeira conversa pode ser sua</h3><p className="mt-2 text-sm text-muted-foreground">Tem uma dúvida ou uma dica que fez diferença? Compartilhe com o bairro.</p></div>}
        {topics.map((topic, index) => <Fragment key={topic.id}><article className="rounded-2xl border bg-card p-5 shadow-sm sm:p-7"><span className="inline-block max-w-full break-words rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">{topic.area}</span><h3 className="mt-3 break-words text-xl font-bold"><Link to="/comunidade/$id" params={{ id: topic.id }} className="hover:text-primary">{topic.title}</Link></h3><p className="mt-2 line-clamp-4 whitespace-pre-wrap break-words text-base leading-relaxed text-muted-foreground">{topic.body}</p><div className="mt-4 border-t pt-3 text-xs text-muted-foreground">{topic.author?.is_provider ? <Link to="/p/$id" params={{ id: topic.author_id }} className="font-semibold text-foreground underline underline-offset-4">{topic.author?.display_name || "Pessoa da comunidade"}</Link> : <strong>{topic.author?.display_name || "Pessoa da comunidade"}</strong>}<ProfessionTags profile={topic.author} /></div><Link to="/comunidade/$id" params={{ id: topic.id }} className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary">{topic.community_replies[0]?.count ?? 0} {(topic.community_replies[0]?.count ?? 0) === 1 ? "resposta" : "respostas"} · Ver conversa<ArrowUpRight aria-hidden="true" className="size-4" /></Link></article>{index === 0 && <SponsorSpot placement="community" />}</Fragment>)}
        {isFetchNextPageError && <p role="alert">Não foi possível carregar mais conversas. Tente novamente.</p>}
        {hasNextPage && <Button variant="secondary" className="w-full rounded-full" onClick={() => fetchNextPage()} disabled={isFetchingNextPage}>{isFetchingNextPage ? "Carregando…" : "Ver mais conversas"}</Button>}
      </section>
    <p className="mt-6 text-xs leading-relaxed text-muted-foreground">Compartilhe experiências com respeito. As respostas são de outros usuários, não de especialistas verificados.</p>
    {ready && !demoMode && <Dialog>
      <DialogTrigger asChild><Button size="icon" aria-label="Criar postagem" title="Criar postagem" className="fixed right-5 bottom-[calc(5rem+env(safe-area-inset-bottom))] md:bottom-6 z-30 size-12 rounded-full shadow-lg sm:right-8"><SquarePen aria-hidden="true" className="size-5" /></Button></DialogTrigger>
      <DialogContent className="max-h-[85dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-2xl">
        <DialogHeader><DialogTitle>Criar postagem</DialogTitle><DialogDescription>Compartilhe uma dúvida, uma ideia ou algo que você aprendeu na prática.</DialogDescription></DialogHeader>
        {user ? <CommunityForm /> : <CommunityLogin />}
      </DialogContent>
    </Dialog>}
  </main>;
}
