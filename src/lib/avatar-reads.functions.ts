import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { AVATAR_BUCKET, isExternalAvatarUrl, isStorageAvatarPath } from "@/lib/avatar";

const SIGN_SECONDS = 3600;
// Demo profiles use ids like 00000000-0000-0000-0000-000000000001, which zod's z.uuid()
// rejects because the version bits are zero. Accept any uuid-shaped string instead.
const UUID_TEXT = /^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i;
const inputSchema = z.object({ ids: z.array(z.string().regex(UUID_TEXT)).max(100) });

// Profile photos live in a private bucket. A visitor only ever receives short-lived
// links, and only for photos of professionals listed in the public directory.
export const signProviderAvatars = createServerFn({ method: "GET" })
  .inputValidator((d) => inputSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: rows, error } = await supabaseAdmin
      .from("profiles")
      .select("id, avatar_url")
      .in("id", data.ids)
      .eq("is_provider", true);
    if (error) { console.error(error); throw new Error("Não foi possível carregar as fotos de perfil."); }
    const list = rows ?? [];
    const paths = Array.from(new Set(list.map((row) => row.avatar_url).filter(isStorageAvatarPath)));
    const { data: signed } = paths.length
      ? await supabaseAdmin.storage.from(AVATAR_BUCKET).createSignedUrls(paths, SIGN_SECONDS)
      : { data: [] };
    const byPath = new Map((signed ?? []).map((item) => [item.path, item.signedUrl]));
    const urls: Record<string, string> = {};
    for (const row of list) {
      const value = row.avatar_url;
      if (isExternalAvatarUrl(value)) urls[row.id] = value;
      else if (isStorageAvatarPath(value)) {
        const signedUrl = byPath.get(value);
        if (signedUrl) urls[row.id] = signedUrl;
      }
    }
    return { urls };
  });
