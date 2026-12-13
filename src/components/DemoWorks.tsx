import { ProfessionTags } from "@/components/ProfessionTags";
import { Fragment } from "react";
import { PostAd } from "@/components/SponsorSpot";
import { Link } from "@tanstack/react-router";
import { demoProviders } from "@/lib/demo-data";
import { demoMode } from "@/lib/demo-mode";
import { demoPortfolio } from "@/lib/demo-portfolio";
import { DemoBanner } from "./DemoBanner";
import { Badge } from "@/components/ui/badge";
import { PersonAvatar } from "@/components/Avatar";

const captions = [
  "Vinho e nude com detalhes delicados. Qual combinação você escolheria para a próxima semana?",
  "Box braids com detalhes dourados. Para o orçamento, me conte o comprimento e a cor que você imaginou.",
  "Design com henna para realçar o formato natural das sobrancelhas.",
  "Ondas soltas e reflexos em tom de mel para iluminar o rosto.",
  "Finalização de cachos com definição e volume. No atendimento também mostro como repetir em casa.",
  "Degradê com desenho na navalha. O risco acompanha a curva do corte.",
  "Delineado marcado para uma noite de formatura. Já escolheu a maquiagem da sua festa?",
  "Um momento de pausa em Icaraí com máscara facial e atendimento individual.",
  "Abri horários em Madureira para extensão clássica. Na primeira visita, conversamos sobre o efeito que você procura.",
  "Agora tenho horários tranquilos para o primeiro corte da criançada em Bangu. A família acompanha tudo de pertinho.",
  "Vai casar em Santa Cruz? Faço um teste de penteado com o véu e os acessórios antes do grande dia.",
  "Esta semana no Gradim tem decoração à mão livre. Traga uma referência para criarmos o desenho juntas!",
  "Quer mudar o tom dos cachos? Vamos conversar sobre o resultado que você quer e a rotina de cuidados.",
  "Oficina de automaquiagem em Itaóca. Traga sua nécessaire e aprenda uma maquiagem para o dia a dia.",
];
const order = demoMode ? [0, 8, 1, 9, 4, 10, 5, 11, 6, 12, 2, 13, 3, 7] : [0, 1, 4, 5, 6, 2, 3, 7];
const examples = order.map((i) => {
  const person = demoProviders[i]!;
  return {
    ...person,
    name: person.display_name,
    photo: demoPortfolio(person.id)[0],
    caption: captions[i],
  };
});
export function DemoWorks({ offset = 0 }: { offset?: number }) {
  return (
    <section aria-label="Trabalhos de demonstração" className="space-y-5">
      <div className="rounded-2xl bg-secondary p-4 text-sm">
        <strong>Demonstração da plataforma</strong>
        <p className="mt-1 text-muted-foreground">
          Perfis fictícios, cartões de serviços e fotos geradas por IA para apresentar a ideia. Não
          são serviços realizados por usuários reais.
        </p>
      </div>
      {examples.map((example, index) => (
        <Fragment key={example.id}>
          <article className="overflow-hidden rounded-2xl border bg-card shadow-sm">
            <div className="p-4">
              <Link to="/p/$id" params={{ id: example.id }} className="flex items-center gap-3">
                <PersonAvatar name={example.name} size={44} />
                <div className="min-w-0">
                  <h2 className="font-bold">{example.name}</h2>
                  <ProfessionTags profile={example} />
                </div>
              </Link>
              <Badge variant="secondary" className="mt-3">
                Perfil fictício · Demonstração
              </Badge>
            </div>
            {example.photo ? (
              <img
                src={example.photo.url}
                alt={example.photo.alt}
                width={1472}
                height={1104}
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
                className="aspect-[4/3] w-full object-cover"
              />
            ) : (
              <DemoBanner id={example.id} />
            )}
            <div className="space-y-3 p-4">
              <p className="text-sm leading-relaxed">{example.caption}</p>
              <Link
                to="/p/$id"
                params={{ id: example.id }}
                className="text-sm font-semibold text-primary underline underline-offset-4"
              >
                Ver perfil de demonstração
              </Link>
            </div>
          </article>
          <PostAd placement="feed" count={offset + index + 1} />
        </Fragment>
      ))}
    </section>
  );
}
