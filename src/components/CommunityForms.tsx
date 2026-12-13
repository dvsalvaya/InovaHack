import { demoMode } from "@/lib/demo-mode";
import { useState } from "react";
import { Link, useNavigate, useLocation } from "@tanstack/react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { topicSchema, replySchema } from "@/lib/community";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from "@/components/ui/alert-dialog";

export function CommunityForm({ topicId }: { topicId?: string }) {
  const [title, setTitle] = useState("");
  const [area, setArea] = useState("");
  const [body, setBody] = useState("");
  const qc = useQueryClient();
  const navigate = useNavigate();
  const publish = useMutation({
    mutationFn: async () => {
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      if (authError || !user) throw new Error("Entre na sua conta para participar.");
      if (topicId) {
        const parsed = replySchema.safeParse(body);
        if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Resposta inválida.");
        const { error } = await supabase.from("community_replies").insert({ author_id: user.id, topic_id: topicId, body: parsed.data });
        if (error) throw new Error("Não foi possível enviar sua resposta. Tente novamente.");
        return topicId;
      }
      const parsed = topicSchema.safeParse({ title, area, body });
      if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Confira os campos.");
      const { data, error } = await supabase.from("community_topics").insert({ ...parsed.data, author_id: user.id }).select("id").single();
      if (error) throw new Error("Não foi possível publicar sua conversa. Tente novamente.");
      return data.id;
    },
    onSuccess: async (id) => {
      setBody(""); setTitle(""); setArea("");
      toast.success(topicId ? "Resposta enviada!" : "Conversa publicada!");
      await qc.invalidateQueries({ queryKey: ["community"] });
      if (!topicId) await navigate({ to: "/comunidade/$id", params: { id } });
    },
    onError: (error) => toast.error(error.message),
  });
  return <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); publish.mutate(); }}>
    {!topicId && <><div className="space-y-2"><Label htmlFor="topic-title">Título da conversa</Label><Input id="topic-title" placeholder="Qual é a sua dúvida?" value={title} onChange={(e) => setTitle(e.target.value)} minLength={5} maxLength={120} required /></div><div className="space-y-2"><Label htmlFor="topic-area">Área de atuação</Label><Input id="topic-area" placeholder="Ex.: manicure, cabelo, vendas" value={area} onChange={(e) => setArea(e.target.value)} minLength={2} maxLength={60} required /></div></>}
    <div className="space-y-2"><Label htmlFor={topicId ? "reply-body" : "topic-body"}>{topicId ? "Sua resposta" : "Conte sua dúvida ou ideia"}</Label><Textarea id={topicId ? "reply-body" : "topic-body"} value={body} onChange={(e) => setBody(e.target.value)} placeholder={topicId ? "Compartilhe o que você aprendeu na prática…" : "Dê um pouco de contexto para a comunidade ajudar…"} minLength={topicId ? 2 : 10} maxLength={3000} rows={5} required /><p className="text-xs text-muted-foreground">Até 3.000 caracteres. Não compartilhe dados pessoais ou de clientes.</p></div>
    <Button type="submit" disabled={publish.isPending} className="rounded-full">{publish.isPending ? "Enviando…" : topicId ? "Enviar resposta" : "Publicar conversa"}</Button>
  </form>;
}

export function CommunityLogin({ reply = false }: { reply?: boolean }) {
  const path = useLocation({ select: location => location.pathname });
  if (demoMode) return <p className="text-sm text-muted-foreground">Conversa fictícia de demonstração. A publicação exige uma conta conectada.</p>;
  return <div className="rounded-2xl border bg-card p-5"><h2 className="text-xl font-bold">{reply ? "Sua experiência pode ajudar" : "Vamos aprender juntos?"}</h2><p className="mt-2 text-sm text-muted-foreground">Entre para pedir ajuda, compartilhar ideias e responder às dúvidas da comunidade.</p><Button asChild className="mt-4 rounded-full"><Link to="/entrar" search={{ voltar: path }}>Entrar para participar</Link></Button></div>;
}

export function DeleteCommunityMessage({ id, topic = false }: { id: string; topic?: boolean }) {
  const qc = useQueryClient();
  const navigate = useNavigate();
  const remove = useMutation({
    mutationFn: async () => {
      const { data, error } = await supabase.from(topic ? "community_topics" : "community_replies").delete().eq("id", id).select("id");
      if (error || !data?.length) throw new Error("Não foi possível excluir a mensagem.");
    },
    onSuccess: async () => {
      toast.success("Mensagem excluída.");
      if (topic) await navigate({ to: "/comunidade" });
      await qc.invalidateQueries({ queryKey: ["community"] });
    },
    onError: (error) => toast.error(error.message),
  });
  return <AlertDialog><AlertDialogTrigger asChild><Button size="sm" variant="ghost" disabled={remove.isPending}>{topic ? "Excluir conversa" : "Excluir resposta"}</Button></AlertDialogTrigger><AlertDialogContent><AlertDialogHeader><AlertDialogTitle>{topic ? "Excluir esta conversa?" : "Excluir esta resposta?"}</AlertDialogTitle><AlertDialogDescription>{topic ? "A conversa e todas as respostas serão removidas. Essa ação não pode ser desfeita." : "Sua resposta será removida. Essa ação não pode ser desfeita."}</AlertDialogDescription></AlertDialogHeader><AlertDialogFooter><AlertDialogCancel>Cancelar</AlertDialogCancel><AlertDialogAction onClick={() => remove.mutate()}>Confirmar exclusão</AlertDialogAction></AlertDialogFooter></AlertDialogContent></AlertDialog>;
}
