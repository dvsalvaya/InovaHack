import { z } from "zod";

// IDs de demonstração também usam o formato 8-4-4-4-12.
export const uuidText = z.string().regex(/^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i);
