import { useSyncExternalStore } from "react";

export const demoProfessionalId = "00000000-0000-0000-0000-000000000001";

const key = "confia:demo:v1";
const event = "confia-demo-change";
function subscribe(listener: () => void) {
  window.addEventListener(event, listener);
  return () => window.removeEventListener(event, listener);
}

let fallback = "";
function snapshot() {
  try { return sessionStorage.getItem(key) ?? ""; } catch { return fallback; }
}

export function useDemoProgress() {
  const value = useSyncExternalStore(subscribe, snapshot, () => "");
  const confirmed = value.includes("C");
  const authorized = value.includes("A");
  const rating = Number(value.match(/[1-5]/)?.[0] ?? 0);
  function save(next: string) {
    fallback = next;
    try { sessionStorage.setItem(key, next); } catch { /* sessão em memória */ }
    window.dispatchEvent(new Event(event));
  }
  return {
    confirmed, authorized, rating, score: confirmed ? 65 : 62,
    confirm: () => save("C" + (authorized ? "A" : "")),
    review: (stars: number) => save("C" + stars + (authorized ? "A" : "")),
    toggle: () => save(authorized ? value.replace("A", "") : value + "A"),
    reset: () => save(""),
  };
}
