# Al-Hadid CAPA — full release candidate evidence — 2026-11-30

**Decision: RELEASE CANDIDATE TECHNICAL QA PASS; PUBLICATION REMAINS BLOCKED AT FINAL QUALITY GATE.**

## Scope and exact GitHub evidence

- Repo: `alaabmt/alaa-excellence`, public production branch `main`; **no Al-Hadid production pages merged/published**.
- Working branch: `capa/quran-al-hadid-preview-20261130`.
- Draft pull request, **not ready for merge**: https://github.com/alaabmt/alaa-excellence/pull/265
- Tested exact branch head: `fad0d21c85914bd7a6bd242d59766347811d5b01`.
- Successful full-bundle Actions test: https://github.com/alaabmt/alaa-excellence/actions/runs/46459036144
- Earlier successful full HTML candidate test: https://github.com/alaabmt/alaa-excellence/actions/runs/46457672037
- Earlier preliminary preview test: https://github.com/alaabmt/alaa-excellence/actions/runs/46456176144
- Dedicated on-branch workflow: `.github/workflows/quran-reflection-preview-qa.yml`, `permissions: contents: read`.
- Temporary, branch-only write-enabled cover-staging workflow generated the two images successfully on Actions run `46458748124`, then was **deleted** from the branch. Remaining workflow requests read-only contents.
- Confirmed committed JPEG cover blobs: Arabic `95e9fdc0a0a5190069a01b001b48f06b8cf24a46`, English `6a85aadc14803fd28bf105966cd46d44181309ea`.

## What the successful suite actually proves

1. Real headless Chromium renders both **final root-path release candidates**, Arabic RTL and English LTR, at **320, 375, 390 and 430 px** without horizontal overflow; 8/8 pass.
2. H1 and SEO title/OG/Twitter/Article schema match; canonical and reciprocal hreflang match language-specific URLs; publication-date intent is consistently `2026-11-30` in candidate files and registry.
3. Nine known tafsir/translation URLs preserved in both candidates; citation/section structural parity tested. The saved earlier independent draft review remains the basis of meaning parity.
4. HTML candidate references, link-switch controls, 1200×630 visible covers and image HTTP assets all pass browser checks. The two bilingual JPEG assets are committed to the review branch.
5. Mock Web Speech exercises starting at H1, highlighting, floating controls, pause/resume, stop, speed synchronization and excludes reference URLs and site navigation. 2/2 pass at 390 px. **Mock tests are NOT proof of audible sound quality**.
6. `scripts/check_article_dates.py` and scoped `scripts/check_quran_release_bundle.py` pass, covering date integrity, four collection cards, topic registry, sitemap, social cover metadata and exact dimensions.
7. Arabic source fidelity: all 24 substantive Markdown blocks appear in candidate HTML unchanged apart from approved formatting and disclaimer; English 21/22 literal blocks match, with only intentional editorial title capitalization different. The mandatory bilingual editorial disclaimers were inserted before bibliography.
8. The reading and editorial references were reviewed against the connected Google Drive “دليل مهارات كتابة التأملات القرآنية | التميّز 10X” edition 1.0 and repository `AGENTS.md`, Quran verification and saved independent critique.

## Blocks, distinctions, and deferred verification

- **Mandatory vocalized Arabic hidden TTS text layer:** NOT VERIFIED / NOT PRESENT AS FULLY VOCALIZED DATA, given that the release candidate uses the shared `site-engagement.js` reader and has no reviewed per-segment `data-tenx-speech` fully vocalized layer. The Arabic-language standard §11 requires this when listening is enabled. The documented 2026-11-28 exception covers **unavailable audible playback in the test environment only**. It does not waive a missing reviewed speech layer or other failed mandatory gate.
- **Actual audible Arabic/English playback and pronunciation quality:** NOT VERIFIED, distinct from the passing mock logic tests.
- **Final independently documented 90+/100 quality score and explicit editorial/aqidah sign-off on *release HTML*:** NOT VERIFIED. Previous draft content reviews passed, but final approval still must be documented; no score is fabricated.
- **Potential date adjustment:** `2026-11-30` is the planned first-publication date in this staged package. If publication first becomes public on another date, update the release date metadata, cards, registry and sitemap together before merge.
- **Unrelated pre-existing site-wide cover defect:** global `scripts/check_story_covers.py` failed on `article-newsweek-01-beyond-ranking.html` (missing reviewed cover, legacy SVG cards). This is **outside the authorized Qur'anic reflection scope** and was not altered. The replacement scoped Al-Hadid-specific cover quality gate tests real 1200×630 JPEG bytes, size, alt text, meta tags, and consistency. Do not describe the unrelated global check as passed.
- **Pages and live public URLs:** NOT VERIFIED; publication has not occurred, so a passing candidate Action cannot be represented as a live release.
- **CAPA long-term scheduled effectiveness:** NOT VERIFIED until a future daily run demonstrates continuation rather than rereading the checkpoint.

## Next action

1. Prepare and independently review a **fully vocalized hidden Arabic speech layer** paired with visible text, preserving exact Quranic orthography and mandatory spelling/tanwin conventions.
2. Re-run browser and mock-control tests on the changed full candidates, verify the voice-layer mapping and Arabic/English parity, and document editorial/Quranic final quality score >=90 with all independent mandatory gates passed.
3. Apply the *audible-only* pending-TTS exception **only if it is then the sole remaining test-environment limitation**, with transparent follow-up.
4. Recheck duplicates, exact main head and first-publication date; only then mark PR ready and merge the reviewed release. Verify generated images, successful Actions and Pages for exact latest production HEAD, both live pages and indexes; save actual publication report and update checkpoint.
5. Do not start a new reflection or close CAPA before the previous article is published/blocked with evidence and a later automatic cycle proves effective.

**Current production status: NOT PUBLISHED. Current quality_gate: BLOCKED ON SPECIFIC REMAINING APPROVAL/TTS VOICE-LAYER EVIDENCE.**
