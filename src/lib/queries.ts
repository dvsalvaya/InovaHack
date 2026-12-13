import { demoMode } from "@/lib/demo-mode";
import { demoProviders, demoReviews } from "./demo-data";
import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const providersQuery = () =>
  queryOptions({
    queryKey: ["providers"],
    queryFn: async () => {
      if (demoMode) return demoProviders;
      const { data, error } = await supabase
        .from("provider_cards")
        .select("*")
        .order("avg_rating", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });

export const profileQuery = (id: string) =>
  queryOptions({
    queryKey: ["profile", id],
    queryFn: async () => {
      if (demoMode) return demoProviders.find(p => p.id === id) ?? null;
      const { data, error } = await supabase
        .from("profiles")
        .select("id, display_name, avatar_url, profession_tags, neighborhood, city, bio, whatsapp, payment_methods, is_provider")
        .eq("id", id)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });

export const reviewsQuery = (providerId: string) =>
  queryOptions({
    queryKey: ["reviews", providerId],
    queryFn: async () => {
      if (demoMode) return demoReviews(providerId);
      const { data, error } = await supabase
        .from("reviews")
        .select("id, rating, comment, created_at, author_id, author:profiles!reviews_author_id_fkey(display_name)")
        .eq("provider_id", providerId)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });
