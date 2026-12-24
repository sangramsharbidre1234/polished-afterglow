ALTER TABLE public.contact_submissions ADD COLUMN IF NOT EXISTS subject text NOT NULL DEFAULT '';
GRANT ALL ON public.contact_submissions TO service_role;