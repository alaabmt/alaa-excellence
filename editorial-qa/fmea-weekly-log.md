# FMEA weekly editorial QA — 2026-11-30

Status: DRAFT / BLOCKED FOR PUBLICATION. Owner explicitly authorized direct publication after all required gates; no additional approval required. Base: 9aa7b280b0dd8631249bf2b8954cdc971a640744.

## Resume evidence
No dedicated weekly FMEA ledger located in the recursive main tree. Last visible editorial work: financial-auditing article pair. This is a new ledger; the financial pair is NOT certified by this run. Center inventory: 19 pairs; 3 pairs reviewed this cycle, 16 not reviewed this cycle.

## Batch and evidence
1. AFMEA/FTA: DOI 10.1109/ICRMS.2011.5979423; author-posted paper excerpts, pp. 954–959, Table 1/Fig. 4; not a complete page-by-page verification. Fan Check scale and cut-set mapping clarified. Full paper needed for all details.
2. ChatGPT: DOI 10.1109/RAMS48127.2025.10935221; publisher abstract confirms the hierarchy, car-seat coverage and inconsistency of numerical ratings; full text unavailable. Pending validation: 17/21, 30 candidates, 32 components, exact correlation coefficients and score ranges. Original English title corrected in Arabic reference.
3. MCDM: DOI 10.1016/j.cie.2019.06.055; publisher excerpts and author-text excerpts support 169 papers, 1998–2018, ten groups, scope of bibliometric analyses, distance-based group (51). Full text unavailable; validate 1509 records, 25/22 counts, all tables/figures and taxonomy before certification.

## Draft changes and checks
Six HTML pages: original-study cards, title alignment, terminology changes, source-anchored additions, critique moved before application where matched, 2 MCQs per language per article (6 conceptual MCQs, 12 localized forms), no network collection. Both center indexes title updates. Static checks: two forms/eight unique radios per page; DOI and canonical presence. No browser/phone/keyboard/JS runtime/CI test claimed. Source title exactness versus old Arabic raw-text FMEA checker requires reconciliation without weakening the gate. Existing article content retained pending evidence; no claim of complete scientific rewrite. No new reader-comment backend: no comment form in the six pages; no commenting implementation found in inspected site-engagement.js/main.js or path inventory; persistence, moderation, security and privacy not verified. No simulated comment submission. Check full metadata, general article index, social-cover title, TTS, and dates at release.

## QA scores (provisional static, not final /100)
Rubric full: source 30, FMEA 25, bilingual 20, structure 15, technical 10. Inspected denominator 78: source identity/core 10 of 30, methodology 25, language 20, structure 15, static technical 8 of 10; 22 points NOT VERIFIED (full source 20, runtime 2). Technical comments and quiz absence reduce before scores; comments still absent after. Scores are editorial judgment, not certification.

| Pair | Before: source/method/language/structure/tech | After static draft | Status |
|---|---|---|---|
| AFMEA/FTA | 9+22+12+9+4=56/78 | 10+24+17+13+6=70/78 | blocked |
| AI-human | 7+23+12+9+4=55/78 | 10+23+17+13+6=69/78 | blocked |
| MCDM | 9+23+12+9+4=57/78 | 10+24+17+13+6=70/78 | blocked |

## Next checkpoint — 2026-12-07
First obtain and audit the three original full texts against every factual number, table, equation, and claim; reconcile the Arabic terminology checker and repository standard with the approved current glossary; confirm the approved comments system or agree on a secure moderation/persistence solution; verify the actual rendered mobile and desktop pages, keyboard interaction, retry/reset and no network collection, links, cover, structured metadata, TTS and CI. Re-score /100 only after all applicable gates. Merge and publish without asking for additional approval only once mandatory gates pass. Next priority after closing this batch: healthcare accreditation FMEA; FLISR; aerospace inverter, based on index order. Separately audit previous financial pair before marking complete.

## Same-session follow-up — direct-publication authorization
- Plugin fmea-editor updated to 1.0.3 (release pluginrel_6b0ce8cd8d748191807c050d556f165a).
- Yu et al.: author-uploaded text https://www.researchgate.net/publication/241188322_A_comparison_of_FMEA_AFMEA_and_FTA, pp. 954–960. Verified Table 1 products 3×10×6=180 and 5×9×4=180; Table 2 and Fig. 4: every bottom event is a minimal cut set in this example; authors also discuss minimal path sets and limitations of mapping. Expanded source account.
- Xu: IEEE page https://ieeexplore.ieee.org/abstract/document/10935221/authors inaccessible on direct open (cache miss). Searches did not locate full text. Liu: publisher https://www.sciencedirect.com/science/article/pii/S0360835219303857 blocked (403); ResearchGate https://www.researchgate.net/publication/334071405_Failure_mode_and_effect_analysis_using_multi-criteria_decision_making_methods_A_systematic_literature_review requires requesting copy. Consensus full-text retrieval requires paid access; SciSpace search did not return exact studies. No certification of the two detailed numerical result sets.
- Actual local Chromium/Playwright fixture using the exact committed quiz JS: 390px and 1280px, Arabic and English, six forms per fixture; PASS empty required validation, hidden answer before submit, correct/incorrect feedback, changing selection clears feedback, reset clears choice. Full-page layout and TTS not tested; container cannot resolve GitHub raw or external domains.
- Existing contact page has Formspree endpoint https://formspree.io/f/xrpgabye. Six pages now include private feedback forms with article ID, locale, optional email, length constraints and honeypot. Native POST delegates success/error to the real service. No actual POST or server-side persistence, limits, moderation or anti-spam configuration verified, so feedback gate NOT VERIFIED; not a public comment wall. No private reader data used.
- Prior terminology CI failed: https://github.com/alaabmt/alaa-excellence/actions/runs/46344084567. Narrow exact bibliography exceptions and canonical terminology fixed including the financial page's pre-existing gate failure (terminology-only, not scientific certification). Check new CI result before merge. No production merge until mandatory gates pass. Current decision: source evidence incomplete for Xu/Liu, feedback backend and full-page browser gates remain blocked.

- Second CI failed due to raw FMEA in the newly added Arabic feedback subject (run 46345645838). Changed the Arabic subject to canonical Arabic wording; added scoped real-page Chromium CI (full page, viewport overflow, quiz behavior, intercepted private feedback payload; not a live Formspree test). Results must be read from the actual workflow, not inferred from the script.

- Terminology workflow PASS for 9d1346b67abc842258ae430e4b32111c3ec5771c: https://github.com/alaabmt/alaa-excellence/actions/runs/46345796726. Full-page browser workflow started: https://github.com/alaabmt/alaa-excellence/actions/runs/46345796749. Separate single synthetic private feedback POST explicitly scoped to this branch and one commit message; response acceptance is not proof of inbox persistence, and routine CI must not send actual feedback. No production merge yet.
