# Daily 10X publication recovery — 2026-12-01 (Asia/Dubai)

## Confirmed root cause
The sole current primary Chat task **حالات التميّز 10X اليومية** (ID `6b079e0cb3e88191a576ae1e1bcfd9a0`) was **disabled** (`is_enabled=false`) when examined on Dec 1. Its saved RRULE was daily at 08:00 Asia/Dubai; its last recorded run was November 27 and it cannot produce a Dec 1 publication while disabled. Other similarly named historical task IDs were also disabled; none was enabled. Its explicit owner directions of Nov 27 prioritize a fresh daily case over nonmaterial post-publishing technical carryovers. The coordinator is intentionally not substituted for the daily schedule. GitHub Actions does not contain a dedicated scheduled 10X case creator: this is a Chat automation.

## Platform action
The existing primary Chat automation was re-enabled via the Automations platform (`is_enabled=true`). Platform returned success and next scheduled run **2026-12-02 08:00 Asia/Dubai**. No duplicate task was created and no hourly coordinator was enabled. This GitHub record does not assert a case ran today.

## Copenhagen reconciliation (no repeat publication)
- Prior published content: `d0a6c82f6f5e91dc6a5f4d4a8760fa091368b8db`, editorial revision `9fe3cf503d45e59684264da7982f75b2f847471a`; latest main at investigation `43bc851fbe93e3e61f8b16ed9a9ba8aa340b64ef`.
- Current main contains the exact bilingual Copenhagen pages; `data/article-publication-dates.json` contains both routes, both article indexes contain the slug, and `sitemap.xml` contains each language route once.
- GitHub Pages run `46573095523` concluded SUCCESS on exact current main head. Today's public English URL was retrievable with the expected title/date. The public Arabic URL was not retrievable in the browser available for this investigation: **NOT VERIFIED**, not failed or absent.
- Actual final mobile RTL/LTR, raster card visual QA, Arabic/English audible TTS and video playback/thumbnail, and due independent post-publication review: **NOT VERIFIED/NOT COMPLETED**. Global social-card workflow `46573066372` failed on a later unrelated site-wide push; not represented as a success and must be diagnosed separately before calling any final gate green.
- The previous case was moved into a **blocked, evidence-retaining post-publication follow-up**, not marked `completed`. Its full follow-up and pending TTS remain in state. New daily publication must still meet every quality gate and duplicate check, and must not inherit Copenhagen-specific exceptions.

## Next action
At the next enabled daily Chat schedule, check local publication uniqueness, archive/preserve prior follow-ups, then select and build one fresh evidence-qualified bilingual case if all gates permit. Reconcile Copenhagen follow-ups separately and repair any proven defect without duplicating the 26 November content.
