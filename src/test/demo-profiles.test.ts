import { expect, it } from "vitest";
import { isDemoProfile } from "@/lib/demo-profiles";
it("identifica somente os perfis fictícios originais", () => {
  expect(isDemoProfile("00000000-0000-0000-0000-000000000001")).toBe(true);
  expect(isDemoProfile("2b61f198-d10f-48e5-9e45-687cc12d0221")).toBe(false);
  expect(isDemoProfile(null)).toBe(false);
});
