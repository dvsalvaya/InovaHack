import { demoMode } from "@/lib/demo-mode";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AVATAR_BUCKET, AVATAR_SIGN_SECONDS, isExternalAvatarUrl, isStorageAvatarPath } from "@/lib/avatar";
import { signProviderAvatars } from "@/lib/avatar-reads.functions";

const UUID = /^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i;

// Short-lived links for the photos of other people, resolved on the server.
export function useProfileAvatarUrls(ids: (string | null | undefined)[]) {
  const key = Array.from(new Set(ids.filter((id): id is string => Boolean(id && UUID.test(id))))).sort().join(",");
  const { data } = useQuery({
    queryKey: ["profile-avatars", key],
    queryFn: async () => {
      const ids = key.split(",").filter(Boolean);
      const urls: Record<string, string> = {};
      for (let i = 0; i < ids.length; i += 30) {
        const batch = await signProviderAvatars({ data: { ids: ids.slice(i, i + 30) } });
        Object.assign(urls, batch.urls);
      }
      return { urls };
    },
    staleTime: 30 * 60 * 1000,
    enabled: !demoMode && key.length > 0,
  });
  return data?.urls ?? {};
}

// Own photo: the owner may sign their own file directly, the storage rules allow it.
export function useOwnAvatarUrl(value: string | null | undefined) {
  const [url, setUrl] = useState<string | null>(isExternalAvatarUrl(value) ? value : null);
  useEffect(() => {
    let active = true;
    if (isExternalAvatarUrl(value)) { setUrl(value); return; }
    if (!isStorageAvatarPath(value)) { setUrl(null); return; }
    const path = value;
    void supabase.storage.from(AVATAR_BUCKET).createSignedUrl(path, AVATAR_SIGN_SECONDS).then(({ data }) => {
      if (active) setUrl(data?.signedUrl ?? null);
    });
    return () => { active = false; };
  }, [value]);
  return url;
}
