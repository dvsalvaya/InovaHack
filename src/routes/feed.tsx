import { demoMode } from "@/lib/demo-mode";
import { ProfessionTags } from "@/components/ProfessionTags";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQueryClient, useSuspenseInfiniteQuery } from "@tanstack/react-query";
import { Fragment, Suspense } from "react";
import { Camera, MapPin } from "lucide-react";
import { toast } from "sonner";
import { useSessionUser } from "@/hooks/use-session";
import { servicePostsQuery, SERVICE_PHOTOS_BUCKET } from "@/lib/service-posts";
import { supabase } from "@/integrations/supabase/client";
import { PersonAvatar } from "@/components/Avatar";
import { ServicePostComposer } from "@/components/ServicePostComposer";
import { DemoWorks } from "@/components/DemoWorks";
import { SponsorSpot } from "@/components/SponsorSpot";
import { Button } from "@/components/ui/button";
import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from "@/components/ui/alert-dialog";

export const Route = createFileRoute("/feed")({
  head: () => ({ meta: [
    { title: "Feed de trabalhos — Confia" },
    { name: "description", content: "Veja fotos dos serviços realizados pelos profissionais do bairro e compartilhe seus trabalhos no Confia." },
    { property: "og:title", content: "Feed de trabalhos — Confia" },
    { property: "og:description", content: "Talentos do bairro, resultados de verdade. Conheça os trabalhos dos profissionais no Confia." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  loader: ({ context }) => context.queryClient.ensureInfiniteQueryData(servicePostsQuery()),
  pendingComponent: () => <p className="p-8 text-center" role="status">Carregando trabalhos…</p>,
  errorComponent: () => <p className="p-8 text-center">Não foi possível carregar os trabalhos. Atualize a página para tentar novamente.</p>,
  notFoundComponent: () => <p className="p-8 text-center">Feed não encontrado.</p>,
  component: WorkFeed,
});

function WorkFeed() {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isFetchNextPageError } = useSuspenseInfiniteQuery(servicePostsQuery());
  const { user, ready } = useSessionUser();
  const posts = data.pages.flatMap((page) => page.posts);
  return (
    <main className="mx-auto max-w-5xl px-4 pb-16">
      <section className="py-8 sm:py-12">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">Feito no bairro</p>
        <h1 className="mt-2 text-4xl font-extrabold sm:text-5xl">Talento que dá para ver.</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">Fotos de serviços realizados por quem faz acontecer. Conheça os resultados e encontre seu próximo profissional de confiança.</p>
      </section>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:has-[section:only-child]:grid-cols-1 lg:has-[section:only-child]:max-w-2xl lg:mx-auto">
        {!demoMode && <aside className="lg:sticky lg:top-32 lg:col-start-2 lg:row-start-1">
          {ready && user ? <Suspense fallback={<p role="status" className="rounded-2xl border p-5">Carregando seu perfil…</p>}><ServicePostComposer userId={user.id} /></Suspense> : ready ? (
            <div className="rounded-2xl border bg-card p-5"><Camera aria-hidden="true" className="size-7 text-primary" /><h2 className="mt-3 text-lg font-bold">Seu trabalho merece ser visto</h2><p className="mt-2 text-sm text-muted-foreground">Entre na sua conta para publicar fotos dos serviços que você realizou.</p><Button asChild className="mt-4 rounded-full"><Link to="/entrar" search={{ voltar: "/feed" }}>Entrar para publicar</Link></Button></div>
          ) : <p role="status" className="rounded-2xl border p-5">Carregando…</p>}
        </aside>}
        <section aria-label="Trabalhos publicados" className="min-w-0 space-y-5 lg:col-start-1 lg:row-start-1">
          {posts.length === 0 ? <DemoWorks withAdvertisement /> : posts.map((post, index) => (
            <Fragment key={post.id}><article className="overflow-hidden rounded-2xl border bg-card shadow-sm">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 p-4">
                <div className="flex min-w-0 items-center gap-3 rounded-lg">
                  <PersonAvatar name={post.author?.display_name ?? "Profissional"} url={post.author?.avatarUrl} size={44} />
                  <div className="min-w-0"><h2 className="truncate font-bold">{post.author?.display_name ?? "Profissional"}</h2><ProfessionTags profile={post.author} /></div>
                </div>
                {user?.id === post.author_id && <DeletePost postId={post.id} photoPath={post.photo_path} />}
              </div>
              {post.photoUrl ? <img src={post.photoUrl} alt={post.caption || `Serviço realizado por ${post.author?.display_name ?? "profissional do bairro"}`} width={800} height={600} loading={index === 0 ? "eager" : "lazy"} fetchPriority={index === 0 ? "high" : "auto"} className="aspect-[4/3] w-full bg-secondary object-contain" /> : <div className="flex aspect-[4/3] items-center justify-center bg-secondary p-4 text-sm text-muted-foreground">Foto indisponível. Atualize a página para tentar novamente.</div>}
              <div className="space-y-3 p-4">
                {post.caption && <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">{post.caption}</p>}
                <div className="flex items-center gap-1 text-xs text-muted-foreground"><MapPin aria-hidden="true" className="size-3.5 shrink-0" /><span>{[post.author?.neighborhood, post.author?.city].filter(Boolean).join(", ") || "Localidade não informada"}</span></div>
                {post.author?.is_provider && <Link to="/p/$id" params={{ id: post.author_id }} className="inline-block text-sm font-semibold text-primary underline underline-offset-4">Ver perfil e avaliações</Link>}
              </div>
            </article>{index === 0 && <SponsorSpot placement="feed" />}</Fragment>
          ))}
          {posts.length > 0 && <DemoWorks />}
          {isFetchNextPageError && <p role="alert" className="text-sm text-destructive">Não foi possível carregar mais trabalhos. Tente novamente.</p>}
          {hasNextPage && <Button variant="secondary" className="w-full rounded-full" onClick={() => fetchNextPage()} disabled={isFetchingNextPage}>{isFetchingNextPage ? "Carregando…" : "Ver mais trabalhos"}</Button>}
        </section>
      </div>
    </main>
  );
}

function DeletePost({ postId, photoPath }: { postId: string; photoPath: string }) {
  const qc = useQueryClient();
  const remove = useMutation({
    mutationFn: async () => {
      const { data, error } = await supabase.from("service_posts").delete().eq("id", postId).select("id");
      if (error || !data?.length) throw new Error("Não foi possível excluir este trabalho.");
      const { error: photoError } = await supabase.storage.from(SERVICE_PHOTOS_BUCKET).remove([photoPath]);
      return Boolean(photoError);
    },
    onSuccess: async (photoError) => {
      toast.success("Trabalho excluído do feed.");
      if (photoError) toast.error("O arquivo da foto não pôde ser removido, mas não aparece mais no feed.");
      await qc.invalidateQueries({ queryKey: ["service-posts"] });
    },
    onError: (error) => toast.error(error.message),
  });
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild><Button variant="ghost" size="sm" disabled={remove.isPending}>Excluir</Button></AlertDialogTrigger>
      <AlertDialogContent><AlertDialogHeader><AlertDialogTitle>Excluir este trabalho?</AlertDialogTitle><AlertDialogDescription>A publicação será removida do feed. Essa ação não pode ser desfeita.</AlertDialogDescription></AlertDialogHeader><AlertDialogFooter><AlertDialogCancel>Cancelar</AlertDialogCancel><AlertDialogAction onClick={() => remove.mutate()}>Excluir trabalho</AlertDialogAction></AlertDialogFooter></AlertDialogContent>
    </AlertDialog>
  );
}