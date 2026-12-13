import { adAfter, type Placement } from "@/lib/ad-placement";
import { ArrowUpRight, ChartNoAxesCombined, Landmark, Network, Sun } from "lucide-react";

const ads = {
  services: {
    brand: "Petrobras",
    title: "Projetos que movimentam comunidades",
    description: "Conheça as iniciativas da Petrobras em cultura, educação e meio ambiente.",
    action: "Visitar a Petrobras",
    url: "https://petrobras.com.br/",
    Icon: Sun,
    theme: "bg-[#005842] text-[#ffdf60]",
  },
  feed: {
    brand: "Black Money Inc.",
    title: "Amplie sua rede de negócios",
    description:
      "Explore iniciativas de formação e conexão entre profissionais e empreendedores negros.",
    action: "Conhecer a Black Money Inc.",
    url: "https://www.bminc.com.br/",
    Icon: Network,
    theme: "bg-[#271b22] text-[#ffbf77]",
  },
  community: {
    brand: "GOV.BR",
    title: "Precisa de um serviço público?",
    description:
      "Encontre serviços e orientações para quem trabalha por conta própria no portal do governo federal.",
    action: "Acessar o GOV.BR",
    url: "https://www.gov.br/pt-br",
    Icon: Landmark,
    theme: "bg-[#123c84] text-[#ffe267]",
  },
  education: {
    brand: "Sebrae",
    title: "Planeje as finanças do seu negócio",
    description:
      "Conheça a Planejadora Financeira Empresarial do Sebrae e organize as contas da sua empresa.",
    action: "Abrir a Planejadora",
    url: "https://planejadora.sebrae.com.br/",
    Icon: ChartNoAxesCombined,
    theme: "bg-[#003b92] text-[#88ecff]",
  },
};

export function SponsorSpot({
  placement,
  compact = false,
}: {
  placement: keyof typeof ads;
  compact?: boolean;
}) {
  const ad = ads[placement];

  return (
    <aside
      aria-label={"Publicidade de demonstração · " + ad.brand}
      className={
        "flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm " +
        (compact ? "h-full" : "sm:flex-row")
      }
    >
      <div
        className={
          "relative isolate flex items-center gap-3 overflow-hidden px-5 py-4 " +
          ad.theme +
          (compact
            ? " sm:min-h-32"
            : " sm:w-44 sm:shrink-0 sm:flex-col sm:justify-center sm:text-center")
        }
      >
        <span
          aria-hidden="true"
          className="absolute -right-16 -top-16 -z-10 size-44 rounded-full border-[24px] border-current opacity-10"
        />
        <ad.Icon aria-hidden="true" className="size-8 shrink-0 sm:size-10" strokeWidth={1.6} />
        <span className="text-xl font-extrabold leading-tight text-white">{ad.brand}</span>
      </div>
      <div className="flex flex-1 flex-col items-start p-5">
        <p className="text-xs font-semibold text-muted-foreground">Publicidade · Demonstração</p>
        <h3 className="mt-2 text-xl font-bold leading-tight">{ad.title}</h3>
        <p className="mb-3 mt-2 text-sm leading-relaxed text-muted-foreground">{ad.description}</p>
        <a
          href={ad.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex min-h-11 items-center gap-2 rounded-xl bg-secondary px-3 py-2 text-sm font-bold text-secondary-foreground hover:underline focus-visible:ring-2 focus-visible:ring-primary"
        >
          {ad.action}
          <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
          <span className="sr-only"> (abre em nova aba)</span>
        </a>
      </div>
    </aside>
  );
}

export function PostAd({ placement, count }: { placement: Placement; count: number }) {
  const ad = adAfter(placement, count);
  return ad ? <SponsorSpot placement={ad} /> : null;
}
