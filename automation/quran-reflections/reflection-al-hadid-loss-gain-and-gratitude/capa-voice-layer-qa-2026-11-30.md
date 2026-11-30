# CAPA — Full hidden Arabic vocalization: verified release-candidate QA

**Date:** 2026-11-30. **Release verdict:** TECHNICAL PASS, **NOT APPROVED FOR PUBLICATION**.

## Exact-head reproducible evidence

- Draft PR: https://github.com/alaabmt/alaa-excellence/pull/265 — still open, draft, unmerged.
- Candidate HEAD tested: `88c22209da0860c063c337a572b1879a698f546f`.
- Successful Actions run: https://github.com/alaabmt/alaa-excellence/actions/runs/46461386052.
- Artifact: `quran-al-hadid-unpublished-preview-evidence`, artifact ID `15397658270`: machine-readable JSON plus 16 Chromium screenshots (8 preliminary + 8 final-candidate viewports).
- Reviewed source checkpoint (original Quran/tafsir and independent content critique) remains in `automation/quran-reflections/reflection-al-hadid-loss-gain-and-gratitude/`; visible Arabic and English article prose is unchanged.
- Full vocalized hidden Arabic speech data added to the exact AR candidate HTML via `data-tenx-speech`; the shared reader in `assets/js/site-engagement.js` uses this attribute as the speech source.

## Results — proven, not inferred

| Gate | Result |
|---|---|
| Hidden voice layer present on H1, lead and 23 body segments | **PASS: 25/25** |
| Vowelled Arabic text coverage by lexical QA | **PASS: 731/731 identified Arabic words (100%)**; this is lexical coverage, not independent morphological/acoustic validation |
| Orthographic fidelity after dropping vowel marks and citation annotations | **PASS: 25/25** |
| Quran 57:22–23 against saved verified originals in visible and hidden text | **PASS**, no letter or Quran orthography altered |
| References/disclaimer/navigation excluded from spoken content | **PASS** for test rules; references not spoken in mock |
| Real Chromium viewport 320/375/390/430, AR RTL and EN LTR | **PASS: 8/8** on *final release candidates* |
| Mock voice starts at H1 with vocalization, highlighting, floating controls, speed, pause/resume/stop, Quran verse selection | **PASS: 2/2** language simulations |
| Both images, date registry, canonical/hreflang, article collections, reflection center collections, metadata, sitemap, nine sources | **PASS**; scoped QA |
| Audibly heard Arabic/English natural voice and pronunciation quality | **NOT VERIFIED**; mocked Web Speech cannot establish sound |
| Independent sentence-by-sentence linguistic review of the newly vocalized layer | **NOT VERIFIED** by separate reviewer; authorship and automated consistency checks cannot substitute |
| Final independent Quranic/editorial release gate & threshold score >= 90 | **NOT YET REASSESSED/APPROVED**; earlier separate agent passed content drafts, not changed voice layer |
| GitHub Pages exact-head release and two live URLs | **NOT PUBLISHED/NOT VERIFIED** |
| Future daily scheduled-task autonomous recovery | **NOT VERIFIED**, CAPA still open |

## Failure diagnostics resolved

1. The original static QA accepted 25/25 text matches but `scripts/check_quran_release_bundle.py` used `<h2>` exact-tag matching. It did not account for the new speech attributes. Updated the regex to recognize heading attributes.
2. A browser test falsely rejected verse 57:23 because `String.normalize('NFC')` may reorder Arabic combining marks. The browser test now compares *both* the spoken and expected Quran prefixes after NFC normalization. The separate source-orthography gate still checks the **full exact unmodified Quran** against `quran-verification.md`.
3. Two remaining unvowelled lexical items were surah names inside verse citations, not article words. Added only hidden speech vowels to the two names; now 731/731.
4. Final exact-head technical run `46461386052` passed all its steps, including headless Chromium and speech logic. No failed step was waived.

## Mandatory next action — do not repeat completed work

- Independently review the 25 vocalized elements sentence by sentence for Arabic grammar, case endings, hamzat al-wasl, tanwin and waqf/wasl. Preserve Quranic script and don't certify audible quality without a real speech-capable device.
- Obtain/source a genuine separate review of the new speech layer; then perform/document final Quranic/aqidah/editorial release assessment and numeric score only when mandatory gates are complete.
- Under the **narrow audible-only exception dated 2026-11-28**, the *unavailable audible test alone* may be marked pending if every other mandatory gate has passed. Never treat this as proof of audible speech.
- Before merging PR #265, recheck duplicates, latest main and review SHA, and the **actual** first-publication date: `2026-11-30` is only the staged date.
- After an authorized merge, confirm Actions and Pages on the exact latest production HEAD; verify two public pages, images, indexes and live site, and record a `pending_tts` entry if the authorized audible-only exception was used.
- Close CAPA only after a subsequent scheduled daily cycle actually resumes/finishes work rather than rereading state.

**Publication:** BLOCKED ON DISTINCT INDEPENDENT VOICE-LANGUAGE / FINAL EDITORIAL QUALITY GATES. **No other article started.**
