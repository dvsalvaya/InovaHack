CREATE TABLE public.service_posts (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 author_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
 photo_path text NOT NULL,
 caption text NOT NULL DEFAULT '',
 created_at timestamptz NOT NULL DEFAULT now(),
 CONSTRAINT service_posts_caption_length CHECK (char_length(caption) <= 1000),
 CONSTRAINT service_posts_own_photo CHECK (photo_path ~ ('^' || author_id::text || '/[0-9a-f-]{36}\.(jpg|png|webp)$')),
 CONSTRAINT service_posts_photo_unique UNIQUE (photo_path)
);
CREATE INDEX service_posts_author_created_idx ON public.service_posts(author_id, created_at DESC);
CREATE INDEX service_posts_created_idx ON public.service_posts(created_at DESC, id DESC);
GRANT SELECT ON public.service_posts TO anon;
GRANT SELECT, INSERT, DELETE ON public.service_posts TO authenticated;
GRANT ALL ON public.service_posts TO service_role;
ALTER TABLE public.service_posts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "service posts public read" ON public.service_posts FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "service posts provider insert" ON public.service_posts FOR INSERT TO authenticated WITH CHECK (author_id = (select auth.uid()) AND author_id IN (SELECT id FROM public.profiles WHERE is_provider));
CREATE POLICY "service posts own delete" ON public.service_posts FOR DELETE TO authenticated USING (author_id = (select auth.uid()));
CREATE POLICY "service photos visitor read" ON storage.objects FOR SELECT TO anon USING (bucket_id = 'service-photos' AND name IN (SELECT photo_path FROM public.service_posts));
CREATE POLICY "service photos member read" ON storage.objects FOR SELECT TO authenticated USING (bucket_id = 'service-photos' AND ((storage.foldername(name))[1] = (select auth.uid())::text OR name IN (SELECT photo_path FROM public.service_posts)));
CREATE POLICY "service photos provider upload" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'service-photos' AND (storage.foldername(name))[1] = (select auth.uid())::text AND (select auth.uid()) IN (SELECT id FROM public.profiles WHERE is_provider));
CREATE POLICY "service photos own delete" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'service-photos' AND (storage.foldername(name))[1] = (select auth.uid())::text);