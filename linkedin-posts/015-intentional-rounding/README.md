# LinkedIn Post 015 — المرور المنتظم على المرضى / Intentional rounding

**Format:** LinkedIn document (carousel), 9 slides, 1080×1350, two separate posts: Arabic (`carousel-ar.pdf`) and English (`carousel-en.pdf`). The English version is written as original English, not a translation.
**Website article:** https://tamayuz10x.com/article-oe-evidence-intentional-rounding.html and https://tamayuz10x.com/en/article-oe-evidence-intentional-rounding.html (draft PR, not yet merged).
**Editorial review:** article reviewed with the owner's `arabic-editorial-reviewer` and `english-editorial-reviewer` agents (article: both OVERALL PASS after 2 rounds); slides and captions under review.
**Status:** Draft for the owner's approval (prepared 2026-12-13). Nothing published.

| File | Purpose |
|---|---|
| `carousel-ar.pdf`, `carousel-en.pdf` | Upload as LinkedIn Documents |
| `post-text-ar.md`, `post-text-en.md` | Captions (end with the article link) |
| `build.py` → `slides-ar.html`, `slides-en.html` + `slides.css` | Editable source (edit `build.py`, run it, then `NODE_PATH=/opt/node-tools/node_modules node render.js "$PWD" ar,en`) |
| `preview/` | PNG of each slide |

## Evidence pack

Checked on 13 Dec 2026 against the PubMed abstracts (and the open-access full text of [5]); DOIs checked with Crossref.

| Claim | Source |
|---|---|
| Systematic review with GRADE of hourly rounding; results not consistently measured, not combined; moderate-strength evidence for perceived responsiveness, fewer falls, less call-light use | [1] Abstract |
| 21 studies, Jan 2006–Jan 2017, acute adult settings, English; 6 fewer falls, 5 less call-bell use; 7 on nurse satisfaction equivocal; quality weak, evidence mixed | [2] Abstract |
| Scoping review, 16 studies, hospitalised adults; 4 fall reduction, 3 fewer pressure injuries, 2 less call-bell use, 3 better satisfaction; weak evidence | [3] Abstract |
| Staff-led QI on one neuroscience ward; falls −50% vs +3.48% across 50 other wards; no significance test in the abstract | [4] Abstract |
| Cluster-randomised trial, 1:1; Oct 2019–Mar 2020, closed early (COVID-19); 1,822 patients, 26 sites; 779 analysed (400 vs 379); primary 28 vs 42 (IRR 0.5, CI 0.15–1.67, p=0.26); falls 4 vs 19 (IRR 0.14, CI 0.02–0.78, p=0.03); pressure ulcers 24 vs 23; bell calls 15.4 vs 13.7 (p=0.38); satisfaction high in both groups; baseline imbalance | [5] Abstract and full text (PMC9320400) |
| Leader steps and the 10X lens | Author's inference; labeled |

[1] Mitchell MD, et al. Hourly rounding to improve nursing responsiveness: a systematic review. *J Nurs Adm* 2014;44(9):462–472. doi:10.1097/NNA.0000000000000101
[2] Christiansen A, et al. Intentional rounding in acute adult healthcare settings: a systematic mixed-method review. *J Clin Nurs* 2018;27(9–10):1759–1792. doi:10.1111/jocn.14370
[3] Al-Anati A, et al. Structured interactions between nurses and patients through intentional rounding: a scoping review. *Int Nurs Rev* 2024;71(3):492–503. doi:10.1111/inr.12984
[4] Morgan L, et al. Intentional rounding: a staff-led quality improvement intervention in the prevention of patient falls. *J Clin Nurs* 2017;26(1–2):115–124. doi:10.1111/jocn.13401
[5] Di Massimo DS, et al. Intentional rounding versus standard of care for patients hospitalised in internal medicine wards: results from a cluster-randomised nation-based study. *J Clin Med* 2022;11(14):3976. doi:10.3390/jcm11143976

**Evidence limits:** reviews rate evidence moderate (2014) or weak (2018, 2024); single-ward before/after; trial closed early, 779 of 1,822 analysed, few falls, baseline differences; no Arab hospital mentioned; nothing tested outside health care.

## Publication

| Item | Status | Link |
|---|---|---|
| Website article | Published 19 Dec 2026 (PR #354) | https://tamayuz10x.com/article-oe-evidence-intentional-rounding.html |
| Arabic LinkedIn post | Published 19 Dec 2026 | urn:li:ugcPost:7539947124327735296 |
| English LinkedIn post | Published 19 Dec 2026 | urn:li:ugcPost:7539977821603930112 |
