// Client-safe helpers for profile photos. Photos live in a private Storage bucket,
// so a stored value is either an external link (Google sign-in) or an object path
// that must be turned into a short-lived signed URL before it can be shown.
export const AVATAR_BUCKET = "avatars";
export const MAX_AVATAR_SIZE = 5 * 1024 * 1024;
export const AVATAR_SIGN_SECONDS = 3600;

const AVATAR_EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export function validateAvatarFile(file: { type: string; size: number } | null) {
  if (!file) throw new Error("Escolha uma foto.");
  const extension = AVATAR_EXTENSIONS[file.type];
  if (!extension) throw new Error("Use uma foto JPG, PNG ou WebP.");
  if (file.size === 0 || file.size > MAX_AVATAR_SIZE) {
    throw new Error("A foto deve ter até 5 MB e não pode estar vazia.");
  }
  return extension;
}

export function avatarObjectPath(userId: string, extension: string) {
  return `${userId}/${crypto.randomUUID()}.${extension}`;
}

const EXTERNAL_URL = /^https?:\/\//i;

export function isExternalAvatarUrl(value: string | null | undefined): value is string {
  return typeof value === "string" && EXTERNAL_URL.test(value);
}

export function isStorageAvatarPath(value: string | null | undefined): value is string {
  return typeof value === "string" && !EXTERNAL_URL.test(value) && value.includes("/");
}
