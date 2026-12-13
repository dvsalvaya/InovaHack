import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, BookOpen, Clock, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SponsorSpot } from "@/components/SponsorSpot";

export const Route = createFileRoute("/educacao")({
  head: () => ({
    meta: [
      { title: "Educação financeira — Confia" },
      { name: "description", content: "Cursos gratuitos do Sebrae e governo para cuidar das finanças e oportunidades do Movimento Black Money para desenvolver seu negócio." },
      { property: "og:title", content: "Educação financeira — Confia" },
      { property: "og:description", content: "Conhecimento para cuidar do seu dinheiro e fortalecer seu trabalho no bairro." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Education,
});

function Education() {
  return (
    <main className="mx-auto max-w-5xl px-4 pb-16">
      <section className="py-10 sm:py-14">
        <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-primary"><GraduationCap aria-hidden="true" className="size-5" /> Aprender para crescer</p>
        <h1 className="mt-3 max-w-2xl text-4xl font-extrabold leading-tight sm:text-5xl">Seu talento merece um futuro bem cuidado.</h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">Cursos gratuitos de educação financeira para quem presta serviços. Aprenda a organizar o dinheiro que entra, planejar os gastos e fortalecer seu negócio.</p>
      </section>

      <section aria-labelledby="financial-courses">
        <h2 id="financial-courses" className="text-2xl font-bold">Cuide das suas finanças</h2>
        <p className="mt-2 text-sm text-muted-foreground">Escolha por onde começar. A inscrição acontece no site de cada instituição.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <article className="flex flex-col rounded-2xl border bg-card p-6 shadow-sm">
            <div className="flex items-center justify-between gap-3"><p className="font-bold text-primary">Sebrae</p><Badge variant="secondary">Gratuito</Badge></div>
            <BookOpen aria-hidden="true" className="mt-6 size-7 text-primary" />
            <h3 className="mt-3 text-xl font-bold">Fluxo de caixa como ferramenta de gestão financeira para sua empresa</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Aprenda a registrar entradas e saídas e montar o fluxo de caixa do seu negócio para tomar decisões com mais segurança.</p>
            <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground"><Clock aria-hidden="true" className="size-4 shrink-0" /> 2 horas · Pelo WhatsApp</p>
            <div className="mt-auto pt-6"><Button asChild className="w-full rounded-full"><a href="https://loja.sebrae.com.br/fluxo-de-caixa-como-ferramenta-de-gest-o-financeira-para-sua-empresa-372000005124" target="_blank" rel="noopener noreferrer" aria-label="Ver curso no Sebrae (abre em nova aba)">Ver curso no Sebrae <ArrowUpRight aria-hidden="true" className="size-4" /></a></Button></div>
          </article>
          <SponsorSpot placement="education" />
          <article className="flex flex-col rounded-2xl border bg-card p-6 shadow-sm">
            <div className="flex items-center justify-between gap-3"><p className="font-bold text-primary">Governo · Banco Central</p><Badge variant="secondary">Gratuito</Badge></div>
            <BookOpen aria-hidden="true" className="mt-6 size-7 text-primary" />
            <h3 className="mt-3 text-xl font-bold">Gestão de Finanças Pessoais</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Organize o orçamento pessoal e familiar, entenda o uso do crédito e conheça formas de poupar e consumir com consciência.</p>
            <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground"><Clock aria-hidden="true" className="size-4 shrink-0" /> 20 horas · Online</p>
            <p className="mt-2 text-sm text-muted-foreground">Cadastro na Escola Virtual de Governo (EV.G).</p>
            <div className="mt-auto pt-6"><Button asChild className="w-full rounded-full"><a href="https://www.gov.br/pt-br/servicos/aprender-a-administrar-suas-financas-pessoais" target="_blank" rel="noopener noreferrer" aria-label="Ver curso no gov.br (abre em nova aba)">Ver curso no gov.br <ArrowUpRight aria-hidden="true" className="size-4" /></a></Button></div>
          </article>
        </div>
      </section>

      <section aria-labelledby="mbm-learning" className="mt-10">
        <h2 id="mbm-learning" className="text-2xl font-bold">Mais conhecimento para o seu negócio</h2>
        <article className="mt-5 rounded-2xl border bg-card p-6 shadow-sm">
          <div className="flex flex-wrap items-center gap-3"><p className="font-bold text-primary">Movimento Black Money</p><Badge variant="secondary">Formação gratuita</Badge></div>
          <h3 className="mt-4 text-xl font-bold">Afreektech × MOVER</h3>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">Formação para profissionais e empreendedores negros, com cursos de tecnologia, marketing, vendas e negócios. Uma oportunidade complementar para desenvolver seu trabalho.</p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">Esta formação não é um curso específico de educação financeira. Consulte as trilhas e condições de participação no site do programa.</p>
          <Button asChild variant="secondary" className="mt-5 rounded-full"><a href="https://mover.afreektech.com.br/" target="_blank" rel="noopener noreferrer" aria-label="Conhecer cursos do MBM (abre em nova aba)">Conhecer cursos do MBM <ArrowUpRight aria-hidden="true" className="size-4" /></a></Button>
        </article>
      </section>
      <section aria-label="Exemplos de aprendizagem" className="mt-10 rounded-2xl bg-secondary p-6"><Badge variant="outline">Demonstração · Situações fictícias</Badge><h2 className="mt-3 text-2xl font-bold">Aprender e colocar em prática</h2><div className="mt-4 grid gap-4 sm:grid-cols-2"><article className="rounded-xl bg-card p-4"><h3 className="font-bold">Jéssica quer organizar seus preços</h3><p className="mt-2 text-sm text-muted-foreground">Neste exemplo fictício, ela começa pelo curso de fluxo de caixa do Sebrae para entender entradas e despesas do trabalho.</p></article><article className="rounded-xl bg-card p-4"><h3 className="font-bold">Bia quer separar as contas</h3><p className="mt-2 text-sm text-muted-foreground">Neste exemplo fictício, ela consulta Gestão de Finanças Pessoais e leva sua dúvida para a comunidade.</p></article></div><Link to="/comunidade" className="mt-4 inline-block text-sm font-semibold text-primary underline">Trocar ideias na comunidade</Link><p className="mt-3 text-xs text-muted-foreground">São exemplos de uso, não depoimentos ou comprovação de participação nos cursos.</p></section>
      <p className="mt-8 text-sm leading-relaxed text-muted-foreground">Os links abrem em uma nova aba. Os cursos são oferecidos pelas instituições, não pelo Confia. Disponibilidade, cadastro e condições podem mudar; confira as informações antes de se inscrever.</p>
    </main>
  );
}