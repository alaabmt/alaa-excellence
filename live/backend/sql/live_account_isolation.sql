-- Apply before deploying the independent-account edge function.
BEGIN;
DO $$
BEGIN
 IF (SELECT count(*) FROM public.live_owner_accounts) <> 1 THEN
  RAISE EXCEPTION 'Expected exactly one administrator; refusing migration';
 END IF;
END $$;
ALTER TABLE public.live_presentations ADD COLUMN IF NOT EXISTS owner_user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL;
UPDATE public.live_presentations SET owner_user_id=(SELECT user_id FROM public.live_owner_accounts) WHERE owner_user_id IS NULL;
CREATE INDEX IF NOT EXISTS live_presentations_owner_user_id_idx ON public.live_presentations(owner_user_id);
-- No public grants. Null legacy or deleted-account rows are admin-only.
COMMIT;
