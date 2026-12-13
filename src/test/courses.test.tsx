import { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it, vi } from "vitest";
import { CourseIntro } from "@/components/CourseIntro";
import { courses, findCourse, matchesCourse, moverOverview } from "@/lib/courses";
import { routeTree } from "@/routeTree.gen";
import { createRouter } from "@tanstack/react-router";
import { QueryClient } from "@tanstack/react-query";

describe("Prévia dos cursos", () => {
  it.each(courses)("abre e percorre a introdução de $slug", (course) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const page = router.matchRoutes("/educacao/" + course.slug).at(-1);
    expect(page?.routeId).toBe("/educacao_/$slug");
    expect(findCourse(course.slug)).toBe(course);
    const container = document.createElement("div");
    const root = createRoot(container);
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    try {
      act(() => root.render(<CourseIntro course={course} />));
      const [back, next] = container.querySelectorAll("button");
      expect(back).toBeDisabled();
      for (const [index, step] of course.intro.entries()) {
        if (index) act(() => next!.click());
        expect(container.querySelector("h2")).toHaveTextContent(step.title);
        expect(container).toHaveTextContent(step.body);
      }
      expect(next).toHaveTextContent("Rever");
      act(() => next!.click());
      expect(back).toBeDisabled();
      act(() => next!.click());
      act(() => back!.click());
      expect(back).toBeDisabled();
    } finally {
      act(() => root.unmount());
      vi.unstubAllGlobals();
    }
  });
  it("não sugere outro curso para um endereço desconhecido", () => {
    expect(findCourse("inexistente")).toBeUndefined();
  });
});

describe("Catálogo de educação", () => {
  it("preserva a formação salva sem duplicar as trilhas", () => {
    expect(findCourse("afreektech")).toBe(moverOverview);
    expect(new Set(courses.map((c) => c.slug)).size).toBe(courses.length);
    expect(courses.filter((c) => matchesCourse(c, "MOVER", "Todos"))).toHaveLength(8);
  });
  it("combina busca sem acentos e tema sem misturar cursos financeiros", () => {
    expect(
      courses.filter((c) => matchesCourse(c, "sao goncalo", "Empreendedorismo")).map((c) => c.slug),
    ).toEqual(["afreektech-sao-goncalo"]);
    expect(courses.filter((c) => matchesCourse(c, "MBM", "Finanças"))).toHaveLength(0);
    expect(
      courses.filter((c) => matchesCourse(c, "dados ciencia", "Tecnologia")).map((c) => c.slug),
    ).toEqual(["ciencia-de-dados"]);
  });
});
