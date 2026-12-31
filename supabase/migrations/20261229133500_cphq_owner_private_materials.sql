-- Preserve the existing course owner and bind delivery to the verified address at migration.
-- Both fields stay on the original server-only course row.
alter table public.cphq_lms_state
  add column if not exists owner_email text,
  add column if not exists supplements jsonb not null default '{}'::jsonb;
alter table public.cphq_lms_state enable row level security;
revoke all on public.cphq_lms_state from anon, authenticated, public;
update public.cphq_lms_state c set owner_email=lower(u.email) from auth.users u
 where c.course='cphq' and c.owner_id=u.id and u.email_confirmed_at is not null
 and u.deleted_at is null and (u.banned_until is null or u.banned_until<now()) and c.owner_email is null;
