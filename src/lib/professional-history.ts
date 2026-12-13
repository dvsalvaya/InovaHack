import { isDemoProfile } from "@/lib/demo-profiles";

export type ProfessionalHistory = {
  confirmedAppointments: number;
  differentClients: number;
  activeSince: string | null;
  startingPrice: number | null;
};

const EMPTY_HISTORY: ProfessionalHistory = {
  confirmedAppointments: 0,
  differentClients: 0,
  activeSince: null,
  startingPrice: null,
};

// UI fixtures only. Real profiles have no confirmed-appointment backend yet.
const DEMO_HISTORY: Record<string, ProfessionalHistory> = {
  "00000000-0000-0000-0000-000000000001": { confirmedAppointments: 42, differentClients: 31, activeSince: "mar/25", startingPrice: 60 },
  "00000000-0000-0000-0000-000000000002": { confirmedAppointments: 56, differentClients: 40, activeSince: "fev/25", startingPrice: 80 },
  "00000000-0000-0000-0000-000000000003": { confirmedAppointments: 18, differentClients: 12, activeSince: "abr/25", startingPrice: 35 },
  "00000000-0000-0000-0000-000000000004": { confirmedAppointments: 73, differentClients: 51, activeSince: "jan/25", startingPrice: 50 },
  "00000000-0000-0000-0000-000000000007": { confirmedAppointments: 27, differentClients: 19, activeSince: "mar/25", startingPrice: 70 },
  "00000000-0000-0000-0000-000000000008": { confirmedAppointments: 34, differentClients: 26, activeSince: "mar/25", startingPrice: 40 },
  "00000000-0000-0000-0000-000000000009": { confirmedAppointments: 12, differentClients: 9, activeSince: "abr/25", startingPrice: 90 },
  "00000000-0000-0000-0000-000000000010": { confirmedAppointments: 8, differentClients: 6, activeSince: "mai/25", startingPrice: 100 },
};

export function isNewOnConfia(reviewCount: number) {
  return reviewCount < 3;
}

export function professionalHistory(id: string | null | undefined): ProfessionalHistory {
  if (!id || !isDemoProfile(id)) return EMPTY_HISTORY;
  return DEMO_HISTORY[id] ?? EMPTY_HISTORY;
}
