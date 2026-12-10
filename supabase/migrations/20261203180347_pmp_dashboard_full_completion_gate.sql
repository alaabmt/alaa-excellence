CREATE OR REPLACE FUNCTION pmp_private.mock_completion_dashboard(p_items jsonb, p_answers jsonb, p_finished boolean)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE
 SET search_path TO ''
AS $function$
declare report jsonb; valid_count integer;
begin
 if not coalesce(p_finished,false) or jsonb_typeof(p_items) is distinct from 'array' or jsonb_typeof(p_answers) is distinct from 'object' then return null; end if;
 if jsonb_array_length(p_items)<>180 then return null; end if;
 select count(*) into valid_count from jsonb_array_elements(p_items) with ordinality t(v,i)
 where p_answers->(i::text) in ('0'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb)
 and v->'correct_index' in ('0'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb);
 if valid_count<>180 then return null; end if;
 with scored as (
   select case when v->>'domain' in ('1','2','3') then 'D'||(v->>'domain') else 'unknown' end d,
     v->'feedback'->'classification' c, v->'ar'->'feedback'->'classification' ar,
     (p_answers->(i::text)=v->'correct_index') as correct
   from jsonb_array_elements(p_items) with ordinality t(v,i)
 ), tagged as (
   select d,c,ar,correct,
     case when c->>'task_code' ~ ('^'||d||'-T[0-9]{2}$') and c->>'domain_code'=d and ar->>'task_code'=c->>'task_code' then c->>'task_code' end task
   from scored
 ), breakdown as (
   select x.level,d,x.parent,x.code,min(x.en) en,min(x.ar) ar,count(*) total,count(*) filter(where correct) correct
   from tagged cross join lateral (values
     ('domain',null::text,d,case d when 'D1' then 'People' when 'D2' then 'Process' when 'D3' then 'Business Environment' else 'Unclassified' end,case d when 'D1' then 'الأفراد' when 'D2' then 'العمليات' when 'D3' then 'بيئة الأعمال' else 'غير مصنف' end),
     ('task',d,task,c->>'task',ar->>'task'),
     ('enabler',task,case when c->>'enabler_fit'='direct' and c->>'enabler_code' ~ ('^'||task||'-E[0-9]{2}$') and ar->>'enabler_code'=c->>'enabler_code' then c->>'enabler_code' end,c->>'enabler',ar->>'enabler'),
     ('topic',task,case when task is not null and c->>'topic_code' like 'TOP-%' and ar->>'topic_code'=c->>'topic_code' then c->>'topic_code' end,c->>'topic',ar->>'topic')
   ) x(level,parent,code,en,ar)
   where x.code is not null
   group by x.level,d,x.parent,x.code
 )
 select jsonb_build_object('total',180,'correct',(select count(*) from scored where correct),'incorrect',(select count(*) from scored where not correct),
   'classified_tasks',(select count(*) from tagged where task is not null),
   'breakdown',coalesce((select jsonb_agg(jsonb_build_object('level',level,'domain_code',d,'parent',parent,'code',code,'en',en,'ar',ar,'total',total,'correct',correct) order by level,d,code) from breakdown),'[]'::jsonb))
 into report;
 return report;
end $function$;
revoke all on function pmp_private.mock_completion_dashboard(jsonb,jsonb,boolean) from public,anon,authenticated,service_role;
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
 if a.finished_at is not null and n=180 then
   dashboard:=pmp_private.mock_completion_dashboard(a.items,a.answers,true);
   if dashboard is not null then result:=result||jsonb_build_object('score',(dashboard->>'correct')::integer,'dashboard',dashboard); end if;
 end if;
 if item is not null then
   picked:=(a.answers->>k)::integer;
   result:=result||jsonb_build_object('position',p_position,'question',item->>'question','options',item->'options','selected',picked,'ar',jsonb_build_object('question',item->'ar'->'question','options',item->'ar'->'options'));
   if a.finished_at is not null or (a.mode='practice' and picked is not null) then result:=result||jsonb_build_object('correct_index',item->'correct_index','rationales',item->'rationales','lesson',item->>'lesson','feedback',item->'feedback','ar',item->'ar'); end if;
 end if;
 return result;
end $function$;
revoke execute on function public.pmp_mock_session(text,text,uuid,integer,integer,boolean) from public,anon;
grant execute on function public.pmp_mock_session(text,text,uuid,integer,integer,boolean) to authenticated;
