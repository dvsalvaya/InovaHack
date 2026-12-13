const placements = ["services", "feed", "community", "education"] as const;
export type Placement = (typeof placements)[number];

export function adAfter(placement: Placement, count: number) {
  if (count <= 0 || count % 6 !== 0) return null;
  return placements[(placements.indexOf(placement) + count / 6 - 1) % placements.length]!;
}
