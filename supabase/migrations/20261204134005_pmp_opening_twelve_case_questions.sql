DO $order$
DECLARE d text; old_clause text := 'order by m.position)'; new_clause text := 'order by case when q.audit->''case_study''->>''case_id'' in (''PMP-CS-01'',''PMP-CS-02'',''PMP-CS-03'',''PMP-CS-09'') then 0 else 1 end, m.position)'; total integer; chosen integer;
BEGIN
 SELECT count(*),count(*) FILTER (WHERE q.audit->'case_study'->>'case_id' IN ('PMP-CS-01','PMP-CS-02','PMP-CS-03','PMP-CS-09')) INTO total,chosen FROM pmp_private.mock_items m JOIN public.pmp_questions q ON q.id=m.question_id AND q.status='published' WHERE m.mock_number=1;
 IF total<>180 OR chosen<>12 THEN RAISE EXCEPTION 'Unexpected bank or opening section size'; END IF;
 IF EXISTS(SELECT 1 FROM (SELECT q.audit->'case_study'->>'case_id' cid,count(*) n,count(DISTINCT q.audit->'case_study'->>'question_number') distinct_n,min((q.audit->'case_study'->>'question_number')::int) first_n,max((q.audit->'case_study'->>'question_number')::int) last_n,min((q.audit->'case_study'->>'question_count')::int) declared_min,max((q.audit->'case_study'->>'question_count')::int) declared_max FROM pmp_private.mock_items m JOIN public.pmp_questions q ON q.id=m.question_id AND q.status='published' WHERE m.mock_number=1 AND q.audit->'case_study'->>'case_id' IN ('PMP-CS-01','PMP-CS-02','PMP-CS-03','PMP-CS-09') GROUP BY 1) s WHERE n<>distinct_n OR first_n<>1 OR last_n<>n OR declared_min<>n OR declared_max<>n) THEN RAISE EXCEPTION 'Incomplete case group'; END IF;
 SELECT pg_get_functiondef('public.pmp_mock_session(text,text,uuid,integer,integer,boolean)'::regprocedure) INTO d;
 IF position(new_clause in d)>0 THEN RETURN; END IF;
 IF (length(d)-length(replace(d,old_clause,'')))/length(old_clause)<>1 THEN RAISE EXCEPTION 'Unexpected session function; review required'; END IF;
 EXECUTE replace(d,old_clause,new_clause);
END $order$;
