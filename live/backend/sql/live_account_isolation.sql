-- Apply once before enabling independent accounts. Never reassign post-migration content.
BEGIN;
DO $$
BEGIN
 IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema='public' AND table_name='live_presentations' AND column_name='owner_user_id') THEN
  IF (SELECT count(*) FROM public.live_owner_accounts) <> 1 THEN
   RAISE EXCEPTION 'Expected exactly one legacy owner; refusing migration';
  END IF;
  ALTER TABLE public.live_presentations ADD COLUMN owner_user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL;
  UPDATE public.live_presentations SET owner_user_id=(SELECT user_id FROM public.live_owner_accounts);
 END IF;
END $$;
CREATE INDEX IF NOT EXISTS live_presentations_owner_user_id_idx ON public.live_presentations(owner_user_id);
-- No public grants. Null rows (e.g. deleted account) are inaccessible to all application accounts.
-- The legacy allowlist is used only to assign existing presentations during migration.
COMMIT;
