import { Link } from "@tanstack/react-router";
import { Building2, CalendarCheck, Plus, UserRoundPlus, UsersRound } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { demoProfessionalId, useDemoProgress } from "@/lib/demo-progress";

const tips = [
  { icon: CalendarCheck, title: "Peça confirmação de todo atendimento", points: "+3 pontos por atendimento" },
  { icon: UserRoundPlus, title: "Atenda clientes diferentes", points: "+5 pontos por cliente nova" },
  { icon: UsersRound, title: "Mantenha atividade todo mês", points: "+2 pontos por mês ativo" },
];

export function DemoScore() {
  const progress = useDemoProgress();
  return (
    <main className="mx-auto max-w-2xl px-4 py-8 sm:py-10">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-4xl font-extrabold">Meu score</h1>
        <Badge variant="secondary">Demonstração</Badge>
      </div>
      <section aria-label="Score de demonstração" className="score-panel">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Jéssica Nails</h2>
          <span className="rounded-full bg-white/20 px-4 py-1 text-sm font-bold">Faixa B</span>
        </div>
        <p className="my-4 font-display text-7xl font-extrabold leading-none">{progress.score} <span className="text-xl font-medium">de 100</span></p>
        <div role="progressbar" aria-label="Score" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress.score} className="h-3 overflow-hidden rounded-full bg-white/25">
          <div className="h-full rounded-full bg-highlight transition-all" style={{ width: progress.score + "%" }} />
        </div>
        <p className="mt-4 text-sm">Simulação nesta aba. Nenhum dado é enviado a instituições.</p>
      </section>

      <div className="mt-5 grid gap-3">
        {progress.confirmed && <p role="status" className="rounded-xl bg-secondary p-4 font-semibold">Atendimento confirmado · +3 pontos{progress.rating ? " · " + progress.rating + " de 5 estrelas" : ""}</p>}
        {progress.confirmed && <Link className="text-center font-semibold text-primary underline" to="/p/$id" params={{ id: demoProfessionalId }}>Ver histórico de Jéssica</Link>}
        <Button asChild className="w-full"><Link to="/confirmar/$token" params={{ token: "demonstracao" }}>{!progress.confirmed && <Plus />}{progress.confirmed ? "Ver atendimento" : "Registrar atendimento"}</Link></Button>
        <Button variant="outline" className="w-full" onClick={progress.toggle}><Building2 />{progress.authorized ? "Revogar autorização" : "Autorizar uma instituição"}</Button>
        {progress.authorized && <p role="status" className="text-sm">Acesso simulado concedido à Cooperativa Exemplo, instituição fictícia.</p>}
        {(progress.confirmed || progress.authorized) && <Button variant="ghost" onClick={progress.reset}>Reiniciar demonstração</Button>}
      </div>

      <section className="mt-8" aria-labelledby="como-subir">
        <h2 id="como-subir" className="text-2xl font-extrabold">Como aumentar seu score</h2>
        <div className="mt-4 divide-y rounded-2xl border bg-card">
          {tips.map(({ icon: Icon, title, points }) => (
            <article key={title} className="flex items-center gap-4 p-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground"><Icon className="size-5" /></span>
              <div><h3 className="font-display font-extrabold leading-snug">{title}</h3><p className="mt-1 text-sm font-semibold text-primary">{points}</p></div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
