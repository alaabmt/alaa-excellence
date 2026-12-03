#!/usr/bin/env python3
"""Mandatory static quality gate for Al-Hadid's reviewed Arabic speech layer.
This verifies spelling fidelity and coverage, NOT audible quality or expert recitation.
"""
from __future__ import annotations
import html
import re
import sys
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SLUG = "reflection-al-hadid-loss-gain-and-gratitude"
PAGE = ROOT / f"{SLUG}.html"
VERIFIED = ROOT / "automation/quran-reflections" / SLUG / "quran-verification.md"
DIACRITICS = re.compile(r"[\u064B-\u065F\u0670\u06D6-\u06ED]")
BIBLIOGRAPHY_MARKERS = re.compile(r"\s*\[(?:[0-9\u0660-\u0669،–\-\s]+)\]\s*$")
TEXT_TAGS = re.compile(r"<(h2|p)([^>]*)>([\s\S]*?)</\1>")
TTS_ATTR = re.compile(r'\bdata-tenx-speech="([^"]+)"')
TITLE = re.compile(r'<h1([^>]*)>([\s\S]*?)</h1>')
LEAD = re.compile(r'<p class="article-lead"([^>]*)>([\s\S]*?)</p>')


def visible_text(source: str) -> str:
    return html.unescape(re.sub(r"<[^>]*>", "", source)).strip()


def normalize(text: str) -> str:
    text = unicodedata.normalize("NFC", text)
    text = DIACRITICS.sub("", text)
    text = BIBLIOGRAPHY_MARKERS.sub("", text)
    return " ".join(text.split())


def speech_value(attrs: str) -> str | None:
    match = TTS_ATTR.search(attrs)
    return html.unescape(match.group(1)) if match else None


def main() -> None:
    errors = []
    source = PAGE.read_text(encoding="utf-8")
    block = re.search(r'<article class="article-content"[\s\S]*?</article>', source)
    if not block:
        sys.exit("FAIL: missing article content")
    all_blocks = list(TEXT_TAGS.finditer(block.group(0)))
    reference_heading = next(
        (index for index, m in enumerate(all_blocks) if visible_text(m.group(3)) == "تنويه تحريري"),
        None,
    )
    if reference_heading != 23:
        errors.append(f"expected 23 spoken article blocks, got disclaimer index {reference_heading}")
    spoken_blocks = all_blocks[:reference_heading] if reference_heading is not None else all_blocks

    title = TITLE.search(source)
    lead = LEAD.search(source)
    entries = []
    for name, match in (("h1", title), ("lead", lead)):
        if match is None:
            errors.append(f"missing {name}")
        else:
            entries.append((name, match.group(1), visible_text(match.group(2))))
    entries.extend((f"article[{i}]/{m.group(1)}", m.group(2), visible_text(m.group(3)))
                   for i, m in enumerate(spoken_blocks))

    if len(entries) != 25:
        errors.append(f"expected 25 speaking elements, got {len(entries)}")

    spoken_text = []
    vowels = 0
    arabic_words = 0
    for name, attrs, visible in entries:
        audio = speech_value(attrs)
        if not audio:
            errors.append(f"{name}: missing hidden speech data")
            continue
        if normalize(audio) != normalize(visible):
            errors.append(f"{name}: vowel-stripped text differs from visible content")
        if re.search(r"[\u064B\u064C\u064D]نْ", audio):
            errors.append(f"{name}: potential duplicated explicit nun after tanwin")
        spoken_text.append(audio)
        for word in audio.split():
            if re.search(r"[\u0621-\u064A]", word):
                arabic_words += 1
                if re.search(r"[\u064B-\u0652\u0670]", word):
                    vowels += 1

    rate = vowels / arabic_words if arabic_words else 0
    if rate < .90:
        errors.append(f"vocalization coverage below 90%: {vowels}/{arabic_words}")

    for m in all_blocks[23:]:
        if speech_value(m.group(2)):
            errors.append("disclaimer/reference elements must have no speech data")

    quran = VERIFIED.read_text(encoding="utf-8")
    for ayah, index in ((22, 4), (23, 6)):
        m = re.search(rf"^{ayah}: (.+)$", quran, re.MULTILINE)
        if not m or len(spoken_blocks) <= index:
            errors.append(f"cannot identify verified Quranic ayah {ayah}")
            continue
        exact = m.group(1).strip()
        actual = visible_text(spoken_blocks[index].group(3))
        speech = speech_value(spoken_blocks[index].group(2)) or ""
        if "﴿" + exact + "﴾" not in actual:
            errors.append(f"ayah {ayah} no longer matches saved verified Quran verbatim")
        if "﴿" + exact + "﴾" not in speech:
            errors.append(f"ayah {ayah} changed in hidden speech text")

    if errors:
        for error in errors:
            print("FAIL:", error)
        raise SystemExit("QURAN HIDDEN SPEECH GATE: FAILED")
    print(f"PASS: 25/25 Arabic speaking elements bound and orthographically identical; {vowels}/{arabic_words} words vocalized ({rate:.1%}).")
    print("PASS: Quran 57:22–23 exact originals in visible and hidden speech, citation notes excluded from narration.")
    print("PASS: no disclaimer/bibliography speaking overrides. Audible TTS pronunciation quality remains NOT VERIFIED.")

if __name__ == "__main__":
    main()
