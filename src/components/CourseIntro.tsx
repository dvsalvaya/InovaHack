import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { useState } from "react";
import type { Course } from "@/lib/courses";

export function CourseIntro({ course }: { course: Course }) {
  const [index, setIndex] = useState(0);
  const steps = course.intro;
  const step = steps[index]!;
  const last = index === steps.length - 1;
  return (
    <section
      aria-label="Introdução do Confia"
      className="overflow-hidden rounded-3xl border bg-card shadow-sm"
    >
      <div className="relative isolate flex min-h-40 flex-col justify-between overflow-hidden bg-[#461229] p-5 text-white sm:min-h-52 sm:p-7">
        <img src={course.cover} alt="" className="absolute inset-0 -z-20 size-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#230918]/95 via-[#32182a]/50 to-black/50" />
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold">
          <span>Introdução do Confia</span>
          <span className="rounded-full bg-black/55 px-3 py-1 text-xs">
            {index + 1} de {steps.length}
          </span>
        </div>
        <h2 className="mt-6 max-w-md text-2xl font-extrabold leading-tight sm:text-3xl">
          {step.title}
        </h2>
      </div>
      <div className="p-5 sm:p-7">
        <div aria-live="polite" aria-atomic="true">
          <span className="sr-only">
            {index + 1} de {steps.length}. {step.title}
          </span>
          <p className="leading-relaxed sm:min-h-20">{step.body}</p>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          Exemplo fictício criado pelo Confia para apresentar o tema.
        </p>
        <div className="mt-4 flex items-center justify-between gap-2">
          <button
            type="button"
            aria-label="Etapa anterior"
            disabled={index === 0}
            onClick={() => setIndex(index - 1)}
            className="grid size-11 place-items-center rounded-full border text-primary hover:bg-secondary disabled:opacity-40"
          >
            <ChevronLeft aria-hidden="true" size={20} />
          </button>
          <div className="flex gap-1" aria-hidden="true">
            {steps.map((part, i) => (
              <span
                key={part.title}
                className={
                  "h-1.5 w-3 rounded-full sm:w-6 " + (i <= index ? "bg-primary" : "bg-border")
                }
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setIndex(last ? 0 : index + 1)}
            className="inline-flex min-h-11 items-center gap-1 rounded-full bg-secondary px-3 text-sm font-semibold text-secondary-foreground hover:bg-primary hover:text-white"
          >
            {last ? (
              <>
                Rever <RotateCcw size={16} aria-hidden="true" />
              </>
            ) : (
              <>
                Avançar <ChevronRight size={17} aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
