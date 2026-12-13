import { z } from "zod";

export const MAX_PHOTO_SIZE = 5 * 1024 * 1024;
export const photoExtensions = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
export const postCaptionSchema = z.string().trim().max(1000, "A legenda pode ter até 1.000 caracteres.");

export function validateServicePhoto(file: { type: string; size: number } | null) {
  if (!file) throw new Error("Escolha uma foto do serviço realizado.");
  if (!(file.type === "image/jpeg" || file.type === "image/png" || file.type === "image/webp")) {
    throw new Error("Use uma foto JPG, PNG ou WebP.");
  }
  if (file.size === 0 || file.size > MAX_PHOTO_SIZE) throw new Error("A foto deve ter até 5 MB e não pode estar vazia.");
  return photoExtensions[file.type];
}

export function canPublishServicePost(userId: string | undefined, profile: { id: string; is_provider: boolean } | null) {
  return Boolean(userId && profile?.id === userId && profile.is_provider);
}