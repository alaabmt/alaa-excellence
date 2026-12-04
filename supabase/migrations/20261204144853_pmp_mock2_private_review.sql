-- Read-only, owner-authorized Mock 2 draft review. No changes to learner routes.
create table pmp_private.mock2_reviewers (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table pmp_private.mock2_reviewers enable row level security;
revoke all on pmp_private.mock2_reviewers from public, anon, authenticated;

create function public.pmp_mock2_draft_review(p_position integer, p_choice integer default null)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare q public.pmp_questions%rowtype; result jsonb;
begin
  if auth.uid() is null or coalesce(auth.jwt()->>'is_anonymous','false')='true'
     or not exists(select 1 from pmp_private.mock2_reviewers r where r.user_id=auth.uid()) then
    return jsonb_build_object('error','review_access_required');
  end if;
  if p_position is null or p_position not between 1 and 27 or (p_choice is not null and p_choice not between 0 and 3) then
    return jsonb_build_object('error','invalid_review_request');
  end if;
  select * into q from public.pmp_questions
    where item_code='PMP-M02-Q'||lpad(p_position::text,3,'0')
      and status='draft' and audit->>'disposition'='HOLD'
      and audit->>'planned_mock_number'='2' and audit->>'planned_position'=p_position::text;
  if not found then return jsonb_build_object('error','draft_unavailable'); end if;
  result:=jsonb_build_object('position',p_position,'total',27,'question',q.stem,'options',to_jsonb(q.choices),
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
revoke all on function public.pmp_mock2_draft_review(integer,integer) from public, anon, authenticated;
grant execute on function public.pmp_mock2_draft_review(integer,integer) to authenticated;
-- Reviewer identity is provisioned privately after verification; never commit account IDs or content.
;
