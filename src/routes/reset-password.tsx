import { demoMode } from "@/lib/demo-mode";
import { useSessionUser } from "@/hooks/use-session";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Nova senha | Confia" },
      { name: "description", content: "Defina uma nova senha." },
      { property: "og:title", content: "Nova senha | Confia" },
      { property: "og:description", content: "Defina uma nova senha." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Reset,
});

function Reset() {
  const [pw, setPw] = useState("");
  const navigate = useNavigate();
  const { ready, user } = useSessionUser();
  if (!ready) return <p className="p-8 text-center">Verificando link…</p>;
  if (!user) return <main className="mx-auto max-w-md px-4 py-12">
    <p>{demoMode ? "Recuperação indisponível na demonstração." : "Link inválido ou expirado. Solicite uma nova recuperação de senha."}</p>
    <Link className="text-primary underline" to={demoMode ? "/" : "/entrar"}>Voltar</Link>
  </main>;
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (pw.length < 6) { toast.error("A senha precisa de pelo menos 6 caracteres"); return; }
    const { error } = await supabase.auth.updateUser({ password: pw });
    if (error) { toast.error(error.message); return; }
    toast.success("Senha atualizada!");
    navigate({ to: "/meu-perfil" });
  }
  return (
    <main className="mx-auto max-w-md px-4 py-12">
      <h1 className="text-3xl font-extrabold">Nova senha</h1>
      <form onSubmit={submit} className="mt-6 space-y-4">
        <div className="space-y-1.5"><Label htmlFor="pw">Nova senha</Label><Input id="pw" type="password" value={pw} onChange={(e) => setPw(e.target.value)} /></div>
        <Button type="submit" className="w-full rounded-full">Salvar senha</Button>
      </form>
    </main>
  );
}
