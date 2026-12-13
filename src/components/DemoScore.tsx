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
      <p className="mb-4 w-fit rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">Demonstração</p>
      <h1 className="text-4xl font-extrabold">Meu score</h1>
      <section aria-label="Score de demonstração" className="mt-5 rounded-2xl border bg-card p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <p className="font-display text-7xl font-extrabold leading-none text-primary">{progress.score} <span className="text-xl font-semibold text-muted-foreground">de 100</span></p>
          <Badge className="bg-success px-3 py-1 text-success-foreground hover:bg-success">Faixa B</Badge>
        </div>
        <div role="progressbar" aria-label="Score" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress.score} className="mt-6 h-3 overflow-hidden rounded-full bg-secondary">
          <div className="h-full rounded-full bg-primary" style={{ width: progress.score + "%" }} />
        </div>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Simulação de Jéssica Nails nesta aba. Nenhum dado é enviado a instituições.</p>
      </section>

      <section className="mt-8" aria-labelledby="como-subir">
        <h2 id="como-subir" className="text-2xl font-extrabold">Como subir</h2>
        <div className="mt-4 grid gap-3">
          {tips.map(({ icon: Icon, title, points }) => (
            <article key={title} className="flex items-start gap-4 rounded-2xl border bg-card p-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground"><Icon className="size-5" /></span>
              <div><h3 className="font-display font-extrabold leading-snug">{title}</h3><p className="mt-1 text-sm font-semibold text-primary">{points}</p></div>
            </article>
          ))}
        </div>
      </section>

      <div className="mt-7 grid gap-3">
        {progress.confirmed && <p role="status" className="rounded-xl bg-secondary p-4 font-semibold">Atendimento confirmado · +3 pontos{progress.rating ? " · " + progress.rating + " de 5 estrelas" : ""}</p>}
        {progress.confirmed && <Link className="text-center font-semibold text-primary underline" to="/p/$id" params={{ id: demoProfessionalId }}>Ver histórico de Jéssica</Link>}
        <Button asChild className="w-full"><Link to="/confirmar/$token" params={{ token: "demonstracao" }}><Plus />{progress.confirmed ? "Ver atendimento" : "Registrar atendimento"}</Link></Button>
        <Button variant="outline" className="w-full" onClick={progress.toggle}><Building2 />{progress.authorized ? "Revogar autorização" : "Autorizar uma instituição"}</Button>
        {progress.authorized && <p role="status" className="text-sm">Acesso simulado concedido à Cooperativa Exemplo, instituição fictícia.</p>}
        {(progress.confirmed || progress.authorized) && <Button variant="ghost" onClick={progress.reset}>Reiniciar demonstração</Button>}
      </div>
    </main>
  );
}
