import { Eye, Scissors, Flower2, Palette, Paintbrush, Sparkles } from "lucide-react";
import { demoProviders } from "@/lib/demo-data";
const cards = [
  [Eye, "Extensão de cílios", "bg-[#472442] text-[#ffd4ec]"],
  [Scissors, "Corte infantil", "bg-[#133b47] text-[#a5efdc]"],
  [Flower2, "Penteados para noivas", "bg-[#78304b] text-[#ffe2c4]"],
  [Paintbrush, "Nail art", "bg-[#512574] text-[#ffdcfb]"],
  [Palette, "Mechas e cor", "bg-[#753519] text-[#ffe3a7]"],
  [Sparkles, "Automaquiagem", "bg-[#34306f] text-[#ffe1b4]"],
] as const;
export function DemoBanner({ id }: { id: string }) {
  const index = demoProviders.findIndex((person) => person.id === id);
  const card = cards[index - 8];
  if (!card) return null;
  const [Icon, title, theme] = card;
  return (
    <div
      aria-hidden="true"
      className={
        "relative isolate flex h-full w-full items-center justify-center gap-3 overflow-hidden px-4 py-9 " +
        theme
      }
    >
      <div className="absolute -bottom-24 -left-12 -z-10 size-56 rounded-full border-[30px] border-current opacity-10" />
      <div className="absolute -right-12 -top-20 -z-10 size-48 rounded-full border-[20px] border-current opacity-10" />
      <Icon className="size-10 shrink-0" strokeWidth={1.4} />
      <div>
        <p className="text-xs font-medium uppercase tracking-widest">
          {demoProviders[index]?.neighborhood}
        </p>
        <p className="max-w-44 text-xl font-bold leading-tight">{title}</p>
      </div>
    </div>
  );
}
