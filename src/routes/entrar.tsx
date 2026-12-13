import { DemoScore } from "@/components/DemoScore";
import { demoMode } from "@/lib/demo-mode";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/entrar")({
  validateSearch: z.object({ voltar: z.string().optional() }),
  head: () => ({
    meta: [
      { title: demoMode ? "Meu score | Confia" : "Entrar | Confia" },
      { name: "description", content: "Entre ou crie sua conta no Confia." },
      { property: "og:title", content: "Entrar | Confia" },
      { property: "og:description", content: "Entre ou crie sua conta no Confia." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

const schema = z.object({
  email: z.string().trim().email("E-mail inválido").max(255),
  password: z.string().min(6, "A senha precisa de pelo menos 6 caracteres").max(72),
});

function AuthPage() {
  const [mode, setMode] = useState<"in" | "up" | "forgot">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const { voltar } = Route.useSearch();
  const destination = voltar && /^\/(?:feed|comunidade(?:\/[a-f0-9-]+)?|p\/[a-f0-9-]+|meu-score|meu-perfil)?(?:\?[^#]*)?$/i.test(voltar) ? voltar : "/meu-perfil";

  if (demoMode) return <DemoScore />;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/reset-password` });
        if (error) throw error;
        toast.success("Enviamos um link para seu e-mail.");
        return;
      }
      const parsed = schema.safeParse({ email, password });
      if (!parsed.success) { toast.error(parsed.error.issues[0]?.message ?? "Dados inválidos"); return; }
      if (mode === "up") {
        const { data, error } = await supabase.auth.signUp({
          ...parsed.data,
          options: { emailRedirectTo: window.location.origin + destination, data: { full_name: name.trim().slice(0, 80) } },
        });
        if (error) throw error;
        if (!data.session) { toast.success("Conta criada! Confirme pelo link enviado ao seu e-mail."); return; }
      } else {
        const { error } = await supabase.auth.signInWithPassword(parsed.data);
        if (error) throw error;
      }
      window.location.replace(destination);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Algo deu errado.");
    } finally {
      setBusy(false);
    }
  }

  async function google() {
    const r = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin + destination });
    if (r.error) { toast.error("Não foi possível entrar com Google."); return; }
    if (r.redirected) return;
    window.location.replace(destination);
  }

  return (
    <main className="mx-auto max-w-md px-4 py-12">
      <h1 className="text-3xl font-extrabold">
        {mode === "up" ? "Criar conta" : mode === "forgot" ? "Recuperar senha" : "Entrar"}
      </h1>
      <p className="mt-1 text-muted-foreground">Ofereça seus serviços ou avalie quem te atendeu.</p>
      {mode !== "forgot" && (
        <>
          <button type="button" onClick={google} className="mt-6 flex h-11 w-full items-center justify-center gap-2.5 rounded-full border border-[#747775] bg-[#FFFFFF] px-3 text-sm font-medium text-[#1F1F1F]">
            <svg aria-hidden="true" width="18" height="18" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>
            Continuar com Google
          </button>
          <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground"><span className="h-px flex-1 bg-border" />ou<span className="h-px flex-1 bg-border" /></div>
        </>
      )}
      <form onSubmit={submit} className="space-y-4">
        {mode === "up" && (
          <div className="space-y-1.5"><Label htmlFor="name">Nome</Label><Input id="name" value={name} maxLength={80} onChange={(e) => setName(e.target.value)} /></div>
        )}
        <div className="space-y-1.5"><Label htmlFor="email">E-mail</Label><Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
        {mode !== "forgot" && (
          <div className="space-y-1.5"><Label htmlFor="password">Senha</Label><Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></div>
        )}
        <Button type="submit" size="lg" className="w-full rounded-full" disabled={busy}>
          {mode === "up" ? "Criar conta" : mode === "forgot" ? "Enviar link" : "Entrar"}
        </Button>
      </form>
      <div className="mt-6 flex flex-col gap-2 text-sm">
        {mode === "in" && <button className="text-left text-primary underline" onClick={() => setMode("forgot")}>Esqueci minha senha</button>}
        <button className="text-left text-primary underline" onClick={() => setMode(mode === "up" ? "in" : "up")}>
          {mode === "up" ? "Já tenho conta" : "Não tem conta? Criar agora"}
        </button>
      </div>
    </main>
  );
}
