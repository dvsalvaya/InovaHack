import { ProfessionTags } from "@/components/ProfessionTags";
import { Fragment } from "react";
import { SponsorSpot } from "@/components/SponsorSpot";
import { Link } from "@tanstack/react-router";
import nails from "@/assets/demo-nails.asset.json";
import braids from "@/assets/demo-braids.asset.json";
import curls from "@/assets/demo-curls.asset.json";
import barber from "@/assets/demo-barber.asset.json";
import makeup from "@/assets/demo-makeup.asset.json";
import { Badge } from "@/components/ui/badge";
import { PersonAvatar } from "@/components/Avatar";

const examples = [
  { id: "00000000-0000-0000-0000-000000000001", name: "Jéssica Nails", profession_tags: ["Manicure e nail designer"], photo: nails.url, caption: "Unhas em tons de vinho e nude: uma ideia para mostrar seu trabalho no bairro.", alt: "Foto ilustrativa gerada por IA de unhas decoradas em vinho e nude" },
  { id: "00000000-0000-0000-0000-000000000002", name: "Tranças da Dandara", profession_tags: ["Trancista"], photo: braids.url, caption: "Box braids com detalhes dourados: inspiração de apresentação de um serviço.", alt: "Foto ilustrativa gerada por IA de box braids com detalhes dourados" },
  { id: "00000000-0000-0000-0000-000000000007", name: "Luana Cachos", profession_tags: ["Cabeleireira", "Cachos e finalização"], photo: curls.url, caption: "Finalização de cachos com definição e volume: exemplo de antes e depois para o perfil.", alt: "Foto ilustrativa gerada por IA de cabelo cacheado finalizado" },
  { id: "00000000-0000-0000-0000-000000000008", name: "Rafa Barber", profession_tags: ["Barbeiro"], photo: barber.url, caption: "Degradê com risco na navalha: uma forma de mostrar o capricho no corte.", alt: "Foto ilustrativa gerada por IA de corte degradê com desenho na navalha" },
  { id: "00000000-0000-0000-0000-000000000009", name: "Kel Makeup", profession_tags: ["Maquiadora", "Designer de sobrancelha"], photo: makeup.url, caption: "Maquiagem de festa com delineado marcado: ideia de post para atrair clientes de formatura.", alt: "Foto ilustrativa gerada por IA de maquiagem de festa com delineado" },
];
export function DemoWorks({ withAdvertisement = false }: { withAdvertisement?: boolean }) {
  return <section aria-label="Trabalhos de demonstração" className="space-y-5"><div className="rounded-2xl bg-secondary p-4 text-sm"><strong>Demonstração da plataforma</strong><p className="mt-1 text-muted-foreground">Perfis fictícios e fotos geradas por IA para apresentar a ideia. Não são serviços realizados por usuários reais.</p></div>{examples.map((example, index) => <Fragment key={example.id}><article className="overflow-hidden rounded-2xl border bg-card shadow-sm"><div className="p-4"><Link to="/p/$id" params={{ id: example.id }} className="flex items-center gap-3"><PersonAvatar name={example.name} size={44} /><div className="min-w-0"><h2 className="font-bold">{example.name}</h2><ProfessionTags profile={example} /></div></Link><Badge variant="secondary" className="mt-3">Perfil fictício · Demonstração</Badge></div><img src={example.photo} alt={example.alt} width={1472} height={1104} loading={index === 0 ? "eager" : "lazy"} fetchPriority={index === 0 ? "high" : "auto"} className="aspect-[4/3] w-full object-cover" /><div className="space-y-3 p-4"><p className="text-sm leading-relaxed">{example.caption}</p><Link to="/p/$id" params={{ id: example.id }} className="text-sm font-semibold text-primary underline underline-offset-4">Ver perfil de demonstração</Link></div></article>{withAdvertisement && index === 0 && <SponsorSpot placement="feed" />}</Fragment>)}</section>;
}
