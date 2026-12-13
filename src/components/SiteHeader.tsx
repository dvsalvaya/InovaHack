import { demoMode } from "@/lib/demo-mode";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Gauge, Heart, LogOut, UserRound } from "lucide-react";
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
    <header className="site-header sticky top-0 z-30 border-b bg-card/95 backdrop-blur">
      <div className="site-bar">
        <Link to="/" aria-label="Confia, página inicial" className="brand font-display text-primary">confia<span className="text-highlight">.</span></Link>
        {!confirmation && <nav aria-label="Conta" className="flex shrink-0 items-center gap-2">
          <Link to="/" search={{ salvos: 1 }} aria-label="Favoritos" className="saved-link"><Heart size={21} /></Link>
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
          ) : ready ? <Button asChild size="sm"><Link to="/entrar" className="score-link">{demoMode && <Gauge />}{demoMode ? "Meu score" : "Entrar"}</Link></Button> : null}
        </nav>}
        {!confirmation && <nav aria-label="Navegação principal" className="desktop-nav">
          <Link to="/" activeOptions={{ exact: true, includeSearch: false }}>Serviços</Link>
          <Link to="/feed">Feed</Link>
          <Link to="/comunidade">Comunidade</Link>
          <Link to="/educacao">Educação</Link>
        </nav>}
      </div>
    </header>
  );
}
