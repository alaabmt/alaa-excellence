# Barcelona Superblocks — publication and 404 repair audit

**Site publication date:** 2026-12-01 (Asia/Dubai). **Workflow disposition:** article published to main and successfully deployed by GitHub Pages; **direct public HTTP and live accessibility remain NOT VERIFIED** in this environment, with runtime/media follow-ups open. This report does not claim actual browser tests were performed.

## What was fixed

1. Both article pages were committed to main at `d006fdc6f49b1b2f08cf2a1cb4faca03676b8b18`; Arabic and English indexes, date registry and sitemap were also updated, using the same publication date.
2. Missing approved Arabic and English editorial disclaimers caused CI failure and were corrected in `7ff64e5b61f71176e8a8ea402a619e7df4f5b2c2`.
3. User reported a GitHub Pages 404 screenshot showing 17:04 local time. Its referenced deployment completed **after** that screenshot, at 2026-12-01 13:05:20 UTC (17:05:20 Asia/Dubai). Logs establish that the initial 404 occurred before the deploy was successful; they do not establish that any later 404 could never occur.
4. The shared card pipeline failed because the Barcelona article and a previously published Newsweek hospital-rankings article were absent from `data/article-covers.json`, leaving the latter index cards with legacy SVG assets. Recorded failure run `46652545082`.
5. Registered both case and Newsweek bilingual covers, implemented an original illustrative city-street background (not an image of an actual Barcelona site), and corrected the old shared-card dependency in `21b20fefe08e1e200c66848147823c030cccdd18`.
6. Maintained official generator run **46656286634 — SUCCESS**; bot commit **`a54b2d867f705e0b988c2c16943f5e00b8a36dae`** generated four new 1200×630 JPEGs, updated both cover figures, OG/Twitter image metadata and bilingual collection cards. Image file sizes: Barcelona AR 114726 bytes, EN 121820 bytes; Newsweek AR 110901 bytes, EN 109144 bytes. The generator's full shared-card check passed.
7. Latest complete **GitHub Pages** run **46656430662 — SUCCESS** on that exact bot commit, completed 2026-12-01 13:27:49 UTC; article routes appear in earlier successful Pages archive file listing at `/case-barcelona-superblocks-measured-local-benefits.html` and `/en/case-barcelona-superblocks-measured-local-benefits.html`. The final commit of this report may itself initiate another Pages run; verify its head independently.
8. Site-health QA, date-integrity and approved editorial-disclaimer checks succeeded at prior publication head; global social generator succeeded after the repairs.

## Public routes to verify

- Arabic: https://tamayuz10x.com/case-barcelona-superblocks-measured-local-benefits.html
- English: https://tamayuz10x.com/en/case-barcelona-superblocks-measured-local-benefits.html
- Arabic library: https://tamayuz10x.com/articles.html
- English library: https://tamayuz10x.com/en/articles.html

## Tests not performed / not claimed

- HTTP 200 and non-404 from both URLs: **NOT VERIFIED**. Research web open failed, and container DNS cannot resolve the site. This inability does not imply an HTTP 404.
- Physical/actual browser mobile widths 340, 390 and 454 px, visual responsive RTL/LTR: **NOT VERIFIED**.
- Arabic vocalized speech layer and real playback, highlighting, sticky audio bar / browser voices: **NOT VERIFIED**, no case-specific waiver granted.
- Video: omitted pending verified embed/thumbnail/playback; optional if no verified video.
- Four new JPEGs exist in git and pass the maintained generation/format/size gate; actual social-crawler preview and native device display: **NOT VERIFIED**.
- This owner-authorized immediate release did **not** transform unperformed prepublication gates into PASS. Independent Company Insider Critique was a simulation only.

## Next independent follow-up

Check actual HTTP status/metadata/links from an internet-capable device or browser, use browser console and responsive widths to test the bilingual pages and audio, repair actual faults without duplicating the publication or resetting `datePublished`; only adjust `dateModified` after changes. Preserve Copenhagen and other pending follow-ups. A successful Pages job is deployment evidence, not proof of user-visible, audible or browser-tested behavior.
