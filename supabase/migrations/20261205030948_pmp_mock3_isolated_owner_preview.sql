CREATE FUNCTION public.pmp_mock3_draft_review_v1(p_position integer, p_choice integer DEFAULT NULL::integer)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE q public.pmp_questions%rowtype; result jsonb; available integer;
BEGIN
  IF auth.uid() IS NULL OR coalesce(auth.jwt()->>'is_anonymous','false')='true'
     OR NOT EXISTS (SELECT 1 FROM pmp_private.mock2_reviewers r WHERE r.user_id=auth.uid()) THEN
    RETURN jsonb_build_object('error','review_access_required');
  END IF;
  IF p_position IS NULL OR p_position NOT BETWEEN 1 AND 180
     OR (p_choice IS NOT NULL AND p_choice NOT BETWEEN 0 AND 3) THEN
    RETURN jsonb_build_object('error','invalid_review_request');
  END IF;
  -- Match the private planned position, not the identifier suffix: case and standalone IDs differ.
  -- A missing or duplicate position stops the available contiguous prefix.
  SELECT coalesce(min(n) FILTER (WHERE (
    SELECT count(*) FROM public.pmp_questions x
    WHERE x.item_code LIKE 'PMP-M03-%' AND x.status='draft'
      AND x.audit->>'disposition'='HOLD' AND x.audit->>'planned_mock_number'='3'
      AND x.audit->>'planned_position'=n::text
  )<>1)-1,180) INTO available FROM generate_series(1,180) n;
  IF p_position>available THEN RETURN jsonb_build_object('error','draft_unavailable'); END IF;
  SELECT * INTO STRICT q FROM public.pmp_questions
    WHERE item_code LIKE 'PMP-M03-%' AND status='draft'
      AND audit->>'disposition'='HOLD' AND audit->>'planned_mock_number'='3'
      AND audit->>'planned_position'=p_position::text;
  result:=jsonb_build_object('position',p_position,'total',available,'target',180,
    'question',q.stem,'options',to_jsonb(q.choices),
    'ar',jsonb_build_object('question',q.audit->'ar'->'question','options',q.audit->'ar'->'options'));
  IF p_choice IS NOT NULL THEN
    result:=result||jsonb_build_object('selected',p_choice,'correct_index',q.correct_index,
      'rationales',to_jsonb(q.rationales),'lesson',q.lesson,'feedback',q.audit->'feedback',
      'visual_analysis',q.audit->'visual_analysis'->'en',
      'ar',(result->'ar')||jsonb_build_object('rationales',q.audit->'ar'->'rationales',
        'lesson',q.audit->'ar'->'lesson','feedback',q.audit->'ar'->'feedback',
        'visual_analysis',q.audit->'visual_analysis'->'ar'));
  END IF;
  RETURN result;
END
$function$;
REVOKE ALL ON FUNCTION public.pmp_mock3_draft_review_v1(integer,integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.pmp_mock3_draft_review_v1(integer,integer) TO authenticated;
COMMENT ON FUNCTION public.pmp_mock3_draft_review_v1(integer,integer) IS 'Owner-only Mock 3 HOLD draft review; same existing owner allowlist as Mock 2; no learner attempt writes.';
NOTIFY pgrst, 'reload schema';
