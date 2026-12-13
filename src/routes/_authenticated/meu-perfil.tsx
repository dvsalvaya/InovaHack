import { whatsappNumber } from "@/lib/whatsapp";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { MapPin, MessageCircle, Pencil } from "lucide-react";
import { profileQuery, reviewsQuery } from "@/lib/queries";
import { paymentLabel } from "@/lib/payments";
import { Stars } from "@/components/Stars";
import { AvatarEditor } from "@/components/AvatarEditor";
import { ProfessionTags } from "@/components/ProfessionTags";
import { Badge } from "@/components/ui/badge";
import { PAYMENT_METHODS } from "@/lib/payments";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { getProfessionTags, professionTagsSchema } from "@/lib/profession-tags";
import { ProfessionTagEditor } from "@/components/ProfessionTagEditor";

export const Route = createFileRoute("/_authenticated/meu-perfil")({
  head: () => ({
    meta: [
      { title: "Meu perfil | Confia" },
      { name: "description", content: "Edite seu perfil no Confia." },
      { property: "og:title", content: "Meu perfil | Confia" },
      { property: "og:description", content: "Edite seu perfil no Confia." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  loader: ({ context }) => Promise.all([context.queryClient.ensureQueryData(profileQuery(context.userId)), context.queryClient.ensureQueryData(reviewsQuery(context.userId))]),
  errorComponent: () => <p className="p-8 text-center">Não foi possível carregar seu perfil.</p>,
  notFoundComponent: () => <p className="p-8 text-center">Perfil não encontrado.</p>,
  component: MyProfile,
});

const schema = z.object({
  display_name: z.string().trim().min(1, "Informe seu nome").max(80),
  profession_tags: professionTagsSchema,
  neighborhood: z.string().trim().max(80),
  city: z.string().trim().max(80),
  bio: z.string().trim().max(1000),
  whatsapp: z.string().trim().max(20).refine(value => !value || Boolean(whatsappNumber(value)), "Informe o WhatsApp com DDD, por exemplo (21) 99999-0000."),
  payment_methods: z.array(z.enum(["dinheiro", "debito", "pix", "arariboia"])),
  is_provider: z.boolean(),
});

function MyProfile() {
  const { userId } = Route.useRouteContext();
  const { data: p } = useSuspenseQuery(profileQuery(userId));
  const { data: reviews } = useSuspenseQuery(reviewsQuery(userId));
  const qc = useQueryClient();
  const [editing, setEditing] = useState(!p?.display_name);
  const initialForm = {
    display_name: p?.display_name ?? "",
    profession_tags: getProfessionTags(p),
    neighborhood: p?.neighborhood ?? "",
    city: p?.city ?? "",
    bio: p?.bio ?? "",
    whatsapp: p?.whatsapp ?? "",
    payment_methods: (p?.payment_methods ?? []) as string[],
    is_provider: p?.is_provider ?? false,
  };
  const [form, setForm] = useState(initialForm);
  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => setForm((f) => ({ ...f, [k]: v }));

  const save = useMutation({
    mutationFn: async () => {
      const data = schema.parse({ ...form, whatsapp: form.is_provider ? form.whatsapp : "" });
      const { error } = await supabase.from("profiles").upsert({ id: userId, ...data });
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Perfil salvo!");
      setEditing(false);
      qc.invalidateQueries({ queryKey: ["profile", userId] });
      qc.invalidateQueries({ queryKey: ["providers"] });
      qc.invalidateQueries({ queryKey: ["community"] });
      qc.invalidateQueries({ queryKey: ["service-posts"] });
    },
    onError: (e) => toast.error(e instanceof z.ZodError ? (e.issues[0]?.message ?? "Dados inválidos") : "Não foi possível salvar."),
  });

  const field = (k: "display_name" | "neighborhood" | "city" | "whatsapp", label: string, ph = "") => (
    <div className="space-y-1.5">
      <Label htmlFor={k}>{label}</Label>
      <Input id={k} placeholder={ph} value={form[k]} maxLength={k === "whatsapp" ? 20 : 80} onChange={(e) => set(k, e.target.value)} />
    </div>
  );

  if (!editing) {
    const avg = reviews.length ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0;
    const wa = p?.whatsapp?.replace(/\D/g, "");
    const place = [p?.neighborhood, p?.city].filter(Boolean).join(", ");
    return (
      <main className="mx-auto max-w-3xl px-4 py-8 pb-16">
        <section className="rounded-3xl border bg-card p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <AvatarEditor userId={userId} profile={p} />
            <div className="min-w-0 flex-1">
              <h1 className="text-3xl font-extrabold">{p?.display_name || "Seu nome"}</h1>
              {p && <ProfessionTags profile={p} />}
              <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground"><MapPin className="size-4" /> {place || "Bairro não informado"}</p>
            </div>
            {p?.is_provider && (
              <div className="text-center">
                <p className="font-display text-4xl font-extrabold">{avg.toFixed(1)}</p>
                <Stars value={avg} />
                <p className="text-xs text-muted-foreground">{reviews.length} avaliações</p>
              </div>
            )}
          </div>
          {p?.bio && <p className="mt-6 leading-relaxed">{p.bio}</p>}
          <div className="mt-6">
            <h2 className="mb-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Aceita</h2>
            <div className="flex flex-wrap gap-2">
              {p?.payment_methods.length ? p.payment_methods.map((m) => <Badge key={m} className="px-3 py-1 text-sm">{paymentLabel(m)}</Badge>) : <span className="text-sm text-muted-foreground">Não informado</span>}
            </div>
          </div>
          {wa && <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground"><MessageCircle className="size-4" /> WhatsApp: {p?.whatsapp}</p>}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button size="lg" className="rounded-full" onClick={() => { setForm(initialForm); setEditing(true); }}><Pencil /> Editar perfil</Button>
            {p?.is_provider && <Link to="/p/$id" params={{ id: userId }} className="text-sm text-primary underline">Ver como os outros veem</Link>}
          </div>
          {!p?.is_provider && <p className="mt-4 rounded-2xl bg-secondary p-4 text-sm">Seu perfil não aparece na aba Serviços. Para aparecer, edite o perfil e ative “Ofereço serviços”.</p>}
        </section>
        {p?.is_provider && (
          <section className="mt-10">
            <h2 className="text-2xl font-extrabold">Avaliações recebidas</h2>
            <ul className="mt-6 space-y-3">
              {reviews.length === 0 && <li className="text-muted-foreground">Ainda sem avaliações.</li>}
              {reviews.map((r) => (
                <li key={r.id} className="rounded-2xl border bg-card p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold">{r.author?.display_name || "Vizinha"}</span>
                    <Stars value={r.rating} size={14} />
                  </div>
                  {r.comment && <p className="mt-2 text-sm leading-relaxed">{r.comment}</p>}
                  <p className="mt-2 text-xs text-muted-foreground">{new Date(r.created_at).toLocaleDateString("pt-BR")}</p>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-8 pb-16">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="text-3xl font-extrabold">Editar perfil</h1>
        {p?.display_name && <Button variant="ghost" disabled={save.isPending} onClick={() => { setForm(initialForm); setEditing(false); }}>Cancelar</Button>}
      </div>
      <form className="mt-6 space-y-5 rounded-3xl border bg-card p-6" onSubmit={(e) => { e.preventDefault(); save.mutate(); }}>
        <AvatarEditor userId={userId} profile={p} size={72} />
        <div className="flex items-center justify-between gap-4 rounded-2xl bg-secondary p-4">
          <div>
            <p className="font-semibold text-secondary-foreground">Ofereço serviços</p>
            <p className="text-sm text-muted-foreground">Seu perfil aparece em Serviços. Ao desativar e salvar, o WhatsApp será removido.</p>
          </div>
          <Switch aria-label="Ofereço serviços" checked={form.is_provider} onCheckedChange={(v) => set("is_provider", v)} />
        </div>
        {field("display_name", "Nome")}
        <ProfessionTagEditor value={form.profession_tags} onChange={(tags) => set("profession_tags", tags)} />
        <div className="grid gap-5 sm:grid-cols-2">
          {field("neighborhood", "Bairro / comunidade", "Ex.: Rocinha")}
          {field("city", "Cidade", "Ex.: Rio de Janeiro")}
        </div>
        {form.is_provider && field("whatsapp", "WhatsApp (com DDD)", "21999990000")}
        <div className="space-y-1.5">
          <Label htmlFor="bio">Sobre você e seus serviços</Label>
          <Textarea id="bio" rows={4} maxLength={1000} value={form.bio} onChange={(e) => set("bio", e.target.value)} />
        </div>
        <fieldset>
          <legend className="mb-2 text-sm font-medium">Formas de pagamento</legend>
          <div className="flex flex-wrap gap-2">
            {PAYMENT_METHODS.map((m) => {
              const on = form.payment_methods.includes(m.id);
              return (
                <button key={m.id} type="button" aria-pressed={on}
                  onClick={() => set("payment_methods", on ? form.payment_methods.filter((x) => x !== m.id) : [...form.payment_methods, m.id])}
                  className={cn("rounded-full border px-4 py-2 text-sm font-medium", on ? "border-primary bg-primary text-primary-foreground" : "bg-background hover:bg-accent")}
                >{m.label}</button>
              );
            })}
          </div>
        </fieldset>
        <Button type="submit" size="lg" className="w-full rounded-full" disabled={save.isPending}>Salvar perfil</Button>
      </form>
    </main>
  );
}
