ALTER TABLE public.profiles ADD COLUMN profession_tags text[] NOT NULL DEFAULT '{}'::text[];
UPDATE public.profiles SET profession_tags = ARRAY[btrim(profession)] WHERE profession IS NOT NULL AND btrim(profession) <> '';
CREATE OR REPLACE FUNCTION public.validate_profession_tags() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  IF EXISTS (SELECT 1 FROM unnest(NEW.profession_tags) AS tag WHERE tag IS NULL OR char_length(btrim(tag)) < 1 OR char_length(btrim(tag)) > 80) THEN
    RAISE EXCEPTION 'Cada tag de profissão deve ter entre 1 e 80 caracteres.' USING ERRCODE = '23514';
  END IF;
  SELECT COALESCE(array_agg(tag ORDER BY position), '{}'::text[]) INTO NEW.profession_tags
  FROM (SELECT DISTINCT ON (lower(btrim(value))) btrim(value) AS tag, ordinality AS position FROM unnest(NEW.profession_tags) WITH ORDINALITY AS tags(value, ordinality) ORDER BY lower(btrim(value)), ordinality) AS unique_tags;
  RETURN NEW;
END;
$$;
CREATE TRIGGER validate_profile_profession_tags BEFORE INSERT OR UPDATE OF profession_tags ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.validate_profession_tags();
COMMENT ON COLUMN public.profiles.profession IS 'DEPRECATED: replaced by profession_tags; retained for older app versions.';
CREATE OR REPLACE VIEW public.provider_cards WITH (security_invoker = true) AS
SELECT p.id, p.display_name, p.avatar_url, p.profession, p.neighborhood, p.city, p.bio, p.payment_methods, p.created_at,
COALESCE(round(avg(r.rating), 1), 0::numeric)::double precision AS avg_rating,
count(r.id)::integer AS review_count, p.profession_tags
FROM public.profiles p LEFT JOIN public.reviews r ON r.provider_id = p.id WHERE p.is_provider GROUP BY p.id;