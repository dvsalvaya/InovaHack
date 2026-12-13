import { demoMode } from "@/lib/demo-mode";
import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async ({ location }) => {
    if (demoMode) throw redirect({ to: "/entrar" });
    const { data } = await supabase.auth.getUser();
    if (!data.user) throw redirect({ to: "/entrar", search: { voltar: location.pathname } });
    return { userId: data.user.id };
  },
  component: () => <Outlet />,
});
