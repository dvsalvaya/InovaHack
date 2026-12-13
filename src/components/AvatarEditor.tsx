import { useRef } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Camera } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { AVATAR_BUCKET, avatarObjectPath, isStorageAvatarPath, validateAvatarFile } from "@/lib/avatar";
import { useOwnAvatarUrl } from "@/hooks/use-avatar-urls";
import { PersonAvatar } from "@/components/Avatar";
import { Button } from "@/components/ui/button";

type AvatarOwner = { id: string; display_name: string | null; avatar_url: string | null };

export function AvatarEditor({ userId, profile, size = 88 }: { userId: string; profile: AvatarOwner | null; size?: number }) {
  const current = profile?.avatar_url ?? null;
  const url = useOwnAvatarUrl(current);
  const qc = useQueryClient();
  const inputRef = useRef<HTMLInputElement>(null);

  const refresh = async () => {
    await Promise.all([
      qc.invalidateQueries({ queryKey: ["profile", userId] }),
      qc.invalidateQueries({ queryKey: ["providers"] }),
      qc.invalidateQueries({ queryKey: ["profile-avatars"] }),
      qc.invalidateQueries({ queryKey: ["service-posts"] }),
    ]);
  };

  const upload = useMutation({
    mutationFn: async (file: File) => {
      const extension = validateAvatarFile(file);
      try {
        const bitmap = await createImageBitmap(file);
        bitmap.close();
      } catch { throw new Error("Não foi possível ler esta imagem. Escolha outra foto JPG, PNG ou WebP."); }
      const { data: session, error: authError } = await supabase.auth.getUser();
      if (authError || session.user?.id !== userId) throw new Error("Entre novamente para trocar a foto.");
      const next = avatarObjectPath(session.user.id, extension);
      const { error: uploadError } = await supabase.storage.from(AVATAR_BUCKET).upload(next, file, { contentType: file.type, upsert: false });
      if (uploadError) throw new Error("Não foi possível enviar a foto. Confira sua conexão e tente novamente.");
      const { error } = await supabase.from("profiles").update({ avatar_url: next }).eq("id", session.user.id);
      if (error) {
        await supabase.storage.from(AVATAR_BUCKET).remove([next]);
        throw new Error("Não foi possível salvar a foto. Tente novamente.");
      }
      if (isStorageAvatarPath(current)) await supabase.storage.from(AVATAR_BUCKET).remove([current]);
      return next;
    },
    onSuccess: async () => {
      toast.success("Foto de perfil atualizada!");
      await refresh();
    },
    onError: (error) => toast.error(error.message),
  });

  const remove = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("profiles").update({ avatar_url: null }).eq("id", userId);
      if (error) throw new Error("Não foi possível remover a foto.");
      if (isStorageAvatarPath(current)) await supabase.storage.from(AVATAR_BUCKET).remove([current]);
    },
    onSuccess: async () => {
      toast.success("Foto removida.");
      await refresh();
    },
    onError: (error) => toast.error(error.message),
  });

  const pending = upload.isPending || remove.isPending;

  return (
    <div className="flex flex-col items-center gap-2">
      <PersonAvatar name={profile?.display_name ?? ""} url={url} size={size} />
      <input
        ref={inputRef}
        type="file"
        aria-label="Escolher foto de perfil"
        accept="image/jpeg,image/png,image/webp"
        className="sr-only"
        disabled={pending}
        onChange={(e) => {
          const selected = e.target.files?.[0] ?? null;
          if (inputRef.current) inputRef.current.value = "";
          if (!selected) return;
          try { validateAvatarFile(selected); }
          catch (error) { toast.error(error instanceof Error ? error.message : "Foto inválida."); return; }
          upload.mutate(selected);
        }}
      />
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button type="button" variant="outline" size="sm" className="rounded-full" disabled={pending} onClick={() => inputRef.current?.click()}>
          <Camera className="size-4" /> {upload.isPending ? "Enviando…" : "Trocar foto"}
        </Button>
        {current && (
          <Button type="button" variant="ghost" size="sm" className="rounded-full" disabled={pending} onClick={() => remove.mutate()}>
            Remover foto
          </Button>
        )}
      </div>
      <p className="text-xs text-muted-foreground">JPG, PNG ou WebP · até 5 MB</p>
    </div>
  );
}
