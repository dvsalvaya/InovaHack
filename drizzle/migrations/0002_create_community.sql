CREATE TABLE public.community_topics (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 author_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
 title text NOT NULL CHECK (char_length(btrim(title)) BETWEEN 5 AND 120),
 area text NOT NULL CHECK (char_length(btrim(area)) BETWEEN 2 AND 60),
 body text NOT NULL CHECK (char_length(btrim(body)) BETWEEN 10 AND 3000),
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX community_topics_author_idx ON public.community_topics(author_id);
CREATE INDEX community_topics_date_idx ON public.community_topics(created_at DESC, id DESC);
GRANT SELECT ON public.community_topics TO anon, authenticated;
GRANT INSERT, DELETE ON public.community_topics TO authenticated;
GRANT ALL ON public.community_topics TO service_role;
ALTER TABLE public.community_topics ENABLE ROW LEVEL SECURITY;
CREATE POLICY "topics public read" ON public.community_topics FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "topics own insert" ON public.community_topics FOR INSERT TO authenticated WITH CHECK (author_id = (select auth.uid()));
CREATE POLICY "topics own delete" ON public.community_topics FOR DELETE TO authenticated USING (author_id = (select auth.uid()));
CREATE TABLE public.community_replies (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 topic_id uuid NOT NULL REFERENCES public.community_topics(id) ON DELETE CASCADE,
 author_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
 body text NOT NULL CHECK (char_length(btrim(body)) BETWEEN 2 AND 3000),
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX community_replies_author_idx ON public.community_replies(author_id);
CREATE INDEX community_replies_topic_date_idx ON public.community_replies(topic_id, created_at, id);
GRANT SELECT ON public.community_replies TO anon, authenticated;
GRANT INSERT, DELETE ON public.community_replies TO authenticated;
GRANT ALL ON public.community_replies TO service_role;
ALTER TABLE public.community_replies ENABLE ROW LEVEL SECURITY;
CREATE POLICY "replies public read" ON public.community_replies FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "replies own insert" ON public.community_replies FOR INSERT TO authenticated WITH CHECK (author_id = (select auth.uid()));
CREATE POLICY "replies own delete" ON public.community_replies FOR DELETE TO authenticated USING (author_id = (select auth.uid()));