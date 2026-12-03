begin;
create table public.fmea_reader_feedback (
 id uuid primary key default gen_random_uuid(),
 created_at timestamptz not null default now(),
 article_id text not null check (article_id in ('article-preventive-engineering-fmea-afmea-fta','article-preventive-engineering-ai-human-hybrid-fmea','article-preventive-engineering-mcdm-fmea-risk-prioritization')),
 locale text not null check (locale in ('ar','en')),
 message text not null check (char_length(btrim(message)) between 3 and 2000),
 reply_email text check (reply_email is null or (char_length(reply_email) between 3 and 254 and reply_email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$')),
 client_bucket text not null check (client_bucket ~ '^[0-9a-f]{64}$'),
 moderation_status text not null default 'pending' check (moderation_status in ('pending','approved','rejected'))
);
alter table public.fmea_reader_feedback enable row level security;
revoke all on table public.fmea_reader_feedback from public, anon, authenticated;
grant select, insert on table public.fmea_reader_feedback to service_role;
create index fmea_reader_feedback_created_idx on public.fmea_reader_feedback (created_at);
create index fmea_reader_feedback_bucket_created_idx on public.fmea_reader_feedback (client_bucket,created_at);
create function public.fmea_submit_reader_feedback(p_article_id text,p_locale text,p_message text,p_reply_email text,p_bucket text)
returns uuid language plpgsql security invoker set search_path='' as $$
declare new_id uuid;
begin
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext('fmea_reader_feedback_rate_limit'));
 if (select count(*) from public.fmea_reader_feedback where created_at >= now()-interval '1 hour')>=100 then raise exception 'FMEA_RATE_LIMIT' using errcode='P0001'; end if;
 if (select count(*) from public.fmea_reader_feedback where client_bucket=p_bucket and created_at >= now()-interval '1 hour')>=5 then raise exception 'FMEA_RATE_LIMIT' using errcode='P0001'; end if;
 insert into public.fmea_reader_feedback(article_id,locale,message,reply_email,client_bucket) values(p_article_id,p_locale,btrim(p_message),nullif(btrim(p_reply_email),''),p_bucket) returning id into new_id;
 return new_id;
end;
$$;
revoke all on function public.fmea_submit_reader_feedback(text,text,text,text,text) from public, anon, authenticated;
grant execute on function public.fmea_submit_reader_feedback(text,text,text,text,text) to service_role;
commit;
