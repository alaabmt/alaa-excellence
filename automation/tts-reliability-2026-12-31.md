# TTS reliability follow-up — 31 December 2026

Scope: shared editorial reader; reproduced on the live Medellín Arabic page when starting Listen returned “تعذر تشغيل الصوت على هذا الجهاز.” The article and its publication date remain unchanged. Browser/OS speech service availability is not proven by the Web Speech API being present. The earlier managed read-only inspection did not establish actual speech engine availability.

Changes:
- Retry another same-language voice, including generic language tags, and a browser-default language-specific attempt when possible; at most three failed attempts. Never explicitly choose another language's voice.
- Start watchdog and a distinct starting status; report Playing only when the utterance starts or returns a boundary event. Release stalled/error state with bilingual actionable guidance.
- Ignore stale utterance events and cancel pending timers on stop/pause; retain progress on voice failure and preserve language selection.
- Fix the regression harness missing IS_ENGLISH_PAGE and hasAttribute; add five failure/recovery checks and a vocalized Arabic continuity check.

Validation:
- Baseline node tests: 5/8 passed; 3 failed due to a missing test-harness variable.
- After repair: `node --check assets/js/site-engagement.js` and `node --test tests/tts-reader-regression.test.cjs`: 14/14 PASS (synthetic engine, not audible playback).
- Isolated local Chromium launch unavailable (executable missing); no claim of real local browser audio or mobile verification. Full release CI and public check are separate.
- This repair cannot install an OS speech voice, supply pre-recorded audio, or guarantee narration where no functioning speech service exists. A self-hosted prerecorded audio solution needs separately verified voice quality, licensing, storage and production capacity. No paid API / new service / new schedule.
- Official YouTube thumbnail, player identity and direct watch link already work; playback stalled both in embedded and direct managed player previously, so no proven website-specific defect and no speculative video replacement.

Rollback: revert these reader/test/report changes; no article content or dates modified.

CI follow-up: the Al-Hadid candidate browser QA uses a synthetic engine that originally queued utterances without dispatching a start event. Updated that mock to emit `onstart` for a simulated successful voice. The existing mobile, active-highlight, controls, sentence-continuity and reference-exclusion assertions are retained. Real audible speech remains unverified.
