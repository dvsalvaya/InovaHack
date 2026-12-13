import { describe, expect, it } from "vitest";
import { isNewOnConfia, professionalHistory } from "@/lib/professional-history";

const JESSICA = "00000000-0000-0000-0000-000000000001";
const REAL = "2b61f198-d10f-48e5-9e45-687cc12d0221";

describe("histórico de demonstração", () => {
  it("mostra Nova no Confia somente quando há menos de 3 avaliações", () => {
    expect(isNewOnConfia(1)).toBe(true);
    expect(isNewOnConfia(2)).toBe(true);
    expect(isNewOnConfia(3)).toBe(false);
    expect(isNewOnConfia(12)).toBe(false);
  });

  it("usa os 42 atendimentos fictícios de Jéssica e não inventa histórico real", () => {
    expect(professionalHistory(JESSICA).confirmedAppointments).toBe(42);
    expect(professionalHistory(JESSICA).differentClients).toBe(31);
    expect(professionalHistory(REAL).confirmedAppointments).toBe(0);
    expect(professionalHistory(REAL).activeSince).toBeNull();
  });
});
