# CAPA — Simpler Arabic TTS workflow and sentence continuity

**2026-11-30 | PROPOSAL + BRANCH TEST. Not approved as a permanent replacement of the existing full Arabic TTS standard, and not permission to publish Al-Hadid.**

## Diagnosis from live repository code

- `ARABIC-LANGUAGE-AND-TTS-STANDARD.md` §4 and §11 require a hidden vocalized voice layer reviewed sentence by sentence. Automatic 100% diacritics coverage is **not** a morphological or acoustic quality certificate.
- `assets/js/site-engagement.js` previously chopped each spoken sentence into approximately **eight-word units**, even if an Arabic article supplies complete reviewed `data-tenx-speech`. A boundary mid-clause can force inappropriate prosodic pauses or harm tanwin/wasl. This was a design risk; **actual audible defect is not established without testing sound**.
- `assets/js/arabic-tts-standard.js` manages tanwin at stops and must not alter visible or original Qur'anic spelling; simulated Web Speech does not prove it sounds natural.
- `automation/prompts/quran-reflections.md` replicated quality policy, creating administrative burden and opportunities for accidental conflict.

## Scoping and executed changes on PR #265 branch

1. `assets/js/site-engagement.js`: for **Arabic elements with explicit hidden reviewed speech**, preserve the sentence as one spoken segment instead of splitting it into arbitrary 8-word chunks. Existing English and pages without hidden text retain the older behavior. All controls, highlighting, pause/resume and citation exclusions remain.
2. `ARABIC-LANGUAGE-AND-TTS-STANDARD.md` §9.1: **proposal only**, classify review by risk while preserving strict Quranic text checks, independent grammar/prosody review and actual audio test; do not reinterpret automatic phonetic coverage as audible PASS. Existing §4 and §11 requirements remain in force pending policy approval.
3. `automation/quran-reflections/README.md`: propose one source of truth for 3 voice states: `technical_pass`, independent `language_review_pass`, and `audible_verified` (or existing limited `audible_pending_environment`). This reduces repeat drafting without bypassing any mandatory gate.
4. `automation/prompts/quran-reflections.md`: refer to README and the mandatory standard instead of independently redefining detailed TTS requirements.
5. `.github/workflows/quran-reflection-preview-qa.yml`: add triggers on changes to the global reader and policy so each change reruns all 8 mobile, 2 speech-control, source and bundle checks.
6. Al-Hadid full vocalized hidden Arabic layer remains intact at 25/25 source-aligned speech elements, Qur'an Al-Hadid 57:22–23 unchanged.

## Quality gates not waived

- Exact Qur'anic Arabic and verified tafsir source integrity remain mandatory.
- Original Arabic editorial clarity, bilingual meaning, final score threshold, real Chromium mobile, mock listening controls, canonical, graphics and indexes remain mandatory.
- **Independent vocalization / morphological review** is not yet evidenced.
- **Actual audible quality and pronunciation** are not yet tested; only the narrow environment-only exception from 2026-11-28 could apply, and then only after all other gates PASS, with a documented pending_TTS record.
- Release PR stays draft. Site `main` remains untouched by this proposed policy/JS change. Full QA needs a successful exact-head run before any approval.

## Decision

**PROPOSED simplification; actual targeted speech chunking change implemented on review branch for technical test. NO PUBLICATION OR QUALITY GATE COMPLETION.** Independent language reviewer must assess pause/wasl with a real Arabic voice before declaring the revised player acoustically better.
