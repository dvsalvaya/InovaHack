DROP POLICY IF EXISTS "profiles public read" ON public.profiles;
CREATE POLICY "profiles listed read" ON public.profiles FOR SELECT TO anon, authenticated
USING (
  is_provider
  OR id = (SELECT auth.uid())
  OR EXISTS (SELECT 1 FROM public.reviews r WHERE r.author_id = profiles.id)
);