# PMP knowledge article: Monte Carlo and schedule decisions
Status: candidate for 2026-12-05 publication; do not merge until all required gates pass. The planned date is not evidence of actual publication. If delayed, align registry, metadata, indexes and sitemap to first actual release date before merging.

Scope: standalone public bilingual article; no exam questions, answer data, user data, Supabase or access changes.

## Evidence pack (opened 2026-12-05)
- Hulett, D. T. (1996), PM Network 10(7), 25–32, https://www.pmi.org/learning/library/schedule-risk-analysis-simplified-10742 — network schedule, duration uncertainty, repeated simulation, convergence risk. Professional method paper; not a controlled effectiveness study.
- U.S. GAO, May 18, 2026, GAO-26-107863, https://files.gao.gov/reports/GAO-26-107863/index.html — section on credible schedules: FSM-Trio and FSM-FEMA had not conducted schedule risk analyses, had other schedule quality problems, and were assessed as unreliable. Official audit; does not estimate an effect of deploying Monte Carlo.
- Hulett, D. T. (2004), PMI Global Congress, https://www.pmi.org/learning/library/integrated-cost-schedule-project-risk-analysis-8407 — integration of schedule and cost uncertainty. Methodological example, not measured organizational gains.

## Original teaching model
Two necessary parallel paths, independent on-time indicators, no subsequent launch activity, day 20 fixed. Analytic probabilities 0.8*0.8=0.64, 0.95*0.8=0.76, 0.95*0.95=0.9025. The complement is 1-p. A 10,000-trial pseudorandom teaching run uses common draws: initialize unsigned 32-bit seed=20261205; for each draw, seed=(1664525*seed+1013904223) modulo 2^32; u=seed/2^32. Draw a,b in that order for each trial. Count (a<0.8 && b<0.8), (a<0.95 && b<0.8), (a<0.95 && b<0.95). Counts 6407, 7592, 9052, percentages 64.07, 75.92, 90.52. No real observations; input improvement assumptions are hypothetical; exact calculator separate from simulation. Cost/benefits of intervention not known. Independent arithmetic checks performed; no claim of calibrated model or 10x measured effect.

## Editorial and novice-comprehension gate (AI editorial review, not human learner study)
- Title PASS: explicit manager, method and completion decision.
- Introduction PASS: fictional platform manager; 20-day commitment, two necessary workstreams subject to delay; proposes risk-based comparison instead of one certain date.
- One-sentence summary PASS: يقدّر مدير مشروع افتراضي احتمال إطلاق منصته في الموعد باستخدام محاكاة مونت كارلو، ويقارن بدائل الحد من التأخير مع توضيح الافتراضات وحدود الدليل.
- Terminology PASS: method, activity-network schedule, independent outcomes, risk contingency and source agency explained in context.
- Figures/evidence PASS: computed and distinguished from observed GAO facts. No causal inference or claimed achieved benefit.
- Language review PASS for scoped author/editor pass; English reconstructed, numerics and references equivalent. Arabic vocalized speech text reviewed for the narrative; chart results narrated.
- Mobile/RTL/LTR: NOT VERIFIED until Playwright exact-head runs and render checks complete. 
- Insider critique (simulated project practitioner, not GAO or company representative): a risk register is not a probability model, resource dependencies matter, 95% assumptions need substantiation and cost assessment, no fixed threshold claimed as universal. Revisions incorporate these constraints.
- Article release dates, title metadata, links, SEO, voice controls, share box, source links and calculator: test before release. Existing approved generic author preview (1200×630) reused rather than invented case imagery. Actual voice pronunciation on end-user engines and native social app launches are not proven by synthetic browser tests; report separately and do not claim verification.
- No direct main commit. PR and exact-head checks required. Record actual published URL and commit only after deployment.
