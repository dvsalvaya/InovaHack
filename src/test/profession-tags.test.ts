import { describe, expect, it } from "vitest";
import { getProfessionTags, professionTagsSchema, SUGGESTED_PROFESSIONS } from "@/lib/profession-tags";

describe("Tags de profissão", () => {
  it("permite selecionar as três profissões juntas", () => {
    expect(professionTagsSchema.parse(["Trancista", "Manicure", "Cabeleireira"])).toEqual(SUGGESTED_PROFESSIONS);
  });
  it("permite profissões personalizadas além das sugestões", () => {
    expect(professionTagsSchema.parse(["Manicure", "Designer de sobrancelhas"])).toEqual(["Manicure", "Designer de sobrancelhas"]);
  });
  it("não repete uma profissão apenas por espaços ou letras maiúsculas", () => {
    expect(professionTagsSchema.parse([" Manicure ", "manicure", "Trancista"])).toEqual(["Manicure", "Trancista"]);
  });
  it("preserva a profissão antiga e permite remover todas as tags", () => {
    expect(getProfessionTags({ profession: "Trancista" })).toEqual(["Trancista"]);
    expect(getProfessionTags({ profession: "Trancista", profession_tags: [] })).toEqual([]);
    expect(professionTagsSchema.parse([])).toEqual([]);
  });
  it("rejeita tags vazias ou longas demais", () => {
    expect(professionTagsSchema.safeParse([" "]).success).toBe(false);
    expect(professionTagsSchema.safeParse(["a".repeat(81)]).success).toBe(false);
  });
});