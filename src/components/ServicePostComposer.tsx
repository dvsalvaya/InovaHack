import { useEffect, useRef, useState } from "react";
import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { ImagePlus } from "lucide-react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { profileQuery } from "@/lib/queries";
import { SERVICE_PHOTOS_BUCKET } from "@/lib/service-posts";
import { canPublishServicePost, postCaptionSchema, validateServicePhoto } from "@/lib/service-post-validation";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function ServicePostComposer({ userId }: { userId: string }) {
  const { data: profile } = useSuspenseQuery(profileQuery(userId));
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [caption, setCaption] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const qc = useQueryClient();
  useEffect(() => {
    if (!file) { setPreview(null); return; }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const publish = useMutation({
    mutationFn: async () => {
      if (!canPublishServicePost(userId, profile)) throw new Error("Ative a opção Ofereço serviços no seu perfil para publicar.");
      const extension = validateServicePhoto(file);
      const text = postCaptionSchema.parse(caption);
      if (!file) throw new Error("Escolha uma foto.");
      try {
        const bitmap = await createImageBitmap(file);
        bitmap.close();
      } catch { throw new Error("Não foi possível ler esta imagem. Escolha outra foto JPG, PNG ou WebP."); }
      const { data: session, error: authError } = await supabase.auth.getUser();
      if (authError || session.user?.id !== userId) throw new Error("Entre novamente para publicar.");
      const path = `${session.user.id}/${crypto.randomUUID()}.${extension}`;
      const { error: uploadError } = await supabase.storage.from(SERVICE_PHOTOS_BUCKET).upload(path, file, { contentType: file.type, upsert: false });
      if (uploadError) throw new Error("Não foi possível enviar a foto. Confira sua conexão e tente novamente.");
      const { error } = await supabase.from("service_posts").insert({ author_id: session.user.id, photo_path: path, caption: text });
      if (error) {
        await supabase.storage.from(SERVICE_PHOTOS_BUCKET).remove([path]);
        throw new Error("Não foi possível publicar. A foto não foi adicionada ao feed; tente novamente.");
      }
    },
    onSuccess: async () => {
      setFile(null);
      setCaption("");
      if (inputRef.current) inputRef.current.value = "";
      toast.success("Trabalho publicado!");
      await qc.invalidateQueries({ queryKey: ["service-posts"] });
    },
    onError: (error) => toast.error(error instanceof z.ZodError ? (error.issues[0]?.message ?? "Confira a legenda.") : error.message),
  });

  if (!canPublishServicePost(userId, profile)) return (
    <div className="rounded-2xl border bg-card p-5">
      <p className="font-bold">Mostre o que você faz de melhor</p>
      <p className="mt-2 text-sm text-muted-foreground">Para publicar fotos, preencha seu perfil e ative a opção “Ofereço serviços”.</p>
      <Button asChild variant="secondary" className="mt-4 rounded-full"><Link to="/meu-perfil">Preparar meu perfil</Link></Button>
    </div>
  );

  return (
    <form className="space-y-4 rounded-2xl border bg-card p-5 sm:p-6" onSubmit={(e) => { e.preventDefault(); publish.mutate(); }}>
      <h2 className="flex items-center gap-2 text-lg font-bold"><ImagePlus aria-hidden="true" className="size-5 text-primary" /> Publique seu trabalho</h2>
      <p className="text-sm text-muted-foreground">Compartilhe uma foto de um serviço realizado por você. Se aparecer uma cliente, peça autorização antes de publicar.</p>
      <div className="space-y-2">
        <Label htmlFor="service-photo">Foto do serviço</Label>
        <Input id="service-photo" ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp" disabled={publish.isPending} onChange={(e) => {
          const selected = e.target.files?.[0] ?? null;
          try { validateServicePhoto(selected); setFile(selected); }
          catch (error) { setFile(null); e.target.value = ""; if (selected) toast.error(error instanceof Error ? error.message : "Foto inválida."); }
        }} />
        <p className="text-xs text-muted-foreground">JPG, PNG ou WebP · até 5 MB</p>
      </div>
      {preview && <img src={preview} alt="Prévia da foto selecionada" width={640} height={480} className="aspect-[4/3] max-h-72 w-full rounded-xl bg-secondary object-contain" />}
      <div className="space-y-2">
        <Label htmlFor="service-caption">Legenda (opcional)</Label>
        <Textarea id="service-caption" placeholder="Conte sobre o serviço, a técnica ou o resultado…" value={caption} maxLength={1000} rows={3} disabled={publish.isPending} onChange={(e) => setCaption(e.target.value)} />
        <p className="text-right text-xs text-muted-foreground">{caption.length}/1.000</p>
      </div>
      <Button type="submit" className="rounded-full" disabled={!file || publish.isPending}>{publish.isPending ? "Publicando…" : "Publicar trabalho"}</Button>
    </form>
  );
}