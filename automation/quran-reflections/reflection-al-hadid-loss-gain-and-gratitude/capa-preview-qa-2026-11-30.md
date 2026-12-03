# CAPA technical preview QA — Al-Hadid — 2026-11-30

**Decision: PREVIEW TECHNICAL CHECKS PASS; PUBLICATION STILL BLOCKED.**

Scope: unpublished Arabic and English HTML previews of `reflection-al-hadid-loss-gain-and-gratitude`. Text is copied from the previously reviewed bilingual Markdown drafts. The preview branch is not a public Pages release, and no production article files or indexes were written.

## Evidence

- Preview branch: `capa/quran-al-hadid-preview-20261130`
- Exact tested branch commit: `667c90ed1809ac058621a788a27a173daf0a46b0`
- Successful GitHub Actions run: https://github.com/alaabmt/alaa-excellence/actions/runs/46456176144
- QA screenshots and machine-readable JSON: artifact `quran-al-hadid-unpublished-preview-evidence`, ID `15396407030`, containing eight real Chromium screenshots and `reflection-al-hadid-loss-gain-and-gratitude-preview-qa.json`.
- CI workflow: `.github/workflows/quran-reflection-preview-qa.yml` **on the preview branch**, running with `permissions: contents: read`. Not merged to `main`.
- Automated script: `scripts/check_quran_preview.py` on the preview branch. Python Playwright 1.51.0, real Chromium browser, mock Web Speech only for state/logic.
- Regression: existing `tests/test_reflection_mobile_selection.py` 8/8 pass, confirming draft work cannot silently bypass checks of previously published pages.

## Results

| Check | Evidence verdict |
|---|---|
| Real-browser mobile viewport 320, 375, 390 and 430 pixels, AR and EN | PASS, 8/8 |
| RTL/LTR, H1 visibility, no horizontal overflow, asset HTTP 200 | PASS, 8/8 |
| H1/title/OG/Twitter/JSON-LD headline identity in previews | PASS, 8/8 |
| Preview noindex, canonical intent, hreflang pair, working visible counterpart links | PASS, 8/8 |
| Nine source references present on both sides, section-count structural parity | PASS; **full semantic and final-published-page parity not certified by this automation** |
| Mock Web Speech: H1 first, highlighting, floating controls, pause/resume/stop, speed sync, skip bibliography and nav | PASS, 2/2 at 390 px |
| Actual audible Arabic/English voices and pronunciation quality | NOT VERIFIED; mock cannot prove sound |
| Fully reviewed vocalization layer and complete TTS voice quality | NOT VERIFIED |
| Final release metadata, publication date, social preview cards, final indexes and sitemap | NOT VERIFIED; no release files created |
| Full editorial/Quranic final release gate and numerical score | NOT REASSESSED BY TECHNICAL AUTOMATION; inherited editorial draft review is not the publication gate |
| GitHub Pages exact-head deployment and two public URLs | NOT APPLICABLE YET: no publication authorized |

## CAPA diagnosis and corrections

1. Initial run `46455713028` failed on unavailable Python package version `playwright==1.51.1` before browser testing. Corrected to `1.51.0`.
2. Run `46455800601` produced genuine mobile screenshots. The global navigation replaced the preview's local language link, and the speech test incorrectly rejected a legitimate Arabic mention of “المراجع” in running prose. An always-visible, per-page counterpart link was added outside replaced navigation, and the test was restricted to actual reference URLs rather than a common word.
3. Run `46456176144` completed successfully with evidence files. The two intentional defects and false-positive test are fixed and retested.

## Remaining blocking actions before publication

1. Assemble final production-ready bilingual HTML preserving the editorial draft, with verified social images, schema, metadata, reciprocal hreflang, correct *actual* first-publication dates, article indexes, registry and sitemap, without publishing before release approval.
2. Re-run actual Chromium mobile and listening-control QA on **the final release candidates**, not only these simplified working previews. Verify full bilingual technical parity, reviewed Arabic vocalization layer, semantic accuracy, and required editorial/Quranic gates.
3. Audible TTS remains not verified. Apply the narrowly scoped 2026-11-28 environment exception **only if** every other mandatory gate passes, document `pending_tts` with URLs and commit after verified live publication, and never call mocked audio audible success.
4. Do not merge the preview branch or deploy release pages until all blocking gates are verified. GitHub Actions CI configuration is branch-local and is not yet a permanent required main-branch release protection.
5. Confirm Actions and GitHub Pages for the exact final production head, then fetch live Arabic/English pages, index entries and images. Close CAPA only after reproducible automatic production cycles succeed.

**Published:** NO. **CAPA:** progressing, still open.
