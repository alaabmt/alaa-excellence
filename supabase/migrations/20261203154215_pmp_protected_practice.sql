-- Independent PMP bank. No question content or credentials in Git.
create schema pmp_private;
revoke all on schema pmp_private from public, anon, authenticated;
create table public.pmp_questions (
 id bigint generated always as identity primary key,
 item_code text not null unique, version integer not null default 1 check(version>0),
 domain_number integer not null check(domain_number between 1 and 3),
 task_label text not null check(length(trim(task_label))>0),
 stem text not null check(length(trim(stem))>0),
 choices text[] not null check(cardinality(choices)=4 and array_position(choices,null) is null and array_position(choices,'') is null),
 correct_index integer not null check(correct_index between 0 and 3),
 rationales text[] not null check(cardinality(rationales)=4 and array_position(rationales,null) is null and array_position(rationales,'') is null),
 lesson text not null check(length(trim(lesson))>0),
 source_note text not null check(length(trim(source_note))>0),
 audit jsonb not null default '{}'::jsonb,
 status text not null default 'draft' check(status in ('draft','published','withdrawn')),
 created_at timestamptz not null default now(),
 check(status<>'published' or (coalesce(audit->>'disposition','')='PASS' and coalesce(audit->>'score','') ~ '^(9[0-9]|100)$'))
);
create unique index pmp_stem_unique on public.pmp_questions(lower(regexp_replace(trim(stem),'\s+',' ','g')));
create table public.pmp_attempts (
 id bigint generated always as identity primary key,
 user_id uuid references auth.users(id) on delete cascade,
 guest_token_hash text check(guest_token_hash ~ '^[0-9a-f]{64}$'),
 question_id bigint not null references public.pmp_questions(id),
 selected_index integer check(selected_index between 0 and 3),
 created_at timestamptz not null default now(),
 practice_day date generated always as ((created_at at time zone 'UTC')::date) stored,
 constraint pmp_one_identity check ((user_id is not null)::integer + (guest_token_hash is not null)::integer = 1)
);
create unique index pmp_user_question_day on public.pmp_attempts(user_id, practice_day, question_id) where user_id is not null;
create unique index pmp_guest_question_day on public.pmp_attempts(guest_token_hash, practice_day, question_id) where guest_token_hash is not null;
create unique index pmp_user_pending_day on public.pmp_attempts(user_id, practice_day) where user_id is not null and selected_index is null;
create unique index pmp_guest_pending_day on public.pmp_attempts(guest_token_hash, practice_day) where guest_token_hash is not null and selected_index is null;
create index if not exists pmp_published_domain on public.pmp_questions(domain_number,id) where status='published';
create index if not exists pmp_attempt_question on public.pmp_attempts(question_id);
alter table public.pmp_questions enable row level security;
alter table public.pmp_attempts enable row level security;
revoke all on public.pmp_questions,public.pmp_attempts from public,anon,authenticated;
create or replace function pmp_private.identity_ok(p_user uuid,p_digest text) returns boolean
language sql immutable set search_path='' as $$
 select (p_user is not null and p_digest is null) or
 (p_user is null and p_digest is not null and p_digest ~ '^[0-9a-f]{64}$');
$$;

create or replace function pmp_private.next_question(p_user uuid,p_digest text,p_domain integer) returns jsonb
language plpgsql set search_path='' as $$
declare q public.pmp_questions%rowtype; a public.pmp_attempts%rowtype;
 n integer; cap integer := case when p_user is null then 5 else 20 end;
 today date := (now() at time zone 'UTC')::date;
begin
 if not pmp_private.identity_ok(p_user,p_digest) then return jsonb_build_object('error','invalid_identity'); end if;
 if p_domain is null or p_domain not between 1 and 3 then return jsonb_build_object('error','invalid_domain'); end if;
 perform pg_advisory_xact_lock(hashtextextended('pmp:'||coalesce(p_user::text,p_digest),0));
 select count(*) into n from public.pmp_attempts where practice_day=today
 and (user_id=p_user or guest_token_hash=p_digest);
 -- Resume the one pending delivery, even if the browser changes domains or reloads.
 select * into a from public.pmp_attempts where practice_day=today and selected_index is null
 and (user_id=p_user or guest_token_hash=p_digest) limit 1;
 if found then
   select * into q from public.pmp_questions where id=a.question_id and status='published';
   if not found then return jsonb_build_object('error','question_unavailable'); end if;
 else
   if n>=cap then return jsonb_build_object('error','daily_limit','remaining',0); end if;
   select * into q from public.pmp_questions x where domain_number=p_domain and status='published'
   and not exists(select 1 from public.pmp_attempts y where y.question_id=x.id and y.practice_day=today and (y.user_id=p_user or y.guest_token_hash=p_digest))
   order by random() limit 1;
   if not found then return jsonb_build_object('error','domain_completed_today','remaining',cap-n); end if;
   insert into public.pmp_attempts(user_id,guest_token_hash,question_id) values(p_user,p_digest,q.id) returning * into a;
   n:=n+1;
 end if;
 return jsonb_build_object('id',q.id,'attempt_id',a.id,'domain',q.domain_number,'task',q.task_label,
 'question',q.stem,'options',q.choices,'remaining',greatest(cap-n,0),'limit',cap,'reset_at',(today+1)::timestamp at time zone 'UTC');
end $$;

create or replace function pmp_private.submit_answer(p_user uuid,p_digest text,p_question_id bigint,p_selected_index integer) returns jsonb
language plpgsql set search_path='' as $$
declare q public.pmp_questions%rowtype; a public.pmp_attempts%rowtype; n integer; replay boolean;
 cap integer := case when p_user is null then 5 else 20 end; today date := (now() at time zone 'UTC')::date;
begin
 if not pmp_private.identity_ok(p_user,p_digest) then return jsonb_build_object('error','invalid_identity'); end if;
 if p_selected_index is null or p_selected_index not between 0 and 3 or p_question_id is null then return jsonb_build_object('error','invalid_choice'); end if;
 perform pg_advisory_xact_lock(hashtextextended('pmp:'||coalesce(p_user::text,p_digest),0));
 select * into a from public.pmp_attempts where question_id=p_question_id and practice_day=today
 and (user_id=p_user or guest_token_hash=p_digest) for update;
 if not found then return jsonb_build_object('error','question_not_delivered'); end if;
 if a.selected_index is not null and a.selected_index<>p_selected_index then return jsonb_build_object('error','already_answered'); end if;
 select * into q from public.pmp_questions where id=p_question_id and status='published';
 if not found then return jsonb_build_object('error','question_unavailable'); end if;
 replay:=a.selected_index is not null;
 if not replay then update public.pmp_attempts set selected_index=p_selected_index where id=a.id; end if;
 select count(*) into n from public.pmp_attempts where practice_day=today and (user_id=p_user or guest_token_hash=p_digest);
 return jsonb_build_object('correct_index',q.correct_index,'rationales',q.rationales,'lesson',q.lesson,
 'is_correct',q.correct_index=p_selected_index,'selected_index',p_selected_index,'remaining',greatest(cap-n,0),'replayed',replay);
end $$;

create or replace function pmp_private.practice_status(p_user uuid,p_digest text) returns jsonb
language plpgsql set search_path='' as $$
declare n integer; answered integer; cap integer := case when p_user is null then 5 else 20 end;
 today date := (now() at time zone 'UTC')::date; domains jsonb;
begin
 if not pmp_private.identity_ok(p_user,p_digest) then return jsonb_build_object('error','invalid_identity'); end if;
 select count(*),count(selected_index) into n,answered from public.pmp_attempts where practice_day=today and (user_id=p_user or guest_token_hash=p_digest);
 select jsonb_agg(t order by domain) into domains from (
 select d as domain,count(q.id) as published,count(q.id) filter(where a.id is null) as available
 from generate_series(1,3) d left join public.pmp_questions q on q.domain_number=d and q.status='published'
 left join public.pmp_attempts a on a.question_id=q.id and a.practice_day=today and (a.user_id=p_user or a.guest_token_hash=p_digest)
 group by d) t;
 return jsonb_build_object('limit',cap,'remaining',greatest(cap-n,0),'delivered',n,'answered',answered,'domains',domains,'reset_at',(today+1)::timestamp at time zone 'UTC');
end $$;

-- The existing public RPC signatures remain compatible. Only these checked wrappers
-- can enter the private implementation. Anonymous Supabase users are not registered learners.
create or replace function public.pmp_next_registered(p_domain integer) returns jsonb language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or coalesce((auth.jwt()->>'is_anonymous')::boolean,false) then return jsonb_build_object('error','login_required'); end if;
 return pmp_private.next_question(auth.uid(),null,p_domain);
end $$;
create or replace function public.pmp_submit_registered(p_question_id bigint,p_selected_index integer) returns jsonb language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or coalesce((auth.jwt()->>'is_anonymous')::boolean,false) then return jsonb_build_object('error','login_required'); end if;
 return pmp_private.submit_answer(auth.uid(),null,p_question_id,p_selected_index);
end $$;
create or replace function public.pmp_status_registered() returns jsonb language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or coalesce((auth.jwt()->>'is_anonymous')::boolean,false) then return jsonb_build_object('error','login_required'); end if;
 return pmp_private.practice_status(auth.uid(),null);
end $$;
create or replace function public.pmp_guest_next(p_digest text,p_domain integer) returns jsonb language sql security definer set search_path='' as $$ select pmp_private.next_question(null,p_digest,p_domain) $$;
create or replace function public.pmp_guest_submit(p_digest text,p_question_id bigint,p_selected_index integer) returns jsonb language sql security definer set search_path='' as $$ select pmp_private.submit_answer(null,p_digest,p_question_id,p_selected_index) $$;
create or replace function public.pmp_guest_status(p_digest text) returns jsonb language sql security definer set search_path='' as $$ select pmp_private.practice_status(null,p_digest) $$;
create or replace function public.pmp_daily_count() returns bigint language sql security definer set search_path='' as $$
 select count(*) from public.pmp_attempts where user_id=auth.uid() and practice_day=(now() at time zone 'UTC')::date
$$;
revoke all on all functions in schema pmp_private from public,anon,authenticated;
revoke all on function public.pmp_guest_next(text,integer),public.pmp_guest_submit(text,bigint,integer),public.pmp_guest_status(text) from public,anon,authenticated;
grant execute on function public.pmp_guest_next(text,integer),public.pmp_guest_submit(text,bigint,integer),public.pmp_guest_status(text) to service_role;
revoke all on function public.pmp_daily_count(),public.pmp_next_registered(integer),public.pmp_submit_registered(bigint,integer),public.pmp_status_registered() from public,anon;
grant execute on function public.pmp_daily_count(),public.pmp_next_registered(integer),public.pmp_submit_registered(bigint,integer),public.pmp_status_registered() to authenticated;
