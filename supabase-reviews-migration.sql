ALTER TABLE public.deals
  ADD COLUMN IF NOT EXISTS review jsonb;

ALTER TABLE public.services
  ADD COLUMN IF NOT EXISTS reviews_count integer;

UPDATE public.services
SET reviews_count = COALESCE(reviews_count, reviews, 0)
WHERE reviews_count IS NULL;

ALTER TABLE public.services
  ALTER COLUMN reviews_count SET DEFAULT 0,
  ALTER COLUMN reviews_count SET NOT NULL;
