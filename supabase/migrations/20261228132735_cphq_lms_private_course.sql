-- Single CPHQ course. The Edge Function is the sole reader and writer.
-- Revision metadata and the published projection change in a single CAS write.
create table public.cphq_lms_state (
  course text primary key check (course = 'cphq'),
  owner_id uuid references auth.users(id) on delete set null,
  version integer not null default 1 check (version > 0),
  outline jsonb not null check (jsonb_typeof(outline->'modules') = 'array'),
  assets jsonb not null default '{}'::jsonb check (jsonb_typeof(assets) = 'object'),
  released jsonb not null default '[]'::jsonb check (jsonb_typeof(released) = 'array'),
  updated_at timestamptz not null default now()
);
alter table public.cphq_lms_state enable row level security;
revoke all on public.cphq_lms_state from public, anon, authenticated, service_role;
grant select, update(version,outline,assets,released,updated_at) on public.cphq_lms_state to service_role;

-- Only structural placeholders, no topics, media, questions, scores or users.
do $seed$
declare
  modules jsonb := '[]';
  items jsonb;
begin
  for m in 1..7 loop
    items := '[]';
    for i in 1..8 loop
      items := items || jsonb_build_array(jsonb_build_object(
        'id', 'i'||replace(gen_random_uuid()::text,'-',''),
        'kind', case when i <= 6 then 'video' when i = 7 then 'reading' else 'quiz' end));
    end loop;
    modules := modules || jsonb_build_array(jsonb_build_object(
      'id','m'||replace(gen_random_uuid()::text,'-',''), 'title','', 'items', items));
  end loop;
  insert into public.cphq_lms_state(course,outline)
  values ('cphq',jsonb_build_object('v',1,'modules',modules));
end
$seed$;

-- No public object policies. Upload and playback use per-object signed URLs.
insert into storage.buckets(id, name, public, file_size_limit, allowed_mime_types)
values ('cphq-lms-private','cphq-lms-private',false,52428800,
        array['video/mp4','video/webm','application/pdf']::text[]);
