import { describe, expect, it } from "vitest";
import { replySchema, topicSchema } from "@/lib/community";

describe("Conversas da comunidade", () => {
  const valid = { title: "Como cobrar meu serviço?", area: "Manicure", body: "Quero aprender a calcular o valor do meu trabalho." };
  it("permite pedir ajuda informando título, área e contexto", () => {
    expect(topicSchema.parse(valid)).toEqual(valid);
    expect(topicSchema.safeParse({ ...valid, title: "" }).success).toBe(false);
    expect(topicSchema.safeParse({ ...valid, area: " " }).success).toBe(false);
    expect(topicSchema.safeParse({ ...valid, body: " " }).success).toBe(false);
  });
  it("limita o tamanho da conversa", () => {
    expect(topicSchema.safeParse({ ...valid, title: "a".repeat(121) }).success).toBe(false);
    expect(topicSchema.safeParse({ ...valid, area: "a".repeat(61) }).success).toBe(false);
    expect(topicSchema.safeParse({ ...valid, body: "a".repeat(3001) }).success).toBe(false);
    expect(topicSchema.safeParse({ ...valid, body: "a".repeat(3000) }).success).toBe(true);
  });
  it("permite compartilhar respostas, mas não mensagens vazias", () => {
    expect(replySchema.parse("  Some o material e seu tempo.  ")).toBe("Some o material e seu tempo.");
    expect(replySchema.safeParse(" ").success).toBe(false);
    expect(replySchema.safeParse("a".repeat(3000)).success).toBe(true);
    expect(replySchema.safeParse("a".repeat(3001)).success).toBe(false);
  });
});
