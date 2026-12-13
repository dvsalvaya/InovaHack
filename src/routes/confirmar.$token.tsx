import { useDemoProgress } from "@/lib/demo-progress";
import { demoMode } from "@/lib/demo-mode";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Check, CircleAlert } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Stars } from "@/components/Stars";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/confirmar/$token")({
  head: () => ({
    meta: [
      { title: "Confirme seu atendimento | Confia" },
      { name: "description", content: "Confirme um atendimento e ajude a construir um histórico de confiança no Confia." },
      { property: "og:title", content: "Confirme seu atendimento | Confia" },
      { property: "og:description", content: "Sua confirmação ajuda a profissional a construir seu histórico no Confia." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ConfirmAppointment,
});

const appointment = {
  professional: "Jéssica Nails",
  service: "Alongamento de unhas",
  value: "R$ 80,00 · Pix",
  date: "12/12/2026",
};

function ConfirmAppointment() {
  const progress = useDemoProgress();
  const [declined, setDeclined] = useState(false);
  const status = progress.rating ? "reviewed" : progress.confirmed ? "confirmed" : declined ? "declined" : "pending";
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  function submitReview() {
    if (!rating) return;
    progress.review(rating);
    toast.success("Avaliação de demonstração registrada nesta tela.");
  }

  return (
    <main className="mx-auto max-w-xl px-4 py-8 sm:py-12">
      <p className="mb-4 rounded-2xl bg-secondary p-3 text-sm font-medium text-secondary-foreground">Demonstração: este link não registra um atendimento real.</p>
      <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl">Confirme seu atendimento</h1>
      <p className="mt-3 leading-relaxed text-muted-foreground"><strong className="text-foreground">{appointment.professional}</strong> diz que atendeu você. Foi isso mesmo?</p>

      <section aria-label="Dados do atendimento" className="mt-6 rounded-2xl border bg-card p-4 shadow-sm">
        <dl className="divide-y divide-border">
          {([
            ["Profissional", appointment.professional],
            ["Serviço", appointment.service],
            ["Valor", appointment.value],
            ["Data", appointment.date],
          ] as const).map(([label, value]) => (
            <div key={label} className="flex items-start justify-between gap-4 py-3 text-sm first:pt-1 last:pb-1">
              <dt className="shrink-0 text-muted-foreground">{label}</dt>
              <dd className="text-right font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {status === "pending" && (
        <div className="mt-5 space-y-3">
          <Button className="min-h-14 w-full text-base" onClick={() => progress.confirm()}>Confirmo que fui atendida</Button>
          <Button variant="outline" className="w-full" onClick={() => setDeclined(true)}>Não foi assim</Button>
        </div>
      )}

      {(status === "confirmed" || status === "reviewed") && (
        <section className="mt-6 rounded-2xl border bg-card p-5 text-center" aria-live="polite">
          <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-success text-success-foreground"><Check className="size-6" /></span>
          <h2 className="mt-3 text-2xl font-extrabold">Atendimento confirmado</h2>
          <p className="mt-2 text-sm text-muted-foreground">O score de demonstração passou de 62 para 65 pontos.</p>
          {status === "confirmed" ? (
            <div className="mt-6 border-t pt-5 text-left">
              <h3 className="font-display text-xl font-extrabold">Como foi o atendimento?</h3>
              <p className="mt-1 text-sm text-muted-foreground">Escolha uma nota de 1 a 5. O comentário é opcional.</p>
              <div className="mt-4"><Stars value={rating} size={30} onChange={setRating} /></div>
              <Textarea aria-label="Comentário opcional" className="mt-4 bg-card" placeholder="Conte como foi, se quiser" maxLength={1000} value={comment} onChange={(event) => setComment(event.target.value)} />
              <Button className="mt-4 w-full" disabled={!rating} onClick={submitReview}>Enviar avaliação</Button>
            </div>
          ) : <p className="mt-5 rounded-xl bg-success p-3 text-sm font-semibold text-success-foreground">Sua avaliação de demonstração foi concluída.</p>}
        </section>
      )}

      {status === "declined" && (
        <section className="mt-6 rounded-2xl border bg-card p-5" aria-live="polite">
          <CircleAlert className="size-7 text-primary" />
          <h2 className="mt-3 text-xl font-extrabold">Resposta registrada nesta demonstração</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Num atendimento real, essa informação seria usada para revisar o registro. Nenhum dado foi salvo aqui.</p>
          <Button variant="outline" className="mt-4 w-full" onClick={() => setDeclined(false)}>Voltar</Button>
        </section>
      )}

      <Button asChild variant="outline" className="mt-6 w-full"><Link to={demoMode ? "/entrar" : "/meu-score"}>Ver meu score</Link></Button>
      <p className="mt-4 text-xs text-muted-foreground">Simulação nesta aba. A nota atualiza a demonstração e o comentário não é armazenado.</p>
    </main>
  );
}
