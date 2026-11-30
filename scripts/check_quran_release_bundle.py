#!/usr/bin/env python3
"""Check an unpublished Al-Hadid release bundle; never publish content."""
import json
import re
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from PIL import Image

SLUG = "reflection-al-hadid-loss-gain-and-gratitude"
DATE = "2026-11-30"
ROOT = Path(__file__).resolve().parents[1]
URLS = {
    "ar": f"https://tamayuz10x.com/{SLUG}.html",
    "en": f"https://tamayuz10x.com/en/{SLUG}.html",
}
EXPECTED_REFERENCES = [
    "https://quran.ksu.edu.sa/tafseer/katheer/sura57-aya22.html",
    "https://quran.ksu.edu.sa/tafseer/katheer/sura57-aya23.html",
    "https://quran.ksu.edu.sa/tafseer/saadi/sura57-aya20.html",
    "https://quran.ksu.edu.sa/tafseer/saadi/sura57-aya21.html",
    "https://quran.ksu.edu.sa/tafseer/saadi/sura57-aya24.html",
    "https://quran.ksu.edu.sa/tafseer/qortobi/sura57-aya23.html",
    "https://quran.ksu.edu.sa/tafseer/tabary/sura57-aya23.html",
    "https://quran.ksu.edu.sa/tafseer/saadi/sura57-aya23.html",
    "https://legacy.quran.com/57/22-23",
]

class Doc(HTMLParser):
    def __init__(self, source):
        super().__init__(convert_charrefs=True)
        self.meta = {}
        self.links = []
        self.headings = []
        self.data = []
        self.feed(source)

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if tag == "meta":
            self.meta[attrs.get("property") or attrs.get("name")] = attrs.get("content")
        if tag == "link":
            self.links.append(attrs)
        if tag in ("h1", "h2"):
            self.data.append([tag, ""])
        if tag == "script" and attrs.get("type") == "application/ld+json":
            self.data.append(["jsonld", ""])

    def handle_data(self, data):
        if self.data:
            self.data[-1][1] += data

    def handle_endtag(self, tag):
        if self.data and self.data[-1][0] == tag:
            self.headings.append(tuple(self.data.pop()))
        if self.data and self.data[-1][0] == "jsonld" and tag == "script":
            self.headings.append(tuple(self.data.pop()))

def fail(errors):
    for error in errors:
        print("FAIL:", error)
    raise SystemExit(f"QURAN RELEASE BUNDLE: {len(errors)} blocking errors. Never publish.")

def main():
    errors = []
    pages = {}
    dates = json.loads((ROOT / "data/article-publication-dates.json").read_text())
    topics = json.loads((ROOT / "data/quranic-reflection-topics.json").read_text())
    manifest = json.loads((ROOT / "data/article-covers.json").read_text())
    matches = [c for c in manifest["cards"] if c["slug"] == SLUG]
    if len(matches) != 1:
        errors.append("expected exactly one bilingual cover manifest entry")
    registrations = [r for r in topics["reflections"] if r["slug"] == SLUG]
    if len(registrations) != 1:
        errors.append("expected exactly one topic registry entry")
    elif registrations[0]["publication_status"] not in (
        "staged_release_candidate_pending_final_quality_gate_not_published",
        "release_approved_pending_live_verification",
        "published_live_verified_pending_audible",
        "repository_published_pages_deployed_http_pending",
    ):
        errors.append("Al-Hadid registry status is neither staged, approved pending live verification nor live verified")

    for language in ("ar", "en"):
        relative = (Path("en") if language == "en" else Path(".")) / (SLUG + ".html")
        source = (ROOT / relative).read_text(encoding="utf-8")
        pages[language] = source
        parsed = Doc(source)
        canonical = [l.get("href") for l in parsed.links if l.get("rel") == "canonical"]
        alts = {l.get("hreflang"): l.get("href") for l in parsed.links if l.get("rel") == "alternate"}
        parsed_ld = re.search(r'<script type="application/ld\+json">(.*?)</script>', source, re.S)
        if not parsed_ld:
            errors.append(f"{language}: no Article JSON-LD")
            continue
        schema = json.loads(parsed_ld.group(1))
        h1 = re.search(r"<h1(?:\s+[^>]*)?>(.*?)</h1>", source, re.S)
        title = re.search(r"<title>(.*?)</title>", source, re.S)
        h1text = (h1.group(1) if h1 else "").strip()
        if not title or not title.group(1).startswith(h1text + " | "):
            errors.append(f"{language}: title / H1 discrepancy")
        for check, actual in {
            "schema.headline": schema.get("headline"),
            "og:title": parsed.meta.get("og:title"),
            "twitter:title": parsed.meta.get("twitter:title"),
        }.items():
            if actual != h1text:
                errors.append(f"{language}: {check} does not match H1")
        if canonical != [URLS[language]] or schema.get("url") != URLS[language]:
            errors.append(f"{language}: canonical/schema URL mismatch")
        if any(alts.get(k) != v for k, v in (("ar", URLS["ar"]), ("en", URLS["en"]), ("x-default", URLS["ar"]))):
            errors.append(f"{language}: missing reciprocal hreflang")
        if parsed.meta.get("robots", "").startswith("noindex"):
            errors.append(f"{language}: page is noindex")
        if parsed.meta.get("article:published_time") != DATE or schema.get("datePublished") != DATE:
            errors.append(f"{language}: publication metadata date mismatch")
        if dates.get(relative.as_posix()) != DATE:
            errors.append(f"{language}: publication-date registry mismatch")
        if schema.get("citation") != EXPECTED_REFERENCES:
            errors.append(f"{language}: Quran and tafsir sources changed")
        if source.count('<ol class="references"') != 1:
            errors.append(f"{language}: missing bibliography container")
        expected_disclaimer = "<h2>تنويه تحريري</h2>" if language == "ar" else "<h2>Editorial Disclaimer</h2>"
        if expected_disclaimer not in source:
            errors.append(f"{language}: mandatory editorial disclaimer missing before references")
        if source.index(expected_disclaimer) > source.index('<ol class="references"'):
            errors.append(f"{language}: editorial disclaimer occurs after bibliography")

        image = f"/assets/previews/story/{SLUG}-{language}.jpg"
        image_path = ROOT / image.lstrip("/")
        cover = matches[0].get(language, {}) if matches else {}
        expected_image_url = "https://tamayuz10x.com" + image + "?v=" + manifest["version"]
        if image not in source or not image_path.is_file():
            errors.append(f"{language}: generated cover missing")
        else:
            try:
                with Image.open(image_path) as im:
                    if im.format != "JPEG" or im.size != (1200, 630):
                        errors.append(f"{language}: wrong cover image dimensions/format")
                if image_path.stat().st_size > manifest["maxBytes"]:
                    errors.append(f"{language}: cover image exceeds byte limit")
            except (OSError, ValueError) as ex:
                errors.append(f"{language}: unreadable cover: {ex}")
        for key, expected in {
            "og:image": expected_image_url,
            "og:image:secure_url": expected_image_url,
            "twitter:image": expected_image_url,
            "og:image:alt": cover.get("alt"),
            "twitter:image:alt": cover.get("alt"),
            "og:image:type": "image/jpeg",
            "og:image:width": "1200",
            "og:image:height": "630",
            "twitter:card": "summary_large_image",
        }.items():
            if parsed.meta.get(key) != expected:
                errors.append(f"{language}: cover metadata {key} mismatch")
        if source.count('<figure class="story-cover">') != 1:
            errors.append(f"{language}: expected exactly one cover")
        if "Dr. Alaa Mohamed Ahmed" in source or "Mohamed" in schema.get("author", {}).get("name", ""):
            errors.append(f"{language}: owner name spelling")
        for index in ("articles.html", "quranic-reflections.html"):
            index_path = ROOT / ("en" if language == "en" else "") / index
            ix = index_path.read_text(encoding="utf-8")
            if ix.count(f'data-href="{SLUG}.html"') != 1:
                errors.append(f"{language}/{index}: expected one card only")
            marker = re.search(r'<article class="article-card"[^>]*data-href="' + re.escape(SLUG) + r'\.html"[\s\S]*?</article>', ix)
            if not marker or 'data-date="' + DATE + '"' not in marker.group(0) or ('datetime="' + DATE + '"') not in marker.group(0):
                errors.append(f"{language}/{index}: card missing release date")

    xml = ET.parse(ROOT / "sitemap.xml")
    live = [el.text for el in xml.iter() if el.tag.endswith("loc")]
    for url in URLS.values():
        if live.count(url) != 1:
            errors.append(f"sitemap: expected one entry for {url}")
    if "مَا أَصَابَ مِن مُّصِيبَةٍ" not in pages["ar"] or "لِّكَيْلَا تَأْسَوْا" not in pages["ar"]:
        errors.append("Arabic Quran verse text lost during HTML conversion")
    if pages["ar"].count("quran.ksu.edu.sa") < 8 or pages["en"].count("quran.ksu.edu.sa") < 8:
        errors.append("tafsir links missing")
    if len(re.findall(r"<h2\b[^>]*>", pages["ar"])) != len(re.findall(r"<h2\b[^>]*>", pages["en"])):
        errors.append("Arabic/English section count differs")
    if errors:
        fail(errors)
    print("PASS: draft release bundle page metadata, indices, source citations, sitemap, cover presence.")
    print("This is a structural test only; Quranic editorial, semantic, TTS audible and real live checks remain separate.")

if __name__ == "__main__":
    main()
