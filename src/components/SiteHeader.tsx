import { demoMode } from "@/lib/demo-mode";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Gauge, LogOut, UserRound } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useSessionUser } from "@/hooks/use-session";
import { profileQuery } from "@/lib/queries";
import { useOwnAvatarUrl } from "@/hooks/use-avatar-urls";
import { PersonAvatar } from "@/components/Avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function SiteHeader() {
  const { user, ready } = useSessionUser();
  const qc = useQueryClient();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const { data: profile } = useQuery({
    ...profileQuery(user?.id ?? ""),
    enabled: Boolean(user?.id),
  });

  async function signOut() {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    navigate({ to: "/", replace: true });
  }

  const name = profile?.display_name || user?.email?.split("@")[0] || "Minha conta";
  const avatarUrl = useOwnAvatarUrl(profile?.avatar_url);
  const confirmation = pathname.startsWith("/confirmar/");

  return (
    <header className="sticky top-0 z-30 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
        <Link to="/" aria-label="Confia, página inicial" className="font-display text-3xl font-extrabold text-primary">confia<span className="text-highlight">.</span></Link>
        {!confirmation && <nav aria-label="Conta" className="flex shrink-0 items-center gap-2">
          {ready && user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button type="button" aria-label={`Abrir menu da conta de ${name}`} className="rounded-full transition-transform hover:scale-[1.04] active:scale-95">
                  <PersonAvatar name={name} url={avatarUrl} size={40} />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" sideOffset={8} className="min-w-44 rounded-2xl p-1.5">
                <DropdownMenuItem asChild className="rounded-xl px-3 py-2.5"><Link to="/meu-perfil"><UserRound /> Meu perfil</Link></DropdownMenuItem>
                {profile?.is_provider && <DropdownMenuItem asChild className="rounded-xl px-3 py-2.5"><Link to="/meu-score"><Gauge /> Meu score</Link></DropdownMenuItem>}
                <DropdownMenuSeparator className="my-1" />
                <DropdownMenuItem className="rounded-xl px-3 py-2.5" onSelect={signOut}><LogOut /> Sair</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : ready ? <Button asChild size="sm"><Link to="/entrar">{demoMode ? "Meu score" : "Entrar"}</Link></Button> : null}
        </nav>}
      </div>
      {!confirmation && <nav aria-label="Navegação principal" className="mx-auto hidden max-w-5xl flex-wrap gap-1 px-4 pb-3 md:flex">
        <Link to="/feed" className="rounded-full px-3 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-accent" activeProps={{ className: "bg-primary text-primary-foreground hover:bg-primary" }}>Feed</Link>
        <Link to="/" activeOptions={{ exact: true }} className="rounded-full px-3 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-accent" activeProps={{ className: "bg-primary text-primary-foreground hover:bg-primary" }}>Serviços</Link>
        <Link to="/comunidade" className="rounded-full px-3 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-accent" activeProps={{ className: "bg-primary text-primary-foreground hover:bg-primary" }}>Comunidade</Link>
        <Link to="/educacao" className="rounded-full px-3 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-accent" activeProps={{ className: "bg-primary text-primary-foreground hover:bg-primary" }}>Educação</Link>
      </nav>}
    </header>
  );
}
