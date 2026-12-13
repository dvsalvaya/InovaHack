import { useState } from "react";
import { X } from "lucide-react";
import { SUGGESTED_PROFESSIONS, professionTagSchema, uniqueProfessionTags } from "@/lib/profession-tags";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export function ProfessionTagEditor({ value, onChange }: { value: string[]; onChange: (tags: string[]) => void }) {
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const add = () => {
    const parsed = professionTagSchema.safeParse(draft);
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Tag inválida."); return; }
    onChange(uniqueProfessionTags([...value, parsed.data]));
    setDraft(""); setError("");
  };
  return <fieldset className="min-w-0 space-y-3">
    <legend className="text-sm font-medium">Profissões</legend>
    <p className="text-sm text-muted-foreground">Selecione uma ou várias profissões. Você também pode adicionar outras.</p>
    <div className="flex flex-wrap gap-2">{SUGGESTED_PROFESSIONS.map((tag) => {
      const selected = value.some((item) => item.toLocaleLowerCase("pt-BR") === tag.toLocaleLowerCase("pt-BR"));
      return <button key={tag} type="button" aria-pressed={selected} onClick={() => onChange(selected ? value.filter((item) => item.toLocaleLowerCase("pt-BR") !== tag.toLocaleLowerCase("pt-BR")) : [...value, tag])} className={cn("rounded-full border px-4 py-2 text-sm font-medium", selected ? "border-primary bg-primary text-primary-foreground" : "bg-background hover:bg-accent")}>{tag}</button>;
    })}</div>
    <div className="space-y-2"><Label htmlFor="custom-profession">Outra profissão</Label><div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2"><Input id="custom-profession" placeholder="Ex.: Designer de sobrancelhas" maxLength={80} value={draft} onChange={(e) => { setDraft(e.target.value); setError(""); }} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); add(); } }} /><Button type="button" variant="secondary" onClick={add}>Adicionar</Button></div>{error && <p role="alert" className="text-sm text-destructive">{error}</p>}</div>
    {value.length > 0 && <div aria-label="Profissões selecionadas" className="flex flex-wrap gap-2">{value.map((tag) => <button key={tag} type="button" aria-label={`Remover profissão ${tag}`} onClick={() => onChange(value.filter((item) => item !== tag))} className="flex max-w-full items-center gap-2 rounded-full bg-secondary px-3 py-2 text-sm font-medium"><span className="min-w-0 break-words text-left">{tag}</span><X aria-hidden="true" className="size-3.5 shrink-0" /></button>)}</div>}
  </fieldset>;
}