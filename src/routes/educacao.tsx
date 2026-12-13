import { Fragment, useState } from "react";
import { createFileRoute, Link, useHydrated } from "@tanstack/react-router";
import {
  ArrowRight,
  Bookmark,
  Clock,
  GraduationCap,
  MessagesSquare,
  Monitor,
  Search,
  Smartphone,
  Store,
  Wallet,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { moverAudience, opportunity } from "@/lib/afreektech";
import { courses, moverOverview, matchesCourse, type Course } from "@/lib/courses";
import { useSavedCourses } from "@/hooks/use-saved-courses";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PostAd } from "@/components/SponsorSpot";

export const Route = createFileRoute("/educacao")({
  head: () => ({
    meta: [
      { title: "Educação — Confia" },
      {
        name: "description",
        content:
          "Cursos gratuitos de finanças, marketing, vendas e tecnologia para quem trabalha por conta própria.",
      },
      { property: "og:title", content: "Educação — Confia" },
      {
        property: "og:description",
        content:
          "Cursos gratuitos de finanças, marketing, vendas e tecnologia para quem trabalha por conta própria.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Education,
});

function CourseLink({ course }: { course: Course }) {
  return (
    <Button asChild className="w-full md:w-auto md:min-w-44">
      <Link to="/educacao/$slug" params={{ slug: course.slug }}>
        {course.category === "complementary" ? "Conhecer trilha" : "Conhecer curso"}
        <span className="sr-only">
          {" "}
          {course.title} · {course.provider}
        </span>
        <ArrowRight aria-hidden="true" />
      </Link>
    </Button>
  );
}

const categoryStyles = {
  business: { Icon: Store, iconStyle: "bg-[#ffedcf] text-[#87420b]" },
  personal: { Icon: Wallet, iconStyle: "bg-[#e2f2ea] text-[#19644b]" },
  complementary: { Icon: GraduationCap, iconStyle: "bg-secondary text-primary" },
};

function CourseCard({ course, saved }: { course: Course; saved: boolean }) {
  const { Icon, iconStyle } = categoryStyles[course.category];
  const Format = course.format === "WhatsApp" ? Smartphone : Monitor;
  return (
    <article className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-3 rounded-2xl border bg-card p-4 shadow-sm sm:gap-x-5 sm:p-6 md:grid-cols-[auto_minmax(0,1fr)_auto]">
      <div className={"grid size-12 place-items-center rounded-2xl sm:size-14 " + iconStyle}>
        <Icon aria-hidden="true" size={26} />
      </div>
      <div className="self-center">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <p className="text-sm font-semibold text-primary">{course.provider}</p>
          <Badge className="bg-success text-success-foreground hover:bg-success">Gratuito</Badge>
        </div>
        <h3 className="mt-1 text-xl font-extrabold leading-tight sm:text-2xl">
          {course.title}
          {saved && <Saved />}
        </h3>
      </div>
      <div className="col-span-2 sm:col-span-1 sm:col-start-2">
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
          {course.duration && (
            <span className="flex items-center gap-1.5">
              <Clock size={16} aria-hidden="true" />
              {course.duration}
            </span>
          )}
          <span className="flex items-center gap-1.5">
            <Format size={16} aria-hidden="true" />
            {course.format}
          </span>
        </div>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
          {course.description}
        </p>
        {course.availability && <p className="mt-2 text-sm font-semibold">{course.availability}</p>}
      </div>
      <div className="col-span-2 self-center sm:col-span-1 sm:col-start-2 md:col-start-3 md:row-span-2 md:row-start-1">
        <CourseLink course={course} />
      </div>
    </article>
  );
}

function Saved() {
  return (
    <span className="ml-2 inline-flex items-center gap-1 align-middle text-xs font-semibold text-primary">
      <Bookmark size={14} fill="currentColor" aria-hidden="true" />
      Salvo
    </span>
  );
}

const topics = ["Todos", "Finanças", "Marketing", "Tecnologia", "Vendas", "Empreendedorismo"];
const goals = [
  { title: "Organize suas finanças", areas: ["Finanças"] },
  { title: "Faça seu trabalho aparecer", areas: ["Marketing", "Vendas"] },
  { title: "Desenvolva novas habilidades", areas: ["Tecnologia"] },
];

function CourseGroup({
  title,
  items,
  saved,
  offset,
  expanded,
  onToggle,
  filtered,
}: {
  title: string;
  items: Course[];
  saved: string[];
  offset: number;
  expanded: boolean;
  onToggle: () => void;
  filtered: boolean;
}) {
  const hydrated = useHydrated();

  const tracks = items[0]?.category === "complementary";
  return (
    <section className="mt-9">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-2xl font-bold">{title}</h2>
        {!filtered && (expanded || items.length > 2) && (
          <Button
            variant="outline"
            className="rounded-full"
            aria-expanded={expanded}
            disabled={!hydrated}
            onClick={onToggle}
          >
            {expanded ? "Ver menos" : "Ver todos (" + items.length + ")"}
            <span className="sr-only"> {title}</span>
          </Button>
        )}
      </div>
      {tracks && (
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Trilhas do Movimento Black Money. {moverAudience}{" "}
          <Link
            className="font-semibold text-primary underline"
            to="/educacao/$slug"
            params={{ slug: moverOverview.slug }}
          >
            Como funcionam os combos?
          </Link>
        </p>
      )}
      <div className="mt-4 grid gap-4">
        {(expanded || filtered ? items : items.slice(0, 2)).map((course, index) => (
          <Fragment key={course.slug}>
            <CourseCard course={course} saved={saved.includes(course.slug)} />
            <PostAd placement="education" count={offset + index + 1} />
          </Fragment>
        ))}
      </div>
    </section>
  );
}

function Education() {
  const hydrated = useHydrated();
  const { saved } = useSavedCourses();
  const bookmarks = [...courses, moverOverview].filter((course) => saved.includes(course.slug));
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("Todos");
  const results = courses.filter((course) => matchesCourse(course, query, topic));
  const featured = results.includes(opportunity);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const filtered = !!query.trim() || topic !== "Todos";
  const groups = goals
    .map((goal) => ({
      ...goal,
      items: results.filter((course) => goal.areas.includes(course.area ?? "Finanças")),
    }))
    .filter((group) => group.items.length);

  return (
    <main className="mx-auto max-w-5xl px-4 pb-12">
      <section className="section-heading">
        <p className="flex items-center gap-2 text-primary">
          <GraduationCap aria-hidden="true" size={20} /> Aprender para crescer
        </p>
        <h1 className="mt-2 font-extrabold">Educação</h1>
        <p>
          Encontre cursos gratuitos para divulgar seu trabalho, vender mais e cuidar das contas.
        </p>
      </section>
      {bookmarks.length > 0 && (
        <section aria-labelledby="saved-courses" className="mb-6">
          <h2 id="saved-courses" className="flex items-center gap-2 text-lg font-bold">
            <Bookmark aria-hidden="true" className="size-5 text-primary" />
            Salvos neste navegador
          </h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {bookmarks.map((course) => (
              <Link
                key={course.slug}
                to="/educacao/$slug"
                params={{ slug: course.slug }}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-secondary px-3 py-2 text-sm font-semibold text-secondary-foreground hover:underline"
              >
                {course.title}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      )}

      <div role="search" className="mb-6 space-y-3">
        <div className="relative">
          <Search
            className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            disabled={!hydrated}
            className="h-12 rounded-2xl bg-card pl-12"
            aria-label="Buscar cursos"
            placeholder="Busque por curso, tema ou instituição"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {topics.map((item) => (
            <Button
              key={item}
              variant={topic === item ? "default" : "outline"}
              aria-pressed={item === topic}
              disabled={!hydrated}
              className="rounded-full px-3"
              onClick={() => setTopic(item)}
            >
              {item}
            </Button>
          ))}
        </div>
      </div>
      {!results.length && (
        <div role="status" className="rounded-2xl border p-6 text-center">
          <p>Nenhum curso encontrado com esses filtros.</p>
          <Button
            variant="link"
            onClick={() => {
              setQuery("");
              setTopic("Todos");
            }}
          >
            Limpar busca e filtros
          </Button>
        </div>
      )}
      {featured && (
        <>
          <article className="mb-4 flex overflow-hidden rounded-2xl bg-secondary text-secondary-foreground">
            <div className="flex-1 p-5 sm:p-7">
              <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-primary">
                <Badge>Seleção gratuita</Badge>
                {opportunity.provider}
              </div>
              <h2 className="mt-3 text-2xl font-extrabold">
                {opportunity.title}
                {saved.includes(opportunity.slug) && <Saved />}
              </h2>
              <p className="my-3 text-sm leading-relaxed">{opportunity.audience}</p>
              <Button asChild>
                <Link to="/educacao/$slug" params={{ slug: opportunity.slug }}>
                  Conhecer oportunidade <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <img
              className="hidden w-1/3 min-h-0 object-cover md:block"
              src={opportunity.cover}
              alt=""
            />
          </article>
        </>
      )}
      {groups.map(({ title, items }, index) => (
        <CourseGroup
          key={title}
          title={title}
          items={items}
          saved={saved}
          offset={groups
            .slice(0, index)
            .reduce(
              (count, g) =>
                count + (filtered || open[g.title] ? g.items.length : Math.min(2, g.items.length)),
              Number(featured),
            )}
          expanded={!!open[title]}
          onToggle={() => setOpen((prev) => ({ ...prev, [title]: !prev[title] }))}
          filtered={filtered}
        />
      ))}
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
