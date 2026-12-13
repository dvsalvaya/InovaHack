import { describe, expect, it } from "vitest";
import { canPublishServicePost, MAX_PHOTO_SIZE, postCaptionSchema, validateServicePhoto } from "@/lib/service-post-validation";

describe("Fotos dos serviços realizados", () => {
  it("exige uma foto para publicar", () => { expect(() => validateServicePhoto(null)).toThrow("Escolha uma foto"); });
  it("aceita JPG, PNG e WebP", () => {
    expect(validateServicePhoto({ type: "image/jpeg", size: 100 })).toBe("jpg");
    expect(validateServicePhoto({ type: "image/png", size: 100 })).toBe("png");
    expect(validateServicePhoto({ type: "image/webp", size: 100 })).toBe("webp");
    expect(() => validateServicePhoto({ type: "image/svg+xml", size: 100 })).toThrow("JPG, PNG ou WebP");
  });
  it("limita o arquivo a 5 MB e rejeita arquivos vazios", () => {
    expect(validateServicePhoto({ type: "image/jpeg", size: MAX_PHOTO_SIZE })).toBe("jpg");
    expect(() => validateServicePhoto({ type: "image/jpeg", size: MAX_PHOTO_SIZE + 1 })).toThrow("5 MB");
    expect(() => validateServicePhoto({ type: "image/jpeg", size: 0 })).toThrow("vazia");
  });
  it("aceita legenda opcional com até mil caracteres", () => {
    expect(postCaptionSchema.parse("")).toBe("");
    expect(postCaptionSchema.parse("  Unhas realizadas  ")).toBe("Unhas realizadas");
    expect(postCaptionSchema.parse("a".repeat(1000))).toHaveLength(1000);
    expect(postCaptionSchema.safeParse("a".repeat(1001)).success).toBe(false);
  });
  it("somente permite publicar em nome do próprio prestador conectado", () => {
    expect(canPublishServicePost("a", { id: "a", is_provider: true })).toBe(true);
    expect(canPublishServicePost("a", { id: "a", is_provider: false })).toBe(false);
    expect(canPublishServicePost(undefined, { id: "a", is_provider: true })).toBe(false);
    expect(canPublishServicePost("b", { id: "a", is_provider: true })).toBe(false);
    expect(canPublishServicePost("a", null)).toBe(false);
  });
});