DROP POLICY "topics public read" ON public.community_topics;
CREATE POLICY "topics own read" ON public.community_topics FOR SELECT TO authenticated USING (author_id = (select auth.uid()));
DROP POLICY "replies public read" ON public.community_replies;
CREATE POLICY "replies own read" ON public.community_replies FOR SELECT TO authenticated USING (author_id = (select auth.uid()));
DROP POLICY "service photos visitor read" ON storage.objects;
DROP POLICY "service photos member read" ON storage.objects;
CREATE POLICY "service photos own read" ON storage.objects FOR SELECT TO authenticated USING (bucket_id = 'service-photos' AND (storage.foldername(name))[1] = (select auth.uid())::text);