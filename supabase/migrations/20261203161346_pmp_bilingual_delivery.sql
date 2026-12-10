create or replace function public.pmp_mock_preview(p_position integer,p_choice integer default null) returns jsonb language plpgsql security definer set search_path='' as $$
declare q public.pmp_questions%rowtype;
begin
 if p_position is null or p_position not between 1 and 5 or (p_choice is not null and p_choice not between 0 and 3) then return jsonb_build_object('error','invalid_request'); end if;
 select x.* into q from pmp_private.mock_items m join public.pmp_questions x on x.id=m.question_id and x.status='published' where m.mock_number=1 and m.position=p_position;
 if not found then return jsonb_build_object('error','not_available'); end if;
 return jsonb_build_object('position',p_position,'question',q.stem,'options',q.choices,'ar',jsonb_build_object('question',q.audit->'ar'->'question','options',q.audit->'ar'->'options')) ||
 case when p_choice is null then '{}'::jsonb else jsonb_build_object('selected',p_choice,'correct_index',q.correct_index,'rationales',q.rationales,'lesson',q.lesson,'feedback',q.audit->'feedback','ar',q.audit->'ar') end;
end $$;
create or replace function public.pmp_mock_session(p_action text,p_mode text default null,p_attempt uuid default null,p_position integer default null,p_choice integer default null,p_flag boolean default null) returns jsonb language plpgsql security definer set search_path='' as $$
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
     select jsonb_agg(jsonb_build_object('question',q.stem,'options',q.choices,'correct_index',q.correct_index,'rationales',q.rationales,'lesson',q.lesson,'domain',q.domain_number,'code',q.item_code,'version',q.version,'feedback',q.audit->'feedback','ar',q.audit->'ar') order by m.position)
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
   result:=result||jsonb_build_object('position',p_position,'question',item->>'question','options',item->'options','selected',picked,'ar',jsonb_build_object('question',item->'ar'->'question','options',item->'ar'->'options'));
   if a.finished_at is not null or (a.mode='practice' and picked is not null) then result:=result||jsonb_build_object('correct_index',item->'correct_index','rationales',item->'rationales','lesson',item->>'lesson','feedback',item->'feedback','ar',item->'ar'); end if;
 end if;
 return result;
end $$;

-- Existing snapshots receive translation only when the original version and question match.
