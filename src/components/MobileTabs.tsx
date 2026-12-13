import { Link, useRouterState } from "@tanstack/react-router";
import { BookOpen, Images, MessagesSquare, Search } from "lucide-react";

const tabs = [
  { to: "/", label: "Serviços", icon: Search, exact: true },
  { to: "/feed", label: "Feed", icon: Images },
  { to: "/comunidade", label: "Comunidade", icon: MessagesSquare },
  { to: "/educacao", label: "Educação", icon: BookOpen },
] as const;

export function MobileTabs() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  if (pathname.startsWith("/confirmar/")) return null;

  return (
    <nav aria-label="Navegação principal" className="fixed inset-x-0 bottom-0 z-40 border-t bg-card pb-[env(safe-area-inset-bottom)] md:hidden">
      <div className="grid grid-cols-4">
        {tabs.map(({ to, label, icon: Icon, ...options }) => (
          <Link
            key={to}
            to={to}
            activeOptions={{ includeSearch: false, exact: "exact" in options ? options.exact : false }}
            className="flex min-h-16 min-w-0 flex-col items-center justify-center gap-1 border-b-[3px] border-transparent px-1 text-[11px] font-semibold text-muted-foreground"
            activeProps={{ className: "border-primary text-primary" }}
          >
            <Icon className="size-5" aria-hidden="true" />
            <span className="max-w-full truncate">{label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
