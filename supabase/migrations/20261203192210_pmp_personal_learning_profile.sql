CREATE OR REPLACE FUNCTION pmp_private.mock_history_summary(p_items jsonb, p_answers jsonb, p_finished boolean)
 RETURNS jsonb
 LANGUAGE sql
 STABLE
 SET search_path TO ''
AS $function$
 with counts as (
 select count(*)::integer total,count(*) filter(where p_answers->i::text in ('0'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb))::integer answered,
 count(*) filter(where v->'correct_index' in ('0'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb))::integer valid_keys,
 count(*) filter(where p_answers->i::text=v->'correct_index')::integer correct
 from jsonb_array_elements(p_items) with ordinality t(v,i)
 )
 select jsonb_build_object('total',total,'answered',answered,'eligible',coalesce(p_finished,false) and total=180 and answered=180 and valid_keys=180)
 || case when coalesce(p_finished,false) and total=180 and answered=180 and valid_keys=180 then jsonb_build_object('correct',correct) else '{}'::jsonb end from counts
$function$;
revoke all on function pmp_private.mock_history_summary(jsonb,jsonb,boolean) from public,anon,authenticated,service_role;
CREATE OR REPLACE FUNCTION public.pmp_mock_profile(p_mode text DEFAULT 'exam'::text, p_offset integer DEFAULT 0, p_attempt uuid DEFAULT NULL::uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare u uuid:=auth.uid(); history jsonb; stats jsonb; selected pmp_private.mock_attempts%rowtype; detail jsonb; summary jsonb; dashboard jsonb; selected_id uuid;
begin
 if u is null or coalesce((auth.jwt()->>'is_anonymous')::boolean,false) then return jsonb_build_object('error','login_required'); end if;
 if p_mode is null or p_mode not in ('exam','practice') or p_offset is null or p_offset<0 or p_offset>1000000 then return jsonb_build_object('error','invalid_request'); end if;
 -- No caller-supplied user id. Every row and selected attempt must belong to auth.uid().
 if p_attempt is not null and not exists(select 1 from pmp_private.mock_attempts a where a.id=p_attempt and a.user_id=u and a.mode=p_mode) then return jsonb_build_object('error','not_found'); end if;
 with own as materialized (
 select a.id,a.started_at,a.finished_at,a.deadline,
 pmp_private.mock_history_summary(a.items,a.answers,a.finished_at is not null) s
 from pmp_private.mock_attempts a where a.user_id=u and a.mode=p_mode
 ), complete as (
 select id,finished_at,started_at,(s->>'correct')::integer correct from own where (s->>'eligible')::boolean
 ), page as (
 select id,started_at,finished_at,deadline,s from own order by started_at desc,id desc offset p_offset limit 20
 )
 select
 coalesce((select jsonb_agg(jsonb_build_object('id',id,'started_at',started_at,'finished_at',finished_at,'state',case when finished_at is not null or (deadline is not null and deadline<=now()) then 'ended' else 'active' end)||s order by started_at desc,id desc) from page),'[]'::jsonb),
 jsonb_build_object('attempts',(select count(*) from own),'completed',(select count(*) from complete),'best_correct',(select max(correct) from complete),'first_correct',(select correct from complete order by coalesce(finished_at,started_at),id limit 1),'latest_correct',(select correct from complete order by coalesce(finished_at,started_at) desc,id desc limit 1),'trend',coalesce((select jsonb_agg(jsonb_build_object('id',id,'correct',correct,'date',coalesce(finished_at,started_at)) order by coalesce(finished_at,started_at),id) from (select * from complete order by coalesce(finished_at,started_at) desc,id desc limit 20) recent),'[]'::jsonb)),
 (select id from complete order by coalesce(finished_at,started_at) desc,id desc limit 1)
 into history,stats,selected_id;
 selected_id:=coalesce(p_attempt,selected_id);
 if selected_id is not null then
 select * into selected from pmp_private.mock_attempts a where a.id=selected_id and a.user_id=u and a.mode=p_mode;
 if found then
 summary:=pmp_private.mock_history_summary(selected.items,selected.answers,selected.finished_at is not null);
 detail:=jsonb_build_object('id',selected.id,'started_at',selected.started_at,'finished_at',selected.finished_at,'state',case when selected.finished_at is not null or (selected.deadline is not null and selected.deadline<=now()) then 'ended' else 'active' end)||summary;
 if (summary->>'eligible')::boolean then
 dashboard:=pmp_private.mock_completion_dashboard(selected.items,selected.answers,true);
 if dashboard is not null then detail:=detail||jsonb_build_object('dashboard',dashboard); end if;
 end if;
 end if;
 end if;
 return jsonb_build_object('mode',p_mode,'offset',p_offset,'limit',20,'stats',stats,'history',history,'selected',detail);
end $function$;
revoke all on function public.pmp_mock_profile(text,integer,uuid) from public,anon,authenticated,service_role;
grant execute on function public.pmp_mock_profile(text,integer,uuid) to authenticated;
