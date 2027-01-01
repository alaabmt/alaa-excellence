# LinkedIn Post 014 — تذكير المرضى بالمواعيد / Appointment reminders

**Format:** LinkedIn document (carousel), 9 slides, 1080×1350, two separate posts: Arabic (`carousel-ar.pdf`) and English (`carousel-en.pdf`). The English version is written as original English, not a translation.
**Website article:** https://tamayuz10x.com/article-oe-evidence-appointment-reminders.html and https://tamayuz10x.com/en/article-oe-evidence-appointment-reminders.html (PR #350, squash merge c252de1, live 2026-12-10).
**Editorial review:** article, slides and captions reviewed with the owner's `arabic-editorial-reviewer` and `english-editorial-reviewer` agents; all BLOCK/FIX findings fixed before delivery (final: Arabic OVERALL PASS after 3 rounds, English OVERALL PASS after 3 rounds).
**Status:** Approved by the owner on 2026-12-10 («انشر الاثنين» → article then both posts). Article live 10 Dec; Arabic post published 10 Dec; English post published 10 Dec. COMPLETE.

| File | Purpose |
|---|---|
| `carousel-ar.pdf`, `carousel-en.pdf` | Upload as LinkedIn Documents |
| `post-text-ar.md`, `post-text-en.md` | Captions (end with the article link) |
| `build.py` → `slides-ar.html`, `slides-en.html` + `slides.css` | Editable source (edit `build.py`, run it, then `NODE_PATH=/opt/node-tools/node_modules node render.js "$PWD" ar,en`) |
| `preview/` | PNG of each slide |

## Evidence pack

Checked on 10 Dec 2026 against the PubMed abstracts; DOIs checked with Crossref.

| Claim | Source |
|---|---|
| 8 RCTs, 6,615 participants; text vs none RR 1.14 in 7 trials (5,841), moderate quality; text ≈ phone call in 3 trials (2,509); 1 trial (291) text + postal, low quality; cost per attendance 55% and 65% lower; evidence insufficient for policy; overall attendance 67.8% / 78.6% / 80.3% (not the basis of the RR) | [1] Abstract |
| 26 articles, 21 in main analysis (8,345 vs 7,731); attendance 67% vs 54%; no-shows 15% vs 21%; multiple > single notification (significant); voice appeared better than text; regions 9/7/2/2/1; 2005–2015 | [2] Abstract |
| Geneva primary care; Nov 2010–Apr 2011; 6,450 patients (3,285 text, 3,165 call); missed 11.7% vs 10.2% (p=0.07), margin 2 points; only text cost-effective; survey of 900, 41% replied, none disturbed, three quarters recommended | [3] Abstract |
| Two RCTs, 8,804 and 7,497 adults; missed 6.5% vs 7.5% (RR 0.85, CI 0.72–1.00) and 8.2% vs 10.5% (RR 0.76); 10-variable model; lowest three quartiles 0.4%, highest 24.1% and 28.9% | [4] Abstract |
| 125,076 primary care and 33,593 mental health visits (Feb–Sept 2019); 1 vs 2 texts; no-show RR 0.93 and 0.89; same-day cancellation RR 0.94, none in mental health; did not compare targeted vs all-patient reminders | [5] Abstract |
| Leader steps and the 10X lens (including «about 21% not attended»: derived from the overall rates in [1]) | Author's inference; labeled |

[1] Gurol-Urganci I, et al. Mobile phone messaging reminders for attendance at healthcare appointments. *Cochrane Database Syst Rev* 2013;2013(12):CD007458. doi:10.1002/14651858.CD007458.pub3
[2] Robotham D, et al. Using digital notifications to improve attendance in clinic: systematic review and meta-analysis. *BMJ Open* 2016;6(10):e012116. doi:10.1136/bmjopen-2016-012116
[3] Junod Perron N, et al. Text-messaging versus telephone reminders to reduce missed appointments in an academic primary care clinic: a randomized controlled trial. *BMC Health Serv Res* 2013;13:125. doi:10.1186/1472-6963-13-125
[4] Steiner JF, et al. Reducing missed primary care appointments in a learning health system: two randomized trials and validation of a predictive model. *Med Care* 2016;54(7):689–696. doi:10.1097/MLR.0000000000000543
[5] Ulloa-Pérez E, et al. Pragmatic randomized study of targeted text message reminders to reduce missed clinic visits. *Perm J* 2022;26(1):64–72. doi:10.7812/TPP/21.078

**Evidence limits:** Cochrane studies differed, quality low to moderate, evidence insufficient for policy, no health outcomes; one department / two clinics / one health system each; one study in the 2016 review from America; no Arab hospital mentioned; nothing tested outside health care.

## Publication

| Item | Status | Link |
|---|---|---|
| Website article | Live 2026-12-10 (PR #350) | https://tamayuz10x.com/article-oe-evidence-appointment-reminders.html |
| Arabic post | Published 2026-12-10 (urn:li:ugcPost:7536698267800260608) | https://www.linkedin.com/feed/update/urn:li:ugcPost:7536698267800260608/ |
| English post | Published 2026-12-10 (urn:li:ugcPost:7536728842275622912) | https://www.linkedin.com/feed/update/urn:li:ugcPost:7536728842275622912/ |
