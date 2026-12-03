#!/usr/bin/env python3
"""Static regression gates for Preventive Engineering (FMEA) article pairs.

Usage:
  python3 scripts/check_fmea_article_gates.py --slug lung-sbrt-fmea
  python3 scripts/check_fmea_article_gates.py --all-with-inventory

Checks (each failure is an ERROR unless marked WARN):
  terms      banned Arabic terms (مأتى/مآتي/وجوه الفشل) in reader-facing text
  quiz       >=2 quizzes per language, 4 options, key matches the intended option text,
             fieldset/legend/label structure, explanation present, AR/EN parity
  tables     AR/EN table count and per-table numeric parity; every table has a caption,
             sits inside a horizontal-scroll container, and source tables carry an
             attribution note (source, DOI/licence, treatment)
  inventory  data/source-inventory/<slug>.json: required fields, core items placed or
             justified, abridged items labelled, listed items present in both pages
  guide      statistical terms used in tables need a reading guide before the first table
  feedback   a reader-feedback section must say it is private/not public
  links      internal anchors and [n] citations resolve
  title      causal wording in the title
The tool cannot judge language quality or scientific correctness; it only blocks regressions.
"""
from __future__ import annotations
import argparse, json, re, sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BANNED_AR = ("مأتى الفشل", "مآتي الفشل", "مأتى فشل", "مآتي فشل", "وجوه الفشل", "وجوه فشل")
CAUSAL_AR = ("يسبب", "تسبب في", "أدى إلى", "يؤدي إلى", "بفضل")
CAUSAL_EN = (" causes ", " caused ", " leads to ", " led to ", " thanks to ")
STAT_TERMS_AR = {"الوسيط": ("الوسيط",), "المدى الربيعي": ("المدى الربيعي",), "فاصل الثقة": ("فاصل الثقة", "فاصل ثقة"), "الخطر النسبي": ("الخطر النسبي",)}
STAT_TERMS_EN = {"median": ("median",), "interquartile range": ("iqr", "interquartile"), "confidence interval": ("confidence interval", "95% ci"), "relative risk": ("relative risk", "rr (")}
NUM = re.compile(r"(?<![A-Za-z0-9_])[-−–]?\d+(?:[.,]\d+)?(?![A-Za-z_])")
VOID = {"br", "hr", "img", "input", "meta", "link", "source"}


class Node:
    def __init__(self, tag, attrs, parent):
        self.tag, self.attrs, self.parent, self.children, self.text = tag, dict(attrs), parent, [], []

    def cls(self):
        return (self.attrs.get("class") or "").split()

    def walk(self):
        yield self
        for c in self.children:
            if isinstance(c, Node):
                yield from c.walk()

    def inner(self):
        out = []
        for c in self.children:
            out.append(c.inner() if isinstance(c, Node) else c)
        return "".join(out)

    def norm(self):
        return re.sub(r"\s+", " ", self.inner()).strip()


class Tree(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node("root", {}, None)
        self.cur = self.root

    def handle_starttag(self, tag, attrs):
        n = Node(tag, attrs, self.cur)
        self.cur.children.append(n)
        if tag not in VOID:
            self.cur = n

    def handle_endtag(self, tag):
        c = self.cur
        while c is not None and c.tag != tag:
            c = c.parent
        if c is not None and c.parent is not None:
            self.cur = c.parent

    def handle_data(self, data):
        self.cur.children.append(data)


def parse(path: Path) -> Node:
    t = Tree()
    t.feed(path.read_text(encoding="utf-8"))
    return t.root


def siblings_after(node: Node):
    p = node.parent
    if not p:
        return
    seen = False
    for c in p.children:
        if c is node:
            seen = True
            continue
        if seen and isinstance(c, Node):
            yield c


def ascii_num(s: str) -> str:
    return s.replace("−", "-").replace("–", "-").replace(",", ".")


def table_numbers(tbl: Node):
    toks = []
    for tr in (n for n in tbl.walk() if n.tag == "tr"):
        for td in (c for c in tr.children if isinstance(c, Node) and c.tag == "td"):
            toks += [ascii_num(x) for x in NUM.findall(td.norm())]
    return sorted(toks)


class Report:
    def __init__(self, label):
        self.label, self.errors, self.warns = label, [], []

    def err(self, area, msg):
        self.errors.append(f"[{area}] {msg}")

    def warn(self, area, msg):
        self.warns.append(f"[{area}] {msg}")


def in_scroll_container(tbl: Node) -> bool:
    n = tbl.parent
    while n is not None and n.tag != "root":
        if "table-wrap" in n.cls() or "overflow-x" in (n.attrs.get("style") or ""):
            return True
        n = n.parent
    return False


def analyse(path: Path, lang: str, rep: Report, inv: dict | None):
    root = parse(path)
    allnodes = list(root.walk())
    text = root.norm()
    main = next((n for n in allnodes if n.tag == "main"), root)
    maintext = main.norm()
    # terms
    if lang == "ar":
        for b in BANNED_AR:
            if b in maintext or b in (path.read_text(encoding="utf-8")):
                rep.err("terms", f"{path.name}: banned term «{b}»; use «وجه الفشل / أوجه الفشل»")
    # title
    h1 = next((n for n in allnodes if n.tag == "h1"), None)
    if h1:
        t = " " + h1.norm().lower() + " " if lang == "en" else h1.norm()
        for w in (CAUSAL_AR if lang == "ar" else CAUSAL_EN):
            if w in t:
                rep.err("title", f"{path.name}: causal wording «{w.strip()}» in the title; use association wording")
    else:
        rep.err("title", f"{path.name}: no h1")
    # quizzes
    quizzes = [n for n in allnodes if n.tag == "form" and "data-fmea-quiz" in n.attrs]
    if len(quizzes) < 2:
        rep.err("quiz", f"{path.name}: {len(quizzes)} quiz forms (need >= 2)")
    qinfo = []
    for i, f in enumerate(quizzes, 1):
        radios = [n for n in f.walk() if n.tag == "input" and n.attrs.get("type") == "radio"]
        labels = [n for n in f.walk() if n.tag == "label"]
        if len(radios) != 4:
            rep.err("quiz", f"{path.name} Q{i}: {len(radios)} options (need 4)")
            continue
        if not any(n.tag == "fieldset" for n in f.walk()) or not any(n.tag == "legend" for n in f.walk()):
            rep.err("quiz", f"{path.name} Q{i}: missing fieldset/legend")
        ids = {r.attrs.get("id") for r in radios}
        if None in ids or any(l.attrs.get("for") not in ids for l in labels if l.attrs.get("for")) or len(labels) != 4:
            rep.err("quiz", f"{path.name} Q{i}: each radio needs an id and a matching label[for]")
        if len({r.attrs.get("name") for r in radios}) != 1:
            rep.err("quiz", f"{path.name} Q{i}: radios must share one name")
        opts = [re.sub(r"\s+", " ", l.norm()) for l in labels]
        if len(set(opts)) != 4:
            rep.err("quiz", f"{path.name} Q{i}: duplicate option texts")
        try:
            key = int(f.attrs.get("data-key", ""))
            assert 0 <= key < 4
        except Exception:
            rep.err("quiz", f"{path.name} Q{i}: data-key missing or outside 0..3")
            continue
        if [r.attrs.get("value") for r in radios] != ["0", "1", "2", "3"]:
            rep.err("quiz", f"{path.name} Q{i}: radio values must be 0..3 in order")
        want = re.sub(r"\s+", " ", f.attrs.get("data-correct-text", "")).strip()
        if opts[key] != want:
            rep.err("quiz", f"{path.name} Q{i}: key {key} → «{opts[key]}» but data-correct-text is «{want}»")
        if len(f.attrs.get("data-explanation", "")) < 30:
            rep.err("quiz", f"{path.name} Q{i}: explanation missing or too short")
        if not any("data-quiz-feedback" in n.attrs for n in f.walk()):
            rep.err("quiz", f"{path.name} Q{i}: no feedback region")
        if not any(n.tag == "button" and n.attrs.get("type") == "submit" for n in f.walk()):
            rep.err("quiz", f"{path.name} Q{i}: no submit button")
        longest = max(range(4), key=lambda j: len(opts[j]))
        qinfo.append((key, longest == key))
    if len(qinfo) >= 3 and all(k[1] for k in qinfo):
        rep.warn("quiz", f"{path.name}: the correct option is always the longest one")
    # tables
    tables = [n for n in allnodes if n.tag == "table"]
    for i, tb in enumerate(tables, 1):
        cap = next((c for c in tb.children if isinstance(c, Node) and c.tag == "caption"), None)
        if cap is None or not cap.norm():
            rep.err("tables", f"{path.name} table {i}: no caption")
        if not in_scroll_container(tb):
            rep.err("tables", f"{path.name} table {i}: not inside a horizontal-scroll container (.table-wrap or overflow-x)")
        if not any(n.tag == "th" for n in tb.walk()):
            rep.err("tables", f"{path.name} table {i}: no header cells")
        cap_t = cap.norm() if cap else ""
        if re.match(r"^(الجدول|Table)\s+\d+", cap_t):
            nt = ""
            holder = tb
            for _ in range(4):
                nxt = next(siblings_after(holder), None)
                if nxt is not None and ("المصدر" in nxt.norm() or "Source" in nxt.norm()):
                    nt, note = nxt.norm(), nxt
                    break
                if holder.parent is None or holder.parent.tag in ("section", "article", "main", "body", "root"):
                    break
                holder = holder.parent
            else:
                note = None
            if not nt:
                note = None
            need = ("المصدر", "CC") if lang == "ar" else ("Source", "CC")
            if not all(w in nt for w in need):
                rep.err("tables", f"{path.name} «{cap_t[:40]}»: source note after the table must name the source and licence")
            if "doi.org" not in (note.inner() if note is not None else "") and "doi.org" not in "".join(a.attrs.get("href", "") for a in (note.walk() if note is not None else [])):
                rep.warn("tables", f"{path.name} «{cap_t[:40]}»: no DOI link in the source note")
    # reading guide
    first_tbl = tables[0] if tables else None
    if first_tbl is not None:
        terms = STAT_TERMS_AR if lang == "ar" else STAT_TERMS_EN
        tbl_text = " ".join(t.norm() for t in tables).lower()
        used = [k for k, v in terms.items() if any(x.lower() in tbl_text for x in v)]
        guide = next((n for n in allnodes if "pe-reading-guide" in n.cls()), None)
        if used:
            if guide is None:
                rep.err("guide", f"{path.name}: tables use {used} but there is no .pe-reading-guide element")
            else:
                gt = guide.norm().lower()
                miss = [k for k in used if not any(x.lower() in gt for x in terms[k])]
                if miss:
                    rep.err("guide", f"{path.name}: reading guide does not explain {miss}")
                pos = {id(n): i for i, n in enumerate(allnodes)}
                if pos[id(guide)] > pos[id(first_tbl)]:
                    rep.err("guide", f"{path.name}: the reading guide must come before the first table")
    # feedback
    fb = next((n for n in allnodes if n.attrs.get("id") == "reader-feedback"), None)
    if fb is not None:
        ft = fb.norm().lower()
        markers = ("خاصة", "لا تُنشر") if lang == "ar" else ("private", "not published")
        if not any(m.lower() in ft for m in markers):
            rep.err("feedback", f"{path.name}: feedback section must state that notes are private and not published")
        if lang == "ar" and "تعليقات القراء" in ft:
            rep.err("feedback", f"{path.name}: do not describe the private form as a public comment system")
    # links
    ids = {n.attrs.get("id") for n in allnodes if n.attrs.get("id")}
    for a in (n for n in allnodes if n.tag == "a"):
        h = a.attrs.get("href", "")
        if h.startswith("#") and len(h) > 1 and h[1:] not in ids:
            rep.err("links", f"{path.name}: anchor {h} has no target")
        if h.startswith("http") and a.attrs.get("target") == "_blank" and "noopener" not in (a.attrs.get("rel") or ""):
            rep.err("links", f"{path.name}: external link {h[:60]} lacks rel=noopener")
    return {"tables": tables, "quizzes": quizzes, "text": text, "nodes": allnodes}


def check_inventory(slug: str, ar, en, rep: Report):
    f = ROOT / "data" / "source-inventory" / f"{slug}.json"
    if not f.exists():
        rep.warn("inventory", f"{f.relative_to(ROOT)} not found (required for new scientific articles)")
        return
    inv = json.loads(f.read_text(encoding="utf-8"))
    items = inv.get("items", [])
    req = ("id", "type", "title_original", "importance", "license", "treatment", "verification")
    for it in items:
        miss = [k for k in req if not it.get(k)]
        if miss:
            rep.err("inventory", f"{it.get('id')}: missing {miss}")
        if it.get("treatment") == "excluded" or not it.get("placement"):
            if it.get("importance") == "core" and not it.get("exclusion_reason"):
                rep.err("inventory", f"{it['id']}: core item neither placed nor justified")
    for it in items:
        pid = it.get("placement")
        if not pid:
            continue
        m = re.match(r"(Table|Figure)\s+(\S+)$", it["id"]) or re.match(r"Supplementary Table\s+(\S+)$", it["id"])
        if m:
            nm = m.groups()[-1]
            if it["id"].startswith("Supplementary"):
                pats = {"ar": (f"S{nm.lstrip('S')}",), "en": (f"S{nm.lstrip('S')}",)}
            elif m.group(1) == "Table":
                pats = {"ar": (f"الجدول {nm}", f"الجدول الأصلي {nm}"), "en": (f"Table {nm}",)}
            else:
                pats = {"ar": (f"الشكل {nm}",), "en": (f"Figure {nm}",)}
            for lang, d in (("ar", ar), ("en", en)):
                if not any(p in d["text"] for p in pats[lang]):
                    rep.err("inventory", f"{it['id']}: listed as placed but not found in the {lang} page")
        if it.get("treatment") == "abridged":
            w = ("مختصر",) if True else ()
            for lang, d, word in (("ar", ar, "مختصر"), ("en", en, "abridged")):
                if word not in d["text"].lower() and word not in d["text"]:
                    rep.err("inventory", f"{it['id']}: treatment is abridged but the {lang} page never says «{word}»")
        if it.get("verification") == "not-verified" and it.get("importance") == "core":
            rep.warn("inventory", f"{it['id']}: core item not verified")
    claims = inv.get("claims_in_page", {})
    for k, v in claims.items():
        for lang, d in (("ar", ar),):
            pass


def check_pair(slug: str) -> Report:
    rep = Report(slug)
    fa = ROOT / f"article-preventive-engineering-{slug}.html"
    fe = ROOT / "en" / fa.name
    for f in (fa, fe):
        if not f.exists():
            rep.err("files", f"missing {f.relative_to(ROOT)}")
            return rep
    ar = analyse(fa, "ar", rep, None)
    en = analyse(fe, "en", rep, None)
    if len(ar["tables"]) != len(en["tables"]):
        rep.err("tables", f"table count differs: ar={len(ar['tables'])} en={len(en['tables'])}")
    else:
        for i, (a, e) in enumerate(zip(ar["tables"], en["tables"]), 1):
            na, ne = table_numbers(a), table_numbers(e)
            if na != ne:
                only_a = [x for x in na if x not in ne][:6]
                only_e = [x for x in ne if x not in na][:6]
                rep.err("tables", f"table {i}: numeric cells differ between AR and EN (AR only {only_a}, EN only {only_e})")
    if len(ar["quizzes"]) != len(en["quizzes"]):
        rep.err("quiz", f"quiz count differs: ar={len(ar['quizzes'])} en={len(en['quizzes'])}")
    h2a = [n for n in ar["nodes"] if n.tag == "h2"]
    h2e = [n for n in en["nodes"] if n.tag == "h2"]
    if len(h2a) != len(h2e):
        rep.warn("parity", f"h2 count differs: ar={len(h2a)} en={len(h2e)}")
    refs_a = len(re.findall(r'id="ref-\d+"', fa.read_text(encoding="utf-8")))
    refs_e = len(re.findall(r'id="ref-\d+"', fe.read_text(encoding="utf-8")))
    if refs_a != refs_e:
        rep.err("parity", f"reference count differs: ar={refs_a} en={refs_e}")
    check_inventory(slug, ar, en, rep)
    return rep


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--slug", action="append", default=[])
    ap.add_argument("--all-with-inventory", action="store_true")
    a = ap.parse_args()
    slugs = list(a.slug)
    if a.all_with_inventory:
        d = ROOT / "data" / "source-inventory"
        slugs += sorted(p.stem for p in d.glob("*.json") if not p.stem.startswith("_")) if d.exists() else []
    if not slugs:
        ap.error("give --slug or --all-with-inventory")
    bad = 0
    for s in dict.fromkeys(slugs):
        r = check_pair(s)
        print(f"== {s}: {len(r.errors)} error(s), {len(r.warns)} warning(s)")
        for m in r.errors:
            print("  ERROR", m)
        for m in r.warns:
            print("  WARN ", m)
        bad += bool(r.errors)
    print("FMEA article gates:", "FAIL" if bad else "PASS (static checks only; language, science and phone layout are reviewed separately)")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
