#!/usr/bin/env python3
"""Validate full unpublished Al-Hadid publication candidates without publishing them."""
import asyncio
import json
import subprocess
import time
from pathlib import Path

from playwright.async_api import async_playwright

SLUG = "reflection-al-hadid-loss-gain-and-gratitude"
WIDTHS = (320, 375, 390, 430)
OUT = Path("editorial-qa/mobile-artifacts")
PREVIEW = Path(".")

MOCK_SPEECH = r"""
(() => {
  const data = {spoken: [], active: null, cancels: 0};
  window.__quranMockSpeech = data;
  const api = {
    getVoices: () => [{name: 'QA Arabic Voice', lang: 'ar-AE'}, {name: 'QA English Voice', lang: 'en-US'}],
    addEventListener: () => {},
    cancel: () => {data.cancels++; data.active = null;},
    speak: (u) => {
      data.active = u;
      data.spoken.push({text: u.text, lang: u.lang, rate: u.rate});
      // The mock represents a functioning engine, not merely an enqueued request.
      // Dispatch the speech-start event before the test checks active highlighting.
      if (typeof u.onstart === 'function') u.onstart();
    },
    pause: () => {}, resume: () => {},
  };
  Object.defineProperty(window, 'speechSynthesis', {value: api, configurable: true});
  Object.defineProperty(window, 'SpeechSynthesisUtterance', {value: function(text){this.text=text;}, configurable: true});
})();
"""

async def check_one(browser, lang, width):
    path = Path("en") / f"{SLUG}.html" if lang == "en" else Path(f"{SLUG}.html")
    page = await browser.new_page(viewport={"width": width, "height": 844}, device_scale_factor=1)
    await page.add_init_script(MOCK_SPEECH)
    url = "http://127.0.0.1:8765/" + path.as_posix()
    result = {"language": lang, "width": width, "path": path.as_posix()}
    try:
        response = await page.goto(url, wait_until="networkidle", timeout=30000)
        if not response or response.status != 200:
            raise RuntimeError(f"preview HTTP status: {response.status if response else 'none'}")
        await page.wait_for_selector(".tenx-listen-btn", timeout=15000)
        static = await page.evaluate("""async (language) => {
          const doc = document.documentElement;
          const h1 = document.querySelector('main h1');
          const title = document.title;
          const og = document.querySelector('meta[property="og:title"]')?.content;
          const twitter = document.querySelector('meta[name="twitter:title"]')?.content;
          const jsonld = JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent);
          const canon = document.querySelector('link[rel="canonical"]')?.href;
          const links = [...document.querySelectorAll('link[rel="alternate"][hreflang]')];
          const assetLinks = [...document.querySelectorAll('link[rel="stylesheet"][href],script[src]')]
            .map(n => n.getAttribute('href') || n.getAttribute('src')).filter(v => v.startsWith('/'));
          const assetStatuses = await Promise.all(assetLinks.map(async v => (await fetch(v)).status));
          return {
            lang: doc.lang, dir: doc.dir,
            viewport: doc.clientWidth, pageWidth: doc.scrollWidth,
            titleConsistent: title.split(' | ')[0] === h1?.textContent.trim() &&
              og === h1?.textContent.trim() && twitter === og && jsonld.headline === og,
            h1Visible: !!h1 && h1.getBoundingClientRect().height > 0,
            indexable: document.querySelector('meta[name="robots"]')?.content.startsWith('index,follow'),
            canonical: canon,
            hreflangCount: links.length,
            languageLink: !!document.querySelector('a.preview-lang-link[hreflang]'),
            referencesCount: document.querySelectorAll('article ol.references li').length,
            headings: [...document.querySelectorAll('article h2')].map(h => h.textContent.trim()),
            assetsOk: assetStatuses.every(status => status === 200),
            assetStatuses,
            ogImage: document.querySelector('meta[property="og:image"]')?.content,
            imageAsset: document.querySelector('figure.story-cover img')?.getAttribute('src'),
            imageLoaded: (()=>{const i=document.querySelector('figure.story-cover img'); return !!i && i.complete && i.naturalWidth===1200 && i.naturalHeight===630})(),
            pageDatesMatch: (()=>{const meta=document.querySelector('meta[property="article:published_time"]')?.content;
              return meta && meta===jsonld.datePublished && meta===jsonld.dateModified && meta<=new Date().toISOString().slice(0,10)})(),
            citationParity: Array.isArray(jsonld.citation) && jsonld.citation.length===9,
            canonicalExpected: canon === 'https://tamayuz10x.com/' + (language==='en'?'en/':'') + 'reflection-al-hadid-loss-gain-and-gratitude' + '.html',
            controls: !!document.querySelector('.tenx-listen-btn, .tenx-stop-btn, .tenx-speed'),
            voiceLayerCoverage: (() => {
              if (language !== 'ar') return true;
              const blocks = [...document.querySelectorAll('article.article-content > h2, article.article-content > p')];
              const stop = blocks.findIndex(e => e.tagName === 'H2' && e.textContent.trim() === 'تنويه تحريري');
              const nodes = [document.querySelector('main h1'),document.querySelector('.article-lead'),...blocks.slice(0,stop)];
              return stop === 23 && nodes.length === 25 && nodes.every(e => e?.getAttribute('data-tenx-speech'));
            })(),
          };
        }""", lang)
        result.update(static)
        result["mobilePass"] = (
            static["lang"] == lang and static["dir"] == ("rtl" if lang == "ar" else "ltr")
            and static["pageWidth"] <= static["viewport"] + 1
            and static["titleConsistent"] and static["h1Visible"] and static["indexable"]
            and static["hreflangCount"] >= 3 and static["languageLink"]
            and static["referencesCount"] == 9 and static["assetsOk"] and static["controls"]
            and static["imageLoaded"] and static["pageDatesMatch"] and static["citationParity"]
            and static["canonicalExpected"] and static["imageAsset"] in (static["ogImage"] or "") and static["voiceLayerCoverage"]
        )
        await page.screenshot(path=str(OUT / f"{SLUG}-release-{lang}-{width}.png"), full_page=True)
        if width == 390:
            await page.locator(".tenx-listen-btn").click()
            await page.wait_for_timeout(120)
            begin = await page.evaluate("""() => ({
                firstSpoken: window.__quranMockSpeech.spoken[0]?.text || '',
                h1: document.querySelector('main h1').textContent.trim(),
                highlightH1: !!document.querySelector('main h1.tenx-reading-now'),
                floating: document.querySelector('.tenx-floating-audio')?.classList.contains('is-active'),
                voiceLang: window.__quranMockSpeech.spoken[0]?.lang,
                firstHasDiacritics: /[\u064B-\u0652]/.test(window.__quranMockSpeech.spoken[0]?.text || ''),
            })""")
            result["speechFirst"] = begin
            await page.locator(".tenx-floating-speed").select_option("1.15")
            await page.wait_for_timeout(150)
            speed = await page.evaluate("""() => ({
                top: document.querySelector('.tenx-speed').value,
                floating: document.querySelector('.tenx-floating-speed').value,
                lastRate: window.__quranMockSpeech.spoken.at(-1)?.rate
            })""")
            await page.locator(".tenx-floating-pause").click()
            paused = await page.locator(".tenx-listen-btn").evaluate("(el) => el.classList.contains('is-paused')")
            await page.locator(".tenx-floating-pause").click()
            resumed = not await page.locator(".tenx-listen-btn").evaluate("(el) => el.classList.contains('is-paused')")
            await page.locator(".tenx-floating-stop").click()
            stopped = await page.evaluate("""() => !document.querySelector('.tenx-reading-now') &&
                !document.querySelector('.tenx-floating-audio').classList.contains('is-active')""")
            await page.locator(".tenx-listen-btn").click()
            ending = await page.evaluate("""() => {
                const data = window.__quranMockSpeech;
                for (let i=0; i<1000; i++) {
                    const previous = data.spoken.length;
                    const active = data.active;
                    if (!active || typeof active.onend !== 'function') break;
                    active.onend();
                    if (data.spoken.length === previous) break;
                }
                const spoken = data.spoken.map(x => x.text).join(' ');
                return {
                    count: data.spoken.length, referencesExcluded: !spoken.includes('quran.ksu.edu.sa') &&
                      !spoken.includes('legacy.quran.com'),
                    navigationExcluded: !spoken.includes('All Qur’anic reflections') && !spoken.includes('جميع التأملات القرآنية'),
                    finalFloatingHidden: !document.querySelector('.tenx-floating-audio').classList.contains('is-active'),
                    versePronunciationSelected: spoken.normalize('NFC').includes('﴿مَا أَصَابَ'.normalize('NFC')) &&
                      spoken.normalize('NFC').includes('﴿لِّكَيْلَا'.normalize('NFC')),
                    noInlineCitationRead: !/\[[0-9]+[،–\s0-9]*\]/u.test(spoken),
                    // A fully vowelled Arabic sentence must not be split at arbitrary
                    // eight-word boundaries: those can force unnatural waqf/wasl.
                    arabicSentenceContinuity: (() => {
                      if (document.documentElement.lang !== 'ar') return true;
                      const texts = data.spoken.map(x => x.text);
                      const sentence = document.querySelector('article.article-content > p[data-tenx-speech]')?.getAttribute('data-tenx-speech') || '';
                      const lettersOnly = value => value.normalize('NFC').replace(/[\u064B-\u065F\u0670]/gu, '');
                      const leadingWords = lettersOnly(sentence).split(/\s+/u).slice(0, 10).join(' ');
                      // Actual Web Speech preparation normalizes Unicode and can remove
                      // terminal tanwin. Check a continuous spoken passage, not
                      // a byte-for-byte match with quoted punctuation.
                      return leadingWords.length > 30 && texts.some(t =>
                        lettersOnly(t).startsWith(leadingWords) &&
                        t.trim().split(/\s+/u).length >= 12
                      );
                    })(),
                };
            }""")
            result["speechControls"] = {"speed": speed, "paused": paused, "resumed": resumed, "stopped": stopped, "end": ending}
            result["speechMockPass"] = (
                bool(begin["firstSpoken"]) and begin["highlightH1"]
                and begin["floating"] and begin["voiceLang"].startswith(lang)
                and (lang != "ar" or begin["firstHasDiacritics"])
                and speed["top"] == "1.15" and speed["floating"] == "1.15" and speed["lastRate"] == 1.15
                and paused and resumed and stopped and ending["referencesExcluded"] and ending["navigationExcluded"]
                and ending["finalFloatingHidden"]
                and (lang != "ar" or (ending["versePronunciationSelected"] and ending["noInlineCitationRead"] and ending["arabicSentenceContinuity"]))
            )
        return result
    finally:
        await page.close()

async def main():
    OUT.mkdir(parents=True, exist_ok=True)
    server = subprocess.Popen(
        ["python3", "-m", "http.server", "8765", "--bind", "127.0.0.1"],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    time.sleep(1)
    results = []
    try:
        async with async_playwright() as pw:
            browser = await pw.chromium.launch(headless=True)
            for lang in ("ar", "en"):
                for width in WIDTHS:
                    try:
                        results.append(await check_one(browser, lang, width))
                    except Exception as exc:
                        results.append({"language": lang, "width": width, "pass": False, "error": str(exc)})
            await browser.close()
    finally:
        server.terminate()
        server.wait(timeout=10)
    mobile = all(r.get("mobilePass", False) for r in results)
    listening = all(r.get("speechMockPass", False) for r in results if r.get("width") == 390) and len([r for r in results if r.get("width") == 390]) == 2
    parity = len(results) == 8 and all(r.get("referencesCount") == 9 for r in results) and len(results[0].get("headings", [])) == len(results[4].get("headings", []))
    summary = {"release_candidate_only": True, "mobile": mobile, "mock_listening": listening,
               "structural_parity": parity, "audible_tts": "NOT VERIFIED (mock only)",
               "editorial_approval": "NOT VERIFIED BY AUTOMATION",
               "publish_authorized": False, "results": results}
    report = OUT / f"{SLUG}-release-qa.json"
    report.write_text(json.dumps(summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({k:v for k,v in summary.items() if k != "results"}, ensure_ascii=False))
    for item in results:
        print(json.dumps({k:v for k,v in item.items() if k in ("language","width","mobilePass","speechMockPass","error")}, ensure_ascii=False))
    if not (mobile and listening and parity):
        raise SystemExit("FAIL: release candidate QA; inspect artifact. No publication authorized.")
    print("PASS: full release candidate technical checks only. Publication remains a separate gated decision.")

if __name__ == "__main__":
    asyncio.run(main())
