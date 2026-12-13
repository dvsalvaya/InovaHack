import { createServerFn } from "@tanstack/react-start";
import { uuidText } from "./uuid-text";
import { z } from "zod";
import { AVATAR_BUCKET, isExternalAvatarUrl, isStorageAvatarPath } from "@/lib/avatar";

// Public, read-only views. Rows are readable only by their authors through the database
// rules; these handlers expose exactly the published columns to visitors.
const PAGE_SIZE = 20;
const SIGN_SECONDS = 3600;

function avatarUrlFor(value: string | null | undefined, urls: Map<string | null, string | null>) {
  if (isExternalAvatarUrl(value)) return value;
  if (isStorageAvatarPath(value)) return urls.get(value) ?? null;
  return null;
}

const offset = z.object({ offset: z.number().int().min(0).max(100000) });
const topicFields = "id, author_id, title, area, body, created_at, author:profiles!community_topics_author_id_fkey(display_name, profession_tags, is_provider), community_replies(count)" as const;

export const listServicePosts = createServerFn({ method: "GET" })
  .inputValidator((d) => offset.extend({ authorId: uuidText.optional() }).parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const posts = supabaseAdmin.from("service_posts")
      .select("id, author_id, photo_path, caption, created_at, author:profiles!service_posts_author_id_fkey(id, display_name, avatar_url, profession_tags, neighborhood, city, is_provider)")
      .order("created_at", { ascending: false }).order("id", { ascending: false });
    if (data.authorId) posts.eq("author_id", data.authorId);
    const { data: rows, error } = await posts.range(data.offset, data.offset + (data.authorId ? 3 : PAGE_SIZE) - 1);
    if (error) { console.error(error); throw new Error("Não foi possível carregar os trabalhos."); }
    const list = rows ?? [];
    const photoPaths = Array.from(new Set(list.map((p) => p.photo_path)));
    const avatarPaths = Array.from(new Set(list.map((p) => p.author?.is_provider ? p.author.avatar_url : null).filter(isStorageAvatarPath)));
    const { data: photos } = photoPaths.length
      ? await supabaseAdmin.storage.from("service-photos").createSignedUrls(photoPaths, SIGN_SECONDS)
      : { data: [] };
    const { data: avatars } = avatarPaths.length
      ? await supabaseAdmin.storage.from(AVATAR_BUCKET).createSignedUrls(avatarPaths, SIGN_SECONDS)
      : { data: [] };
    const urls = new Map((photos ?? []).map((p) => [p.path, p.signedUrl]));
    const avatarUrls = new Map((avatars ?? []).map((a) => [a.path, a.signedUrl]));
    return {
      posts: list.map((p) => ({
        ...p,
        photoUrl: urls.get(p.photo_path) ?? null,
        author: p.author ? { ...p.author, avatarUrl: p.author.is_provider ? avatarUrlFor(p.author.avatar_url, avatarUrls) : null } : p.author,
      })),
      nextOffset: list.length === PAGE_SIZE ? data.offset + PAGE_SIZE : undefined,
    };
  });

export const listCommunityTopics = createServerFn({ method: "GET" })
  .inputValidator((d) => offset.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: rows, error } = await supabaseAdmin.from("community_topics").select(topicFields).order("created_at", { ascending: false }).order("id", { ascending: false }).range(data.offset, data.offset + PAGE_SIZE - 1);
    if (error) { console.error(error); throw new Error("Não foi possível carregar a comunidade."); }
    return { rows: rows ?? [], next: rows?.length === PAGE_SIZE ? data.offset + PAGE_SIZE : undefined };
  });

export const getCommunityTopic = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ id: uuidText }).parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin.from("community_topics").select(topicFields).eq("id", data.id).maybeSingle();
    if (error) { console.error(error); throw new Error("Não foi possível carregar a conversa."); }
    return row;
  });

export const listCommunityReplies = createServerFn({ method: "GET" })
  .inputValidator((d) => offset.extend({ id: uuidText }).parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: rows, error } = await supabaseAdmin.from("community_replies").select("id, author_id, body, created_at, author:profiles!community_replies_author_id_fkey(display_name, profession_tags, is_provider)").eq("topic_id", data.id).order("created_at").order("id").range(data.offset, data.offset + PAGE_SIZE - 1);
    if (error) { console.error(error); throw new Error("Não foi possível carregar as respostas."); }
    return { rows: rows ?? [], next: rows?.length === PAGE_SIZE ? data.offset + PAGE_SIZE : undefined };
  });
