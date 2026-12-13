import { z } from "zod";

export const SUGGESTED_PROFESSIONS = ["Trancista", "Manicure", "Cabeleireira"];
export const professionTagSchema = z.string().trim().min(1, "Informe uma profissão.").max(80, "Use até 80 caracteres por tag.");

export function uniqueProfessionTags(tags: string[]) {
  const seen = new Set<string>();
  return tags.map((tag) => tag.trim()).filter((tag) => {
    const key = tag.toLocaleLowerCase("pt-BR");
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export const professionTagsSchema = z.array(professionTagSchema).transform(uniqueProfessionTags);

export function getProfessionTags(profile: { profession_tags?: string[] | null; profession?: string | null } | null | undefined) {
  return uniqueProfessionTags(profile?.profession_tags ?? (profile?.profession?.trim() ? [profile.profession] : []));
}