-- Additive practice-only aggregate, using the owned immutable attempt snapshot.
-- No new RPC, grants, tables, keys, or changes to exam/finish behavior.
-- Fail closed if any deployed function changed since this candidate was reviewed.
DO $guard$
BEGIN
 IF md5(pg_get_functiondef('public.pmp_mock2_session(text,text,uuid,integer,integer,boolean)'::regprocedure)) IS DISTINCT FROM 'e851e935c2f51188dfef5ca4b4766709' THEN RAISE EXCEPTION 'RPC baseline changed: pmp_mock2_session'; END IF;
 IF md5(pg_get_functiondef('public.pmp_mock3_session(text,text,uuid,integer,integer,boolean)'::regprocedure)) IS DISTINCT FROM '714fab8e893e81daa3042363579a31ca' THEN RAISE EXCEPTION 'RPC baseline changed: pmp_mock3_session'; END IF;
 IF md5(pg_get_functiondef('public.pmp_mock_session(text,text,uuid,integer,integer,boolean)'::regprocedure)) IS DISTINCT FROM '3afa92efcfd0f971eb1418a7e57139f0' THEN RAISE EXCEPTION 'RPC baseline changed: pmp_mock_session'; END IF;
END $guard$;

CREATE OR REPLACE FUNCTION public.pmp_mock2_session(p_action text, p_mode text DEFAULT NULL::text, p_attempt uuid DEFAULT NULL::uuid, p_position integer DEFAULT NULL::integer, p_choice integer DEFAULT NULL::integer, p_flag boolean DEFAULT NULL::boolean)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare u uuid:=auth.uid(); a pmp_private.mock2_attempts%rowtype; items_new jsonb; item jsonb; k text; n integer; dashboard jsonb; result jsonb; picked integer;
begin
 if u is null or coalesce((auth.jwt()->>'is_anonymous')::boolean,false) then return jsonb_build_object('error','login_required'); end if;
 if p_action not in ('start','state','question','answer','flag','finish') or p_action is null then return jsonb_build_object('error','invalid_request'); end if;
 perform pg_advisory_xact_lock(hashtextextended('pmp-mock2:'||u::text,0));
 if p_action='start' then
   if p_mode is null or p_mode not in ('practice','exam') then return jsonb_build_object('error','invalid_request'); end if;
   update pmp_private.mock2_attempts set finished_at=now() where user_id=u and mode=p_mode and finished_at is null and deadline<=now();
   select * into a from pmp_private.mock2_attempts where user_id=u and mode=p_mode and finished_at is null;
   if not found then
     select jsonb_agg(jsonb_build_object('question',q.stem,'options',q.choices,'correct_index',q.correct_index,'rationales',q.rationales,'lesson',q.lesson,'domain',q.domain_number,'code',q.item_code,'version',q.version,'feedback',q.audit->'feedback','ar',q.audit->'ar') order by m.position)
       into items_new from pmp_private.mock_items m join public.pmp_questions q on q.id=m.question_id and q.status='published' where m.mock_number=2;
     n:=coalesce(jsonb_array_length(items_new),0);
     if n=0 or (p_mode='exam' and n<>180) then return jsonb_build_object('error','not_ready','available',n); end if;
     insert into pmp_private.mock2_attempts(user_id,mode,items,deadline) values(u,p_mode,items_new,case when p_mode='exam' then now()+interval '240 minutes' else null end) returning * into a;
   end if;
 else
   select * into a from pmp_private.mock2_attempts where id=p_attempt and user_id=u for update;
   if not found then return jsonb_build_object('error','not_found'); end if;
 end if;
 n:=jsonb_array_length(a.items);
 if a.finished_at is null and a.deadline<=now() then update pmp_private.mock2_attempts set finished_at=now() where id=a.id returning * into a; end if;
 if p_action in ('question','answer','flag') then
   if p_position is null or p_position not between 1 and n then return jsonb_build_object('error','invalid_request'); end if;
   k:=p_position::text; item:=a.items->(p_position-1);
   if p_action='answer' then
     if p_choice is null or p_choice not between 0 and 3 then return jsonb_build_object('error','invalid_request'); end if;
     if a.finished_at is null and (a.mode='exam' or not (a.answers ? k)) then
       update pmp_private.mock2_attempts set answers=jsonb_set(answers,array[k],to_jsonb(p_choice)) where id=a.id returning * into a;
     end if;
   elsif p_action='flag' and a.finished_at is null then
     if p_flag is null then return jsonb_build_object('error','invalid_request'); end if;
     update pmp_private.mock2_attempts set flags=case when p_flag then jsonb_set(flags,array[k],'true'::jsonb) else flags-k end where id=a.id returning * into a;
   end if;
 elsif p_action='finish' and a.finished_at is null then
   update pmp_private.mock2_attempts set finished_at=now() where id=a.id returning * into a;
 end if;
 result:=jsonb_build_object('id',a.id,'mode',a.mode,'total',n,'answers',a.answers,'flags',a.flags,'deadline',a.deadline,'finished',a.finished_at is not null,'server_now',now());
 -- Practice only: aggregate already-answered snapshot items; never return keys or per-position correctness here.
 if a.mode='practice' and a.finished_at is null then
   select jsonb_build_object('answered',count(*) filter(where a.answers->i::text in ('0'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb)),
      'correct',count(*) filter(where a.answers->i::text in ('0'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb) and a.answers->i::text=v->'correct_index'),
      'incorrect',count(*) filter(where a.answers->i::text in ('0'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb) and v->'correct_index' in ('0'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb) and a.answers->i::text is distinct from v->'correct_index'))
   into dashboard from jsonb_array_elements(a.items) with ordinality t(v,i);
   result:=result||jsonb_build_object('practice_summary',dashboard);
 end if;
 if a.finished_at is not null and n=180 then
   dashboard:=pmp_private.mock_completion_dashboard(a.items,a.answers,true);
   if dashboard is not null then result:=result||jsonb_build_object('score',(dashboard->>'correct')::integer,'dashboard',dashboard); end if;
 end if;
 if a.finished_at is not null then
   select jsonb_build_object('answered',count(*) filter(where a.answers->i::text in ('0'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb)),
      'unanswered',n-count(*) filter(where a.answers->i::text in ('0'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb)),
      'correct',count(*) filter(where a.answers->i::text in ('0'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb) and a.answers->i::text=v->'correct_index'),
      'incorrect',count(*) filter(where a.answers->i::text in ('0'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb) and a.answers->i::text is distinct from v->'correct_index'))
   into dashboard from jsonb_array_elements(a.items) with ordinality t(v,i);
   result:=result||jsonb_build_object('review_summary',dashboard);
 end if;
 if item is not null then
   -- A finished attempt never exposes an unanswered item's content or key.
   if a.finished_at is not null and not coalesce(a.answers->k in ('0'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb),false) then
     return result||jsonb_build_object('position',p_position,'selected',null,'review_locked',true);
   end if;
   picked:=(a.answers->>k)::integer;
   result:=result||jsonb_build_object('position',p_position,'question',item->>'question','options',item->'options','selected',picked,'ar',jsonb_build_object('question',item->'ar'->'question','options',item->'ar'->'options'));
   if picked between 0 and 3 and (a.finished_at is not null or a.mode='practice') then result:=result||jsonb_build_object('correct_index',item->'correct_index','rationales',item->'rationales','lesson',item->>'lesson','feedback',item->'feedback','ar',item->'ar'); end if;
 end if;
 return result;
end $function$
;

CREATE OR REPLACE FUNCTION public.pmp_mock3_session(p_action text, p_mode text DEFAULT NULL::text, p_attempt uuid DEFAULT NULL::uuid, p_position integer DEFAULT NULL::integer, p_choice integer DEFAULT NULL::integer, p_flag boolean DEFAULT NULL::boolean)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare u uuid:=auth.uid(); a pmp_private.mock3_attempts%rowtype; items_new jsonb; item jsonb; k text; n integer; dashboard jsonb; result jsonb; picked integer;
begin
 if u is null or coalesce((auth.jwt()->>'is_anonymous')::boolean,false) then return jsonb_build_object('error','login_required'); end if;
 if p_action not in ('start','state','question','answer','flag','finish') or p_action is null then return jsonb_build_object('error','invalid_request'); end if;
 perform pg_advisory_xact_lock(hashtextextended('pmp-mock3:'||u::text,0));
 if p_action='start' then
   if p_mode is null or p_mode not in ('practice','exam') then return jsonb_build_object('error','invalid_request'); end if;
   update pmp_private.mock3_attempts set finished_at=now() where user_id=u and mode=p_mode and finished_at is null and deadline<=now();
   select * into a from pmp_private.mock3_attempts where user_id=u and mode=p_mode and finished_at is null;
   if not found then
     select jsonb_agg(jsonb_build_object('question',q.stem,'options',q.choices,'correct_index',q.correct_index,'rationales',q.rationales,'lesson',q.lesson,'domain',q.domain_number,'code',q.item_code,'version',q.version,'feedback',q.audit->'feedback','ar',q.audit->'ar') order by m.position)
       into items_new from pmp_private.mock_items m join public.pmp_questions q on q.id=m.question_id and q.status='published' where m.mock_number=3;
     n:=coalesce(jsonb_array_length(items_new),0);
     if n=0 or (p_mode='exam' and n<>180) then return jsonb_build_object('error','not_ready','available',n); end if;
     insert into pmp_private.mock3_attempts(user_id,mode,items,deadline) values(u,p_mode,items_new,case when p_mode='exam' then now()+interval '240 minutes' else null end) returning * into a;
   end if;
 else
   select * into a from pmp_private.mock3_attempts where id=p_attempt and user_id=u for update;
   if not found then return jsonb_build_object('error','not_found'); end if;
 end if;
 n:=jsonb_array_length(a.items);
 if a.finished_at is null and a.deadline<=now() then update pmp_private.mock3_attempts set finished_at=now() where id=a.id returning * into a; end if;
 if p_action in ('question','answer','flag') then
   if p_position is null or p_position not between 1 and n then return jsonb_build_object('error','invalid_request'); end if;
   k:=p_position::text; item:=a.items->(p_position-1);
   if p_action='answer' then
     if p_choice is null or p_choice not between 0 and 3 then return jsonb_build_object('error','invalid_request'); end if;
     if a.finished_at is null and (a.mode='exam' or not (a.answers ? k)) then
       update pmp_private.mock3_attempts set answers=jsonb_set(answers,array[k],to_jsonb(p_choice)) where id=a.id returning * into a;
     end if;
   elsif p_action='flag' and a.finished_at is null then
     if p_flag is null then return jsonb_build_object('error','invalid_request'); end if;
     update pmp_private.mock3_attempts set flags=case when p_flag then jsonb_set(flags,array[k],'true'::jsonb) else flags-k end where id=a.id returning * into a;
   end if;
 elsif p_action='finish' and a.finished_at is null then
   update pmp_private.mock3_attempts set finished_at=now() where id=a.id returning * into a;
 end if;
 result:=jsonb_build_object('id',a.id,'mode',a.mode,'total',n,'answers',a.answers,'flags',a.flags,'deadline',a.deadline,'finished',a.finished_at is not null,'server_now',now());
 -- Practice only: aggregate already-answered snapshot items; never return keys or per-position correctness here.
 if a.mode='practice' and a.finished_at is null then
   select jsonb_build_object('answered',count(*) filter(where a.answers->i::text in ('0'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb)),
      'correct',count(*) filter(where a.answers->i::text in ('0'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb) and a.answers->i::text=v->'correct_index'),
      'incorrect',count(*) filter(where a.answers->i::text in ('0'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb) and v->'correct_index' in ('0'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb) and a.answers->i::text is distinct from v->'correct_index'))
   into dashboard from jsonb_array_elements(a.items) with ordinality t(v,i);
   result:=result||jsonb_build_object('practice_summary',dashboard);
 end if;
 if a.finished_at is not null and n=180 then
   dashboard:=pmp_private.mock_completion_dashboard(a.items,a.answers,true);
   if dashboard is not null then result:=result||jsonb_build_object('score',(dashboard->>'correct')::integer,'dashboard',dashboard); end if;
 end if;
 if a.finished_at is not null then
   select jsonb_build_object('answered',count(*) filter(where a.answers->i::text in ('0'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb)),
      'unanswered',n-count(*) filter(where a.answers->i::text in ('0'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb)),
      'correct',count(*) filter(where a.answers->i::text in ('0'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb) and a.answers->i::text=v->'correct_index'),
      'incorrect',count(*) filter(where a.answers->i::text in ('0'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb) and a.answers->i::text is distinct from v->'correct_index'))
   into dashboard from jsonb_array_elements(a.items) with ordinality t(v,i);
   result:=result||jsonb_build_object('review_summary',dashboard);
 end if;
 if item is not null then
   -- A finished attempt never exposes an unanswered item's content or key.
   if a.finished_at is not null and not coalesce(a.answers->k in ('0'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb),false) then
     return result||jsonb_build_object('position',p_position,'selected',null,'review_locked',true);
   end if;
   picked:=(a.answers->>k)::integer;
   result:=result||jsonb_build_object('position',p_position,'question',item->>'question','options',item->'options','selected',picked,'ar',jsonb_build_object('question',item->'ar'->'question','options',item->'ar'->'options'));
   if picked between 0 and 3 and (a.finished_at is not null or a.mode='practice') then result:=result||jsonb_build_object('correct_index',item->'correct_index','rationales',item->'rationales','lesson',item->>'lesson','feedback',item->'feedback','ar',item->'ar'); end if;
 end if;
 return result;
end $function$
;

CREATE OR REPLACE FUNCTION public.pmp_mock_session(p_action text, p_mode text DEFAULT NULL::text, p_attempt uuid DEFAULT NULL::uuid, p_position integer DEFAULT NULL::integer, p_choice integer DEFAULT NULL::integer, p_flag boolean DEFAULT NULL::boolean)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare u uuid:=auth.uid(); a pmp_private.mock_attempts%rowtype; items_new jsonb; item jsonb; k text; n integer; dashboard jsonb; result jsonb; picked integer;
begin
 if u is null or coalesce((auth.jwt()->>'is_anonymous')::boolean,false) then return jsonb_build_object('error','login_required'); end if;
 if p_action not in ('start','state','question','answer','flag','finish') or p_action is null then return jsonb_build_object('error','invalid_request'); end if;
 perform pg_advisory_xact_lock(hashtextextended('pmp-mock:'||u::text,0));
 if p_action='start' then
   if p_mode is null or p_mode not in ('practice','exam') then return jsonb_build_object('error','invalid_request'); end if;
   update pmp_private.mock_attempts set finished_at=now() where user_id=u and mode=p_mode and finished_at is null and deadline<=now();
   select * into a from pmp_private.mock_attempts where user_id=u and mode=p_mode and finished_at is null;
   if not found then
     select jsonb_agg(jsonb_build_object('question',q.stem,'options',q.choices,'correct_index',q.correct_index,'rationales',q.rationales,'lesson',q.lesson,'domain',q.domain_number,'code',q.item_code,'version',q.version,'feedback',q.audit->'feedback','ar',q.audit->'ar') order by case when q.audit->'case_study'->>'case_id' in ('PMP-CS-01','PMP-CS-02','PMP-CS-03','PMP-CS-09') then 0 else 1 end, m.position)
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
 -- Practice only: aggregate already-answered snapshot items; never return keys or per-position correctness here.
 if a.mode='practice' and a.finished_at is null then
   select jsonb_build_object('answered',count(*) filter(where a.answers->i::text in ('0'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb)),
      'correct',count(*) filter(where a.answers->i::text in ('0'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb) and a.answers->i::text=v->'correct_index'),
      'incorrect',count(*) filter(where a.answers->i::text in ('0'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb) and v->'correct_index' in ('0'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb) and a.answers->i::text is distinct from v->'correct_index'))
   into dashboard from jsonb_array_elements(a.items) with ordinality t(v,i);
   result:=result||jsonb_build_object('practice_summary',dashboard);
 end if;
 if a.finished_at is not null and n=180 then
   dashboard:=pmp_private.mock_completion_dashboard(a.items,a.answers,true);
   if dashboard is not null then result:=result||jsonb_build_object('score',(dashboard->>'correct')::integer,'dashboard',dashboard); end if;
 end if;
 if a.finished_at is not null then
   select jsonb_build_object('answered',count(*) filter(where a.answers->i::text in ('0'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb)),
      'unanswered',n-count(*) filter(where a.answers->i::text in ('0'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb)),
      'correct',count(*) filter(where a.answers->i::text in ('0'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb) and a.answers->i::text=v->'correct_index'),
      'incorrect',count(*) filter(where a.answers->i::text in ('0'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb) and a.answers->i::text is distinct from v->'correct_index'))
   into dashboard from jsonb_array_elements(a.items) with ordinality t(v,i);
   result:=result||jsonb_build_object('review_summary',dashboard);
 end if;
 if item is not null then
   -- A finished attempt never exposes an unanswered item's content or key.
   if a.finished_at is not null and not coalesce(a.answers->k in ('0'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb),false) then
     return result||jsonb_build_object('position',p_position,'selected',null,'review_locked',true);
   end if;
   picked:=(a.answers->>k)::integer;
   result:=result||jsonb_build_object('position',p_position,'question',item->>'question','options',item->'options','selected',picked,'ar',jsonb_build_object('question',item->'ar'->'question','options',item->'ar'->'options'));
   if picked between 0 and 3 and (a.finished_at is not null or a.mode='practice') then result:=result||jsonb_build_object('correct_index',item->'correct_index','rationales',item->'rationales','lesson',item->>'lesson','feedback',item->'feedback','ar',item->'ar'); end if;
 end if;
 return result;
end $function$
;
