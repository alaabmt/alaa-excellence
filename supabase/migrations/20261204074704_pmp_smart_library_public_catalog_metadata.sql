CREATE OR REPLACE FUNCTION public.pmp_mock_catalog()
 RETURNS jsonb
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
 WITH counts AS (
   SELECT m.mock_number, count(*) AS available, count(*) FILTER (WHERE m.position<=5) AS preview
   FROM pmp_private.mock_items m JOIN public.pmp_questions q ON q.id=m.question_id AND q.status='published'
   WHERE m.mock_number BETWEEN 1 AND 5
   GROUP BY m.mock_number
 ), library AS (
   SELECT n AS number, 180 AS target, 240 AS minutes,
          coalesce(c.available,0) AS available, coalesce(c.preview,0) AS preview,
          (n=1) AS launch_supported
   FROM generate_series(1,5) AS g(n) LEFT JOIN counts c ON c.mock_number=n
 )
 SELECT jsonb_build_object('target',180,'minutes',240,
    'available',(SELECT available FROM library WHERE number=1),
    'preview',(SELECT preview FROM library WHERE number=1),
    'exams',(SELECT jsonb_agg(to_jsonb(l) ORDER BY number) FROM library l))
$function$;
