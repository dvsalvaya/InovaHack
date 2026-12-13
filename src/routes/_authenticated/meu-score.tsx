import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { DemoScore } from "@/components/DemoScore";
import { profileQuery } from "@/lib/queries";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/meu-score")({
  head: () => ({
    meta: [
      { title: "Meu score | Confia" },
      { name: "description", content: "Veja seu score de demonstração e como construir seu histórico no Confia." },
      { property: "og:title", content: "Meu score | Confia" },
      { property: "og:description", content: "Acompanhe como atendimentos realizados constroem seu histórico." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(profileQuery(context.userId)),
  component: MyScore,
});

function MyScore() {
  const { userId } = Route.useRouteContext();
  const { data: profile } = useSuspenseQuery(profileQuery(userId));

  if (!profile?.is_provider) {
    return (
      <main className="mx-auto max-w-xl px-4 py-10">
        <h1 className="text-3xl font-extrabold">Meu score</h1>
        <p className="mt-4 rounded-2xl bg-secondary p-4 text-secondary-foreground">O score é exclusivo para quem oferece serviços. Ative “Ofereço serviços” no seu perfil para conhecer essa área.</p>
        <Button asChild className="mt-5"><Link to="/meu-perfil">Ir para Meu perfil</Link></Button>
      </main>
    );
  }

  return <DemoScore />;
}
