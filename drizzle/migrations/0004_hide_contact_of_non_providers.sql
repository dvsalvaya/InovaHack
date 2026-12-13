CREATE OR REPLACE FUNCTION public.clear_non_provider_contact()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  IF NOT NEW.is_provider THEN NEW.whatsapp := NULL; END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER clear_non_provider_contact BEFORE INSERT OR UPDATE ON public.profiles
FOR EACH ROW EXECUTE FUNCTION public.clear_non_provider_contact();
UPDATE public.profiles SET whatsapp = NULL WHERE NOT is_provider AND whatsapp IS NOT NULL;