import { useEffect, useState } from "react";
import { toast } from "sonner";

export function useFavorites(owner: string) {
  const key = "confia:favorites:" + owner;
  const [saved, setSaved] = useState<string[]>([]);
  useEffect(() => {
    try {
      const ids: unknown = JSON.parse(localStorage.getItem(key) || "[]");
      setSaved(Array.isArray(ids) ? ids.filter(id => typeof id === "string") : []);
    } catch { setSaved([]); }
  }, [key]);
  function toggle(id: string) {
    const removing = saved.includes(id);
    const next = removing ? saved.filter(item => item !== id) : [...saved, id];
    try {
      localStorage.setItem(key, JSON.stringify(next));
      setSaved(next);
      toast.success(removing ? "Removido dos favoritos" : "Salvo nos favoritos deste navegador");
    } catch { toast.error("Não foi possível salvar neste navegador."); }
  }
  return { saved, toggle };
}
