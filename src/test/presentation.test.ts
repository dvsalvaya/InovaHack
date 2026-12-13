import { describe, expect, it } from "vitest";
import { whatsappNumber } from "@/lib/whatsapp";
import { uuidText } from "@/lib/uuid-text";
import { demoProviders, demoReviews, demoTopic } from "@/lib/demo-data";
import { isDemoProfile } from "@/lib/demo-profiles";

describe("Preparação da demonstração", () => {
  it("distingue o DDD 55 do código do Brasil", () => {
    expect(whatsappNumber("55999990000")).toBe("5555999990000");
    expect(whatsappNumber("+55 (55) 99999-0000")).toBe("5555999990000");
    expect(whatsappNumber("(21) 3333-1234")).toBe("552133331234");
  });
  it("não gera links de contato inválidos", () => {
    for (const value of ["123", "abc21999990000", "00000000000", null]) expect(whatsappNumber(value)).toBe("");
  });
  it("aceita os IDs fictícios e rejeita caminhos incorretos", () => {
    expect(uuidText.safeParse(demoTopic.id).success).toBe(true);
    expect(uuidText.safeParse("qualquer-id").success).toBe(false);
  });
  it("mantém a contagem e a nota dos perfis consistentes", () => {
    for (const profile of demoProviders) {
      expect(isDemoProfile(profile.id)).toBe(true);
      const reviews = demoReviews(profile.id);
      expect(reviews).toHaveLength(profile.review_count);
      expect(Number((reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1))).toBe(profile.avg_rating);
    }
  });
});
