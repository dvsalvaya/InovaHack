import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  Clock,
  GraduationCap,
  MessagesSquare,
  Monitor,
  Smartphone,
  Store,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SponsorSpot } from "@/components/SponsorSpot";

export const Route = createFileRoute("/educacao")({
  head: () => ({
    meta: [
      { title: "Educação financeira — Confia" },
      {
        name: "description",
        content:
          "Cursos gratuitos do Sebrae e do Banco Central para organizar o dinheiro do trabalho e da casa. Conheça também a formação Afreektech × MOVER.",
      },
      { property: "og:title", content: "Educação financeira — Confia" },
      {
        property: "og:description",
        content: "Cursos gratuitos para organizar as finanças pessoais e do seu negócio.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Education,
});

type Course = {
  title: string;
  provider: string;
  icon: LucideIcon;
  iconStyle: string;
  duration: string;
  format: string;
  description: string;
  example: string;
  action: string;
  url: string;
};

const business: Course = {
  title: "Fluxo de caixa para o seu negócio",
  provider: "Sebrae",
  icon: Store,
  iconStyle: "bg-[#ffedcf] text-[#87420b]",
  duration: "2 horas",
  format: "WhatsApp",
  description:
    "Registre o que entra e sai do caixa e monte uma planilha para acompanhar seus pagamentos.",
  example:
    "Jéssica recebeu R$ 80 por um atendimento e gastou R$ 25 em materiais. Ao registrar os dois valores, ela vê que sobraram R$ 55 antes das outras despesas.",
  action: "Ver no Sebrae",
  url: "https://loja.sebrae.com.br/fluxo-de-caixa-como-ferramenta-de-gest-o-financeira-para-sua-empresa-372000005124",
};

const personal: Course = {
  title: "Gestão de finanças pessoais",
  provider: "Banco Central · EV.G",
  icon: Wallet,
  iconStyle: "bg-[#e2f2ea] text-[#19644b]",
  duration: "20 horas",
  format: "Online",
  description:
    "Organize o orçamento da casa, entenda o uso do crédito e planeje uma reserva. O curso oferece certificado pela Enap.",
  example:
    "Bia quer separar o dinheiro da casa do dinheiro do trabalho. Ela lista as despesas pessoais do mês e compara o total com o que retirou do negócio.",
  action: "Ver na EV.G",
  url: "https://www.escolavirtual.gov.br/cursos/gestao-de-financas-pessoais",
};

function ExternalCourse({ url, action }: Pick<Course, "url" | "action">) {
  return (
    <Button asChild className="w-full md:w-auto md:min-w-44">
      <a href={url} target="_blank" rel="noopener noreferrer">
        {action}
        <ArrowUpRight aria-hidden="true" />
        <span className="sr-only"> (abre em nova aba)</span>
      </a>
    </Button>
  );
}

function CourseCard({ course }: { course: Course }) {
  const Icon = course.icon;
  const Format = course.format === "WhatsApp" ? Smartphone : Monitor;
  return (
    <article className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-3 rounded-2xl border bg-card p-4 shadow-sm sm:gap-x-5 sm:p-6 md:grid-cols-[auto_minmax(0,1fr)_auto]">
      <div className={"grid size-12 place-items-center rounded-2xl sm:size-14 " + course.iconStyle}>
        <Icon aria-hidden="true" size={26} />
      </div>
      <div className="self-center">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <p className="text-sm font-semibold text-primary">{course.provider}</p>
          <Badge className="bg-success text-success-foreground hover:bg-success">Gratuito</Badge>
        </div>
        <h3 className="mt-1 text-xl font-extrabold leading-tight sm:text-2xl">{course.title}</h3>
      </div>
      <div className="col-span-2 sm:col-span-1 sm:col-start-2">
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
          <span className="flex items-center gap-1.5">
            <Clock size={16} aria-hidden="true" />
            {course.duration}
          </span>
          <span className="flex items-center gap-1.5">
            <Format size={16} aria-hidden="true" />
            {course.format}
          </span>
        </div>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
          {course.description}
        </p>
        <details className="group mt-1">
          <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-2 rounded text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2">
            <BookOpen size={16} aria-hidden="true" />
            Exemplo prático<span className="sr-only"> de {course.title}</span>
            <ChevronDown size={16} className="group-open:rotate-180" aria-hidden="true" />
          </summary>
          <p className="mb-3 rounded-xl bg-secondary p-4 text-sm leading-relaxed">
            <strong className="mb-1 block text-secondary-foreground">Situação fictícia</strong>
            {course.example}
          </p>
        </details>
      </div>
      <div className="col-span-2 self-center sm:col-span-1 sm:col-start-2 md:col-start-3 md:row-span-2 md:row-start-1">
        <ExternalCourse {...course} />
      </div>
    </article>
  );
}

function Education() {
  return (
    <main className="mx-auto max-w-5xl px-4 pb-12">
      <section className="section-heading">
        <p className="flex items-center gap-2 text-primary">
          <GraduationCap aria-hidden="true" size={20} /> Aprender para crescer
        </p>
        <h1 className="mt-2 font-extrabold">Educação financeira</h1>
        <p>Escolha um curso gratuito para cuidar das contas da casa ou do seu negócio.</p>
      </section>
      <section aria-labelledby="financial-courses">
        <h2 id="financial-courses" className="text-2xl font-bold">
          Cursos de finanças
        </h2>
        <p className="mb-5 mt-1 text-sm leading-relaxed text-muted-foreground">
          Os cursos abrem em outra aba. Para se inscrever, conecte-se à internet e siga as
          instruções da instituição.
        </p>
        <CourseCard course={business} />
        <SponsorSpot placement="education" />
        <CourseCard course={personal} />
      </section>
      <section aria-labelledby="mbm-learning" className="mt-9">
        <h2 id="mbm-learning" className="text-2xl font-bold">
          Formação complementar
        </h2>
        <article className="mt-4 flex flex-col gap-5 rounded-2xl border bg-card p-5 shadow-sm sm:p-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm font-semibold text-primary">Movimento Black Money</p>
              <Badge variant="secondary">Gratuito</Badge>
            </div>
            <h3 className="mt-2 text-xl font-bold sm:text-2xl">Afreektech × MOVER</h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Cursos online de inteligência artificial, comércio eletrônico, marketing e vendas para
              profissionais e empreendedores negros. Confira as condições de participação no site do
              programa.
            </p>
          </div>
          <ExternalCourse url="https://mover.afreektech.com.br/" action="Ver formação" />
        </article>
      </section>
      <Link
        to="/comunidade"
        className="mt-6 flex min-h-14 items-center gap-3 rounded-2xl bg-secondary p-4 font-semibold text-secondary-foreground hover:underline"
      >
        <MessagesSquare className="shrink-0" aria-hidden="true" />
        Trocar ideias na comunidade
        <ArrowRight className="ml-auto shrink-0" aria-hidden="true" />
      </Link>
    </main>
  );
}
