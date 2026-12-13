import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Stars({ value, size = 16, onChange }: { value: number; size?: number; onChange?: (v: number) => void }) {
  return (
    <div className="flex items-center gap-0.5" role={onChange ? "group" : "img"} aria-label={onChange ? "Escolha uma nota de 1 a 5" : `${Math.round(value)} de 5`}>
      {[1, 2, 3, 4, 5].map((n) => {
        const icon = (
          <Star
            style={{ width: size, height: size }}
            className={cn(n <= Math.round(value) ? "fill-highlight text-highlight" : "text-border")}
          />
        );
        return onChange ? (
          <button key={n} type="button" aria-label={`${n} estrela${n > 1 ? "s" : ""}`} aria-pressed={n === value} onClick={() => onChange(n)} className="grid size-11 place-items-center rounded-full hover:bg-secondary">
            {icon}
          </button>
        ) : (
          <span key={n}>{icon}</span>
        );
      })}
    </div>
  );
}
