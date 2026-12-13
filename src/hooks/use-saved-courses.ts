import { useSessionUser } from "./use-session";
import { useFavorites } from "./use-favorites";

export function useSavedCourses() {
  const { user, ready } = useSessionUser();
  const favorites = useFavorites("courses:" + (user?.id ?? "visitante"));
  return { ...favorites, ready };
}
