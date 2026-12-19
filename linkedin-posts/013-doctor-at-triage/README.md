# LinkedIn Post 013 — طبيب عند فرز المرضى / A doctor at emergency department triage

**Format:** LinkedIn document (carousel), 8 slides, 1080×1350, two separate posts: Arabic (`carousel-ar.pdf`) and English (`carousel-en.pdf`). The English version is written as original English, not a translation.
**Website article:** https://tamayuz10x.com/article-oe-evidence-doctor-at-triage.html and https://tamayuz10x.com/en/article-oe-evidence-doctor-at-triage.html (PR #343, squash merge 8e0b9e7, live 2026-12-07).
**Editorial review:** article, slides and captions reviewed with the owner's `arabic-editorial-reviewer` and `english-editorial-reviewer` agents; all BLOCK/FIX findings fixed before delivery (final: Arabic OVERALL PASS after 4 rounds, English OVERALL PASS after 3 rounds).
**Status:** Approved by the owner on 2026-12-07 (article and both posts). COMPLETE. Article live 7 Dec; Arabic and English posts published 7 Dec.

| File | Purpose |
|---|---|
| `carousel-ar.pdf`, `carousel-en.pdf` | Upload as LinkedIn Documents |
| `post-text-ar.md`, `post-text-en.md` | Captions (end with the article link) |
| `build.py` → `slides-ar.html`, `slides-en.html` + `slides.css` | Editable source (edit `build.py`, run it, then `NODE_PATH=/opt/node-tools/node_modules node render.js "$PWD" ar,en`) |
| `preview/` | PNG of each slide |

## Evidence pack

Checked on 7 Dec 2026 against the PubMed abstracts (efetch); DOIs checked with Crossref.

| Claim | Source |
|---|---|
| Academic adult ED; 6 weeks; in each 2-week block 7 days randomized to a triage liaison physician (11 am–8 pm) and 7 to control; groups similar | [1] Methods, Results |
| LOS 4:57 → 4:21 (36 min, p=0.001); left without complete assessment 6.6% → 5.4% (20% relative decrease); ambulance waits and diversions similar | [1] Results |
| Ontario; pragmatic cluster RCT; weekday shifts 8:00–14:30 over 26 weeks; 65 team days (3,173 visits) vs 66 nurse-only days (3,163) | [2] Title, Methods |
| Median time to physician 0:55 vs 1:21; median LOS discharged non-consulted high acuity 4:05 vs 4:29, low acuity 1:55 vs 2:08; LWBS 1.5% vs 2.2% (p=0.06); no returns after team discharge | [2] Results |
| 25 studies to 2014 (12 weak pre-post); senior doctor = completed specialty training in EM; two Canadian RCTs: medium-acuity LOS −26 min (significant); adverse events unchanged; no clear benefit in satisfaction or cost-effectiveness; potential high risk of bias | [3] Methods, Results, Conclusions |
| 4 cluster RCTs, 14,772 patients, team triage vs single-nurse triage; no significant or clinically relevant reduction in LOS and WT for all patients; team composition not stated in abstract | [4] Abstract |
| 20 RCTs; triage liaison physician reduced time to disposition by 28 min (moderate quality); LWBS RR 0.76 vs routine triage | [5] Results |
| "Putting a decision-maker at the door may shorten waits, but it is not a guaranteed fix…" and the leader steps | Author's inference; labeled |

[1] Holroyd BR, et al. Impact of a triage liaison physician on emergency department overcrowding and throughput: a randomized controlled trial. *Acad Emerg Med* 2007;14(8):702–708. doi:10.1197/j.aem.2007.04.018 (PMID 17656607)
[2] Cheng I, et al. Implementing wait-time reductions under Ontario government benchmarks (Pay-for-Results): a cluster randomized trial of the effect of a Physician-Nurse Supplementary Triage Assistance team (MDRNSTAT) on emergency department patient wait times. *BMC Emerg Med* 2013;13:17. doi:10.1186/1471-227X-13-17 (PMID 24207160)
[3] Abdulwahid MA, et al. The impact of senior doctor assessment at triage on emergency department performance measures: systematic review and meta-analysis of comparative studies. *Emerg Med J* 2016;33(7):504–513. doi:10.1136/emermed-2014-204388 (PMID 26183598)
[4] Ming T, Lai A, Lau PM. Can team triage improve patient flow in the emergency department? A systematic review and meta-analysis. *Adv Emerg Nurs J* 2016;38(3):233–250. doi:10.1097/TME.0000000000000113 (PMID 27482995)
[5] Youssef E, et al. Interventions to improve emergency department throughput and care delivery indicators: a systematic review and meta-analysis. *Acad Emerg Med* 2024;31(8):789–804. doi:10.1111/acem.14946 (PMID 38826092)

**Evidence limits:** each trial took place in one department, with days (not departments) randomized; the 2007 trial lasted six weeks; the first review's evidence may be at high risk of bias, and its two Canadian trials may be [1] and [2]; the second review found no significant reduction for all patients and does not state team composition; the third review rates the evidence as moderate quality; no Arab hospital is mentioned; nothing was tested outside emergency departments.

## Publication

| Item | Status | Link |
|---|---|---|
| Website article | Live 2026-12-07 (PR #343) | https://tamayuz10x.com/article-oe-evidence-doctor-at-triage.html |
| Arabic post | Published 2026-12-07 (urn:li:ugcPost:7535600973117874176) | https://www.linkedin.com/feed/update/urn:li:ugcPost:7535600973117874176/ |
| English post | Published 2026-12-07 (urn:li:ugcPost:7535631750513909760) | https://www.linkedin.com/feed/update/urn:li:ugcPost:7535631750513909760/ |
