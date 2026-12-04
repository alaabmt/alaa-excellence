-- Owner-only dynamic preview; v1 retained for compatibility with cached clients.
create function public.pmp_mock2_draft_review_v2(p_position integer, p_choice integer default null)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare q public.pmp_questions%rowtype; result jsonb; available integer;
begin
  if auth.uid() is null or coalesce(auth.jwt()->>'is_anonymous','false')='true'
     or not exists(select 1 from pmp_private.mock2_reviewers r where r.user_id=auth.uid()) then
    return jsonb_build_object('error','review_access_required');
  end if;
  if p_position is null or p_position not between 1 and 180 or (p_choice is not null and p_choice not between 0 and 3) then
    return jsonb_build_object('error','invalid_review_request');
  end if;
  -- Contiguous prefix only: a missing/held-out position must not expose later records.
  select coalesce(min(n) filter(where not exists(
    select 1 from public.pmp_questions x
    where x.item_code='PMP-M02-Q'||lpad(n::text,3,'0')
      and x.status='draft' and x.audit->>'disposition'='HOLD'
      and x.audit->>'planned_mock_number'='2' and x.audit->>'planned_position'=n::text
  ))-1,180) into available from generate_series(1,180) n;
  if p_position>available then return jsonb_build_object('error','draft_unavailable'); end if;
  select * into q from public.pmp_questions
    where item_code='PMP-M02-Q'||lpad(p_position::text,3,'0')
      and status='draft' and audit->>'disposition'='HOLD'
      and audit->>'planned_mock_number'='2' and audit->>'planned_position'=p_position::text;
  if not found then return jsonb_build_object('error','draft_unavailable'); end if;
  result:=jsonb_build_object('position',p_position,'total',available,'target',180,'question',q.stem,'options',to_jsonb(q.choices),
    'ar',jsonb_build_object('question',q.audit->'ar'->'question','options',q.audit->'ar'->'options'));
  if p_choice is not null then
    result:=result||jsonb_build_object('selected',p_choice,'correct_index',q.correct_index,
      'rationales',to_jsonb(q.rationales),'lesson',q.lesson,'feedback',q.audit->'feedback',
      'visual_analysis',q.audit->'visual_analysis'->'en',
      'ar',(result->'ar')||jsonb_build_object('rationales',q.audit->'ar'->'rationales','lesson',q.audit->'ar'->'lesson',
        'feedback',q.audit->'ar'->'feedback','visual_analysis',q.audit->'visual_analysis'->'ar'));
  end if;
  return result;
end $$;
revoke all on function public.pmp_mock2_draft_review_v2(integer,integer) from public, anon, authenticated;
grant execute on function public.pmp_mock2_draft_review_v2(integer,integer) to authenticated;
-- Reviewer identity is provisioned privately after verification; never commit account IDs or content.
;
