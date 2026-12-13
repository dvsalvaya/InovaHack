import { Badge } from "@/components/ui/badge";
import { getProfessionTags } from "@/lib/profession-tags";

export function ProfessionTags({ profile }: { profile: { profession_tags?: string[] | null; profession?: string | null } | null | undefined }) {
  const tags = getProfessionTags(profile);
  if (!tags.length) return null;
  return <div aria-label="Profissões" className="mt-2 flex min-w-0 flex-wrap gap-1.5">{tags.map((tag) => <Badge key={tag.toLocaleLowerCase("pt-BR")} variant="secondary" className="max-w-full whitespace-normal break-words">{tag}</Badge>)}</div>;
}