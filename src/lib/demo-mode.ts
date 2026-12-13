// A apresentação não cria sessão nem escreve no Supabase.
export const demoMode = import.meta.env.MODE === "demo" ||
  (!import.meta.env["VITE_SUPABASE_URL"] && !import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"]);
