# LinkedIn Post 012 — الخروج قبل الظهر / Discharge before noon

**Format:** LinkedIn document (carousel), 8 slides, 1080×1350, two separate posts: Arabic (`carousel-ar.pdf`) and English (`carousel-en.pdf`). The English version is written as original English, not a translation.
**Website article:** https://tamayuz10x.com/article-oe-evidence-discharge-before-noon.html and https://tamayuz10x.com/en/article-oe-evidence-discharge-before-noon.html (PR #296, squash merge 7a7284b, live 2026-12-04).
**Editorial review:** article, slides and captions reviewed with the owner's `arabic-editorial-reviewer` and `english-editorial-reviewer` agents; all BLOCK/FIX findings fixed before delivery (final: Arabic OVERALL PASS after 3 rounds, English OVERALL PASS after 3 rounds).
**Status:** Approved by the owner on 2026-12-04 (article and both posts). COMPLETE. Article live 4 Dec; Arabic and English posts published 4 Dec.

| File | Purpose |
|---|---|
| `carousel-ar.pdf`, `carousel-en.pdf` | Upload as LinkedIn Documents |
| `post-text-ar.md`, `post-text-en.md` | Captions (end with the article link) |
| `build.py` → `slides-ar.html`, `slides-en.html` + `slides.css` | Editable source (edit `build.py`, run it, then `NODE_PATH=/opt/node-tools/node_modules node render.js "$PWD" ar,en`) |
| `preview/` | PNG of each slide |

## Evidence pack

Checked on 1 Dec 2026 against the PubMed abstracts (efetch); DOIs checked with Crossref.

| Claim | Source |
|---|---|
| Late-afternoon discharges thought to contribute to admission bottlenecks; 2 medical units, urban academic medical center; DBN 7% (Jan 2012) vs 30% goal; checklist, afternoon interdisciplinary rounds, daily feedback, rewards | [1] Background, Setting, Intervention |
| DBN 11% (8-month baseline) → average 38% (13-month intervention); discharge 1 h 31 min earlier; O/E LOS 1.06 → 0.96; readmission 14.3% → 13.1% (P=0.19); pre/post design | [1] Results, Design |
| Concurrent with higher DBN: median arrival of ED admissions and transfers 5 pm → 4 pm; high-frequency ED admission peaks reduced; DBN 35% (Jul 2013–Dec 2014) | [2] Results |
| 38,365 adult medical/surgical hospitalizations; 16.9% DBN; adjusted, DBN associated with longer LOS (OR 1.043, CI 1.003–1.086), more for emergent admissions; cannot discern whether discharges were delayed | [3] Results, Conclusions |
| 8,226 pediatric hospitalizations (≤21 years, ≥1 night); 18.6% DBN; DBN associated with 0.27 day shorter LOS vs afternoon; medical 0.30 day; surgical not significant; DBN may not suit all services | [4] Methods, Results, Conclusions |
| Medicine units of a large tertiary urban hospital; DBN in daily rounds, electronic tracking, car service, expedited labs/PT; 12-month pre/post; DBN 5.0% → 11.4%; not associated with LOS or 30-day readmission; more daytime admissions; median ED boarding +41 min (p<0.001); further research needed | [5] Methods, Results, Conclusion |
| "A numeric target is a means, not an end…" and the leader steps | Author's inference; labeled |

[1] Wertheimer B, et al. Discharge before noon: an achievable hospital goal. *J Hosp Med* 2014;9(4):210–214. doi:10.1002/jhm.2154 (PMID 24446232)
[2] Wertheimer B, et al. Discharge before noon: effect on throughput and sustainability. *J Hosp Med* 2015;10(10):664–669. doi:10.1002/jhm.2412 (PMID 26126432)
[3] Rajkomar A, et al. The association between discharge before noon and length of stay in medical and surgical patients. *J Hosp Med* 2016;11(12):859–861. doi:10.1002/jhm.2529 (PMID 26717556)
[4] James HJ, et al. The association of discharge before noon and length of stay in hospitalized pediatric patients. *J Hosp Med* 2019;14(1):28–32. doi:10.12788/jhm.3111 (PMID 30667408)
[5] Kausar K, et al. Implementing and evaluating a discharge before noon initiative in a large tertiary care urban hospital. *Jt Comm J Qual Patient Saf* 2024;50(2):127–138. doi:10.1016/j.jcjq.2023.09.004 (PMID 37845151)

**Evidence limits:** each study is from a single hospital; none is randomized; the three initiative studies are before-and-after designs; the two length-of-stay studies show associations; the abstracts do not name countries (four list U.S. author addresses; one lists none); no Arab hospital is mentioned; nothing was tested outside hospitals.

## Publication

| Item | Status | Link |
|---|---|---|
| Website article | Live 2026-12-04 (PR #296) | https://tamayuz10x.com/article-oe-evidence-discharge-before-noon.html |
| Arabic post | Published 2026-12-04 (urn:li:ugcPost:7534511598389092353) | https://www.linkedin.com/feed/update/urn:li:ugcPost:7534511598389092353/ |
| English post | Published 2026-12-04 (urn:li:ugcPost:7534542374560231425) | https://www.linkedin.com/feed/update/urn:li:ugcPost:7534542374560231425/ |
