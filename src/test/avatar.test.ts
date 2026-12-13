import { describe, expect, it } from "vitest";
import {
  MAX_AVATAR_SIZE,
  avatarObjectPath,
  isExternalAvatarUrl,
  isStorageAvatarPath,
  validateAvatarFile,
} from "@/lib/avatar";

describe("validateAvatarFile", () => {
  it("aceita JPG, PNG e WebP até 5 MB", () => {
    expect(validateAvatarFile({ type: "image/jpeg", size: 1024 })).toBe("jpg");
    expect(validateAvatarFile({ type: "image/png", size: 1024 })).toBe("png");
    expect(validateAvatarFile({ type: "image/webp", size: MAX_AVATAR_SIZE })).toBe("webp");
  });

  it("recusa arquivos vazios, grandes demais e de outros tipos", () => {
    expect(() => validateAvatarFile(null)).toThrow("Escolha uma foto.");
    expect(() => validateAvatarFile({ type: "image/gif", size: 1024 })).toThrow("Use uma foto JPG, PNG ou WebP.");
    expect(() => validateAvatarFile({ type: "application/pdf", size: 1024 })).toThrow("Use uma foto JPG, PNG ou WebP.");
    expect(() => validateAvatarFile({ type: "image/jpeg", size: 0 })).toThrow("A foto deve ter até 5 MB e não pode estar vazia.");
    expect(() => validateAvatarFile({ type: "image/jpeg", size: MAX_AVATAR_SIZE + 1 })).toThrow("A foto deve ter até 5 MB e não pode estar vazia.");
  });
});

describe("avatarObjectPath", () => {
  it("guarda a foto na pasta da própria pessoa", () => {
    const userId = "11111111-1111-4111-8111-111111111111";
    const path = avatarObjectPath(userId, "jpg");
    expect(path.startsWith(`${userId}/`)).toBe(true);
    expect(path.endsWith(".jpg")).toBe(true);
    expect(avatarObjectPath(userId, "png")).not.toBe(path);
  });
});

describe("isStorageAvatarPath", () => {
  it("distingue link externo de caminho do storage", () => {
    expect(isExternalAvatarUrl("https://lh3.googleusercontent.com/a/b")).toBe(true);
    expect(isExternalAvatarUrl("11111111-1111-4111-8111-111111111111/2.jpg")).toBe(false);
    expect(isExternalAvatarUrl(null)).toBe(false);
    expect(isStorageAvatarPath("https://lh3.googleusercontent.com/a/b")).toBe(false);
    expect(isStorageAvatarPath("11111111-1111-4111-8111-111111111111/2.jpg")).toBe(true);
    expect(isStorageAvatarPath(null)).toBe(false);
    expect(isStorageAvatarPath("")).toBe(false);
  });
});
