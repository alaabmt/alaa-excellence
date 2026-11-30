# Resumable Qur’anic Reflections Workflow

This directory is the durable working memory for the Tamayuz 10X Qur’anic reflections publishing workflow.

## Source of truth

- Current checkpoint: `automation/quran-reflections-state.json`
- Published-topic registry: `data/quranic-reflection-topics.json`
- Editorial guide: the connected Google Drive document named `دليل مهارات كتابة التأملات القرآنية | التميّز 10X`
- Repository instructions and current templates on `main`

A scheduled run must not rely on chat memory. It must read the checkpoint, registry, repository instructions, and saved article artifacts before doing work.

## Stage protocol

Use this order:

1. `capability_check`
2. `load_checkpoint`
3. `duplicate_check`
4. `topic_selection`
5. `research`
6. `quran_verification`
7. `arabic_draft`
8. `independent_critique`
9. `english_draft`
10. `bilingual_parity`
11. `quality_gate`
12. `repository_publish`
13. `actions_and_pages`
14. `live_verification`
15. `completion_report`
16. `completed`

After every completed stage, update and commit the checkpoint before starting the next stage. Also save or update the relevant artifact in:

`automation/quran-reflections/<slug>/`

Use these filenames while work is incomplete:

- `research-notes.md`
- `draft-ar.md`
- `draft-en.md`
- `quality-review.md`
- `publication-report.md`

Published HTML pages are the final authoritative article versions. The checkpoint must point to them after publication.

## Resume and retry rules

- Read `next_action` and resume the first unfinished stage.
- Never restart research or drafting merely because a new scheduled run began.
- If usage or capability limits stop a run, do not erase or advance the checkpoint. Record `workflow_status: retry_waiting`, the blocker, and the same `next_action` when a safe write remains possible. Otherwise leave the last valid checkpoint untouched.
- Retry at the next daily run. A usage reset is not itself a trigger.
- Never publish twice. Check the checkpoint, topic registry, repository pages, article indexes, sitemap, and live URLs.
- Start at most one article per Asia/Dubai calendar day. If the current day's article is complete, the daily run is a no-op.
- Start a new article only after the previous one is `completed` or explicitly `blocked`.
- Do not mark publication complete until GitHub Actions, GitHub Pages, the two live pages, and their index entries are verified.

## Dedicated recovery (2026-11-28)

The Qur’anic reflections now have a dedicated daily Chat task, registered in `automation/workflows-registry.json`; the general coordinator must not start this workflow. The task resumes existing incomplete work first and starts at most one new cycle per Asia/Dubai day at or after 17:00. Read the operational prompt `automation/prompts/quran-reflections.md` for the scoped TTS capability exception and required evidence. Do not confuse simulated listening controls with actual audible playback. When the only remaining limitation is unavailable audio capability in the test environment, retain `pending_tts` for later verification, and close only content production after every other required gate and live publication check succeeds. A real listening defect, missing mobile evidence or other failed mandatory gate still blocks publication. Historical gate reports remain unchanged as evidence of the original state.

## CAPA — 2026-11-30

Actual schedule: daily 17:00 Asia/Dubai. For unfinished work, execute the first actionable step, not just checkpoint inspection. Split quality_gate into unpublished bilingual preview creation, mobile/technical verification, listening logic verification, and final decision. Record each attempted action, evidence, exact blocker, and next action in the checkpoint; track consecutive no-progress attempts and reset on documented progress. Escalate after two consecutive no-progress attempts, even if the blocker is unchanged. Use existing authorized GitHub Actions on an unpublished preview branch when available; never waive mandatory gates or platform confirmations. Preserve the scoped audible-TTS exception, lease and duplicate controls. A completed scheduler run is not publication success.

## CAPA proposal — simpler voice gate (review branch; not a waiver)

For new Qur'anic reflections, keep the editorial agent focused on Qur'an/tafsir accuracy, original Arabic/English prose, and independent review. Let GitHub Actions own repeatable checks for heading-to-speech mapping, citation exclusions, voice controls, and AR/EN mobile viewports. Preserve these **distinct** facts in the checkpoint:

- `voice_technical_qa`: proved by a successful exact-head Actions run, with 25/25 mappings where applicable and no missing Qur'anic source text.
- `voice_language_review`: independent sentence-level review of grammatical endings, ambiguous vocalization, pause/liaison and citation pronunciation; never infer this from a 100% diacritic count.
- `voice_audible_qa`: device/browser audio-listening evidence. When genuinely unavailable for environment reasons alone, use the existing documented `audible_pending_environment` exception **only if every other required gate passes**, with `pending_tts` follow-up; do not write `PASS`.
- `voice_publication`: blocked whenever there is a defect in the reader, the Qur'anic text, or any other mandatory editorial gate.

Do not require an agent to re-diacritize text already reviewed and unchanged in Git history. For an edited paragraph, review that paragraph and directly affected neighbors again, then rerun whole-page technical regression. Quranic verses remain exact, unchanged and verified, irrespective of editorial review scope.

Avoid multiplying separate checklists in the task prompt. This README and `ARABIC-LANGUAGE-AND-TTS-STANDARD.md` explain the workflow; the scheduled prompt should point to them and the checkpoint, and should **not** serve as an independent competing TTS policy. This simplification is a proposed policy change until specifically approved through review; current binding gate remains in force.
