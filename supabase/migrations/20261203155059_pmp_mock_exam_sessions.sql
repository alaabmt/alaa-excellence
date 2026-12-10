
-- PMP Mock Exam 1: private membership, immutable attempt snapshots, server-side timer.
create table pmp_private.mock_items (
 mock_number integer not null default 1 check(mock_number=1),
 position integer not null check(position between 1 and 180),
 question_id bigint not null references public.pmp_questions(id),
 primary key(mock_number,position), unique(mock_number,question_id)
);
create table pmp_private.mock_attempts (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 mode text not null check(mode in ('practice','exam')),
 items jsonb not null,
 answers jsonb not null default '{}'::jsonb,
 flags jsonb not null default '{}'::jsonb,
 started_at timestamptz not null default now(),
 deadline timestamptz,
 finished_at timestamptz
);
create unique index pmp_one_active_mock_mode on pmp_private.mock_attempts(user_id,mode) where finished_at is null;
alter table pmp_private.mock_items enable row level security;
alter table pmp_private.mock_attempts enable row level security;
revoke all on pmp_private.mock_items,pmp_private.mock_attempts from public,anon,authenticated;
create function public.pmp_mock_catalog() returns jsonb language sql stable security definer set search_path='' as $$
 select jsonb_build_object('target',180,'minutes',240,'available',count(*),'preview',count(*) filter(where m.position<=5))
 from pmp_private.mock_items m join public.pmp_questions q on q.id=m.question_id and q.status='published' where m.mock_number=1
$$;
create function public.pmp_mock_preview(p_position integer,p_choice integer default null) returns jsonb language plpgsql security definer set search_path='' as $$
declare q public.pmp_questions%rowtype;
begin
 if p_position is null or p_position not between 1 and 5 or (p_choice is not null and p_choice not between 0 and 3) then return jsonb_build_object('error','invalid_request'); end if;
 select x.* into q from pmp_private.mock_items m join public.pmp_questions x on x.id=m.question_id and x.status='published' where m.mock_number=1 and m.position=p_position;
 if not found then return jsonb_build_object('error','not_available'); end if;
 return jsonb_build_object('position',p_position,'question',q.stem,'options',q.choices) ||
 case when p_choice is null then '{}'::jsonb else jsonb_build_object('selected',p_choice,'correct_index',q.correct_index,'rationales',q.rationales,'lesson',q.lesson) end;
end $$;
create function public.pmp_mock_session(p_action text,p_mode text default null,p_attempt uuid default null,p_position integer default null,p_choice integer default null,p_flag boolean default null) returns jsonb language plpgsql security definer set search_path='' as $$
declare u uuid:=auth.uid(); a pmp_private.mock_attempts%rowtype; items_new jsonb; item jsonb; k text; n integer; score integer; result jsonb; picked integer;
begin
 if u is null or coalesce((auth.jwt()->>'is_anonymous')::boolean,false) then return jsonb_build_object('error','login_required'); end if;
 if p_action not in ('start','state','question','answer','flag','finish') or p_action is null then return jsonb_build_object('error','invalid_request'); end if;
 perform pg_advisory_xact_lock(hashtextextended('pmp-mock:'||u::text,0));
 if p_action='start' then
   if p_mode is null or p_mode not in ('practice','exam') then return jsonb_build_object('error','invalid_request'); end if;
   update pmp_private.mock_attempts set finished_at=now() where user_id=u and mode=p_mode and finished_at is null and deadline<=now();
   select * into a from pmp_private.mock_attempts where user_id=u and mode=p_mode and finished_at is null;
   if not found then
     select jsonb_agg(jsonb_build_object('question',q.stem,'options',q.choices,'correct_index',q.correct_index,'rationales',q.rationales,'lesson',q.lesson,'domain',q.domain_number,'code',q.item_code,'version',q.version) order by m.position)
       into items_new from pmp_private.mock_items m join public.pmp_questions q on q.id=m.question_id and q.status='published' where m.mock_number=1;
     n:=coalesce(jsonb_array_length(items_new),0);
     if n=0 or (p_mode='exam' and n<>180) then return jsonb_build_object('error','not_ready','available',n); end if;
     insert into pmp_private.mock_attempts(user_id,mode,items,deadline) values(u,p_mode,items_new,case when p_mode='exam' then now()+interval '240 minutes' else null end) returning * into a;
   end if;
 else
   select * into a from pmp_private.mock_attempts where id=p_attempt and user_id=u for update;
   if not found then return jsonb_build_object('error','not_found'); end if;
 end if;
 n:=jsonb_array_length(a.items);
 if a.finished_at is null and a.deadline<=now() then update pmp_private.mock_attempts set finished_at=now() where id=a.id returning * into a; end if;
 if p_action in ('question','answer','flag') then
   if p_position is null or p_position not between 1 and n then return jsonb_build_object('error','invalid_request'); end if;
   k:=p_position::text; item:=a.items->(p_position-1);
   if p_action='answer' then
     if p_choice is null or p_choice not between 0 and 3 then return jsonb_build_object('error','invalid_request'); end if;
     if a.finished_at is null and (a.mode='exam' or not (a.answers ? k)) then
       update pmp_private.mock_attempts set answers=jsonb_set(answers,array[k],to_jsonb(p_choice)) where id=a.id returning * into a;
     end if;
   elsif p_action='flag' and a.finished_at is null then
     if p_flag is null then return jsonb_build_object('error','invalid_request'); end if;
     update pmp_private.mock_attempts set flags=case when p_flag then jsonb_set(flags,array[k],'true'::jsonb) else flags-k end where id=a.id returning * into a;
   end if;
 elsif p_action='finish' and a.finished_at is null then
   update pmp_private.mock_attempts set finished_at=now() where id=a.id returning * into a;
 end if;
 result:=jsonb_build_object('id',a.id,'mode',a.mode,'total',n,'answers',a.answers,'flags',a.flags,'deadline',a.deadline,'finished',a.finished_at is not null,'server_now',now());
 if a.finished_at is not null then
   select count(*) into score from jsonb_array_elements(a.items) with ordinality t(v,i) where (a.answers->>(i::text))::integer=(v->>'correct_index')::integer;
   result:=result||jsonb_build_object('score',score);
 end if;
 if item is not null then
   picked:=(a.answers->>k)::integer;
   result:=result||jsonb_build_object('position',p_position,'question',item->>'question','options',item->'options','selected',picked);
   if a.finished_at is not null or (a.mode='practice' and picked is not null) then result:=result||jsonb_build_object('correct_index',item->'correct_index','rationales',item->'rationales','lesson',item->>'lesson'); end if;
 end if;
 return result;
end $$;
revoke all on function public.pmp_mock_catalog(),public.pmp_mock_preview(integer,integer),public.pmp_mock_session(text,text,uuid,integer,integer,boolean) from public,anon,authenticated;
grant execute on function public.pmp_mock_catalog(),public.pmp_mock_preview(integer,integer) to anon,authenticated;
grant execute on function public.pmp_mock_session(text,text,uuid,integer,integer,boolean) to authenticated;
-- Retire old domain-quota API, preventing guest access outside the five fixed samples.
revoke execute on function public.pmp_guest_next(text,integer),public.pmp_guest_submit(text,bigint,integer),public.pmp_guest_status(text) from service_role;
revoke execute on function public.pmp_next_registered(integer),public.pmp_submit_registered(bigint,integer),public.pmp_status_registered(),public.pmp_daily_count() from authenticated;

