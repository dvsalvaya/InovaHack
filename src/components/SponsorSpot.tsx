import { Store } from "lucide-react";

const messages = {
  services: { title: "Sua marca também faz parte do bairro", description: "Um espaço para negócios locais chegarem a quem procura serviços por aqui." },
  feed: { title: "Quem faz acontecer merece bons parceiros", description: "Um espaço para lojas de materiais e marcas que apoiam o trabalho dos profissionais." },
  community: { title: "Apoie quem compartilha conhecimento", description: "Um espaço para parceiros que querem fortalecer os profissionais do bairro." },
  education: { title: "Invista em quem está crescendo", description: "Um espaço para marcas que apoiam o desenvolvimento dos pequenos negócios." },
};

export function SponsorSpot({ placement }: { placement: keyof typeof messages }) {
  const message = messages[placement];
  if (placement === "education") {
    return (
      <aside aria-label="Espaço publicitário de demonstração" className="my-4 flex flex-wrap items-center gap-x-4 gap-y-1 rounded-xl border border-dashed px-4 py-3 text-sm text-muted-foreground">
        <span className="text-xs font-semibold text-primary">Publicidade · Demonstração</span>
        <span>{message.title}</span>
      </aside>
    );
  }
  return (
    <article aria-label="Espaço publicitário de demonstração" className="h-full rounded-2xl border bg-card p-5 shadow-sm sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
        <span className="rounded-full bg-secondary px-3 py-1 font-semibold text-primary">Publicidade</span>
        <span>Demonstração</span>
      </div>
      <div className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
        <div className="rounded-xl bg-secondary p-2.5 text-primary"><Store aria-hidden="true" className="size-5" /></div>
        <div className="min-w-0"><h3 className="text-lg font-bold">{message.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{message.description}</p></div>
      </div>
      <p className="mt-4 border-t pt-3 text-xs text-muted-foreground">Prévia · Rede de anúncios não ativada</p>
    </article>
  );
}