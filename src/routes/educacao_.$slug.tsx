import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Bookmark,
  Check,
  ChevronDown,
  Clock,
  GraduationCap,
  MessagesSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CourseIntro } from "@/components/CourseIntro";
import { useSavedCourses } from "@/hooks/use-saved-courses";
import { findCourse } from "@/lib/courses";

export const Route = createFileRoute("/educacao_/$slug")({
  loader: ({ params }) => {
    const course = findCourse(params.slug);
    if (!course) throw notFound();
    return course;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: (loaderData?.title ?? "Educação") + " | Confia" },
      {
        name: "description",
        content: loaderData?.description ?? "Conheça os cursos gratuitos do Confia.",
      },
    ],
  }),
  notFoundComponent: () => (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-4 text-3xl font-bold">Curso não encontrado</h1>
      <Link to="/educacao" className="font-semibold text-primary underline">
        Voltar para Educação
      </Link>
    </main>
  ),
  component: CoursePage,
});

function CoursePage() {
  const course = Route.useLoaderData();
  const { saved, toggle, ready } = useSavedCourses();
  const selected = saved.includes(course.slug);
  const extra = course.category === "complementary";
  return (
    <main key={course.slug} className="mx-auto max-w-5xl px-4 pb-12 pt-4">
      <nav
        aria-label="Ações do curso"
        className="flex items-center justify-between gap-2 text-sm font-semibold text-primary"
      >
        <Link to="/educacao" className="inline-flex min-h-11 items-center gap-1 hover:underline">
          <ArrowLeft size={18} />
          Voltar para Educação
        </Link>
        <button
          type="button"
          aria-pressed={selected}
          disabled={!ready}
          onClick={() => toggle(course.slug)}
          className="inline-flex min-h-11 items-center gap-1 rounded-full px-2 hover:bg-secondary"
        >
          <Bookmark size={18} fill={selected ? "currentColor" : "none"} aria-hidden="true" />
          {selected ? "Salvo" : "Salvar"}
        </button>
      </nav>
      <div className="mb-6 mt-4">
        <p className="text-sm font-semibold text-primary">
          {course.provider} · {extra ? "Formação complementar" : "Educação financeira"}
        </p>
        <h1 className="my-2 text-3xl font-extrabold leading-tight sm:text-4xl">{course.title}</h1>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium">
          <span className="rounded-full bg-success px-3 py-1 text-success-foreground">
            Gratuito
          </span>
          {course.duration && (
            <span className="inline-flex items-center gap-1.5">
              <Clock size={16} aria-hidden="true" />
              {course.duration}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5">
            <BookOpen size={16} aria-hidden="true" />
            {course.format}
          </span>
        </div>
      </div>
      {course.audience && (
        <div className="mb-5 rounded-2xl bg-secondary p-4 text-sm text-secondary-foreground">
          <strong>Quem pode participar? </strong>
          {course.audience}
          {course.availability && <p className="mt-1 font-semibold">{course.availability}</p>}
        </div>
      )}
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_330px]">
        <div className="min-w-0 space-y-6">
          <CourseIntro course={course} />
          <section aria-labelledby="resumo">
            <h2 id="resumo" className="text-2xl font-bold">
              O que você vai aprender
            </h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">{course.description}</p>
            <ul className="mt-4 space-y-3">
              {course.topics.map((topic) => (
                <li key={topic} className="flex gap-3 text-sm leading-relaxed">
                  <Check
                    className="mt-0.5 size-5 shrink-0 text-success-foreground"
                    aria-hidden="true"
                  />
                  {topic}
                </li>
              ))}
            </ul>
          </section>
        </div>
        <aside aria-label="Inscrição e dúvidas" className="space-y-4 lg:sticky lg:top-24">
          <div className="rounded-2xl border bg-card p-5 shadow-sm">
            <GraduationCap className="mb-3 text-primary" size={30} aria-hidden="true" />
            <h2 className="text-xl font-extrabold">Como se inscrever</h2>
            <p className="my-4 text-sm leading-relaxed text-muted-foreground">
              {course.enrollment}
            </p>
            <Button asChild className="w-full">
              <a target="_blank" rel="noopener noreferrer" href={course.url}>
                {course.area === "Empreendedorismo"
                  ? "Consultar seleção"
                  : extra
                    ? "Ver combos no MOVER"
                    : "Começar curso gratuito"}{" "}
                <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
            <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">
              Abre o site da instituição em outra aba. É preciso estar online.
            </p>
          </div>
          <details className="group rounded-2xl border bg-card px-4">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 rounded py-3 text-sm font-semibold focus-visible:outline-2">
              {course.faq[0]}
              <ChevronDown className="size-5 shrink-0 group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="pb-4 text-sm leading-relaxed text-muted-foreground">{course.faq[1]}</p>
          </details>
          <Link
            to="/comunidade"
            className="flex min-h-12 items-center justify-center gap-2 rounded-xl text-sm font-semibold text-primary hover:bg-secondary"
          >
            <MessagesSquare size={18} aria-hidden="true" />
            Conversar na comunidade
          </Link>
        </aside>
      </div>
    </main>
  );
}
