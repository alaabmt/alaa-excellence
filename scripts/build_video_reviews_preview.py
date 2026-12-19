#!/usr/bin/env python3
"""Build the bilingual PREVIEW pair for the AI video-review hub.

Reads data/video-reviews-preview.json and writes:
  ai-video-reviews-preview.html      (ar, rtl)
  en/ai-video-reviews-preview.html   (en, ltr)

Preview pages are noindex, not linked from navigation and not in the sitemap.
Only YouTube oEmbed metadata (title, channel, thumbnail) is used; no review
text is generated here. Run from the repository root.
"""
import html, json, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = json.loads((ROOT / "data/video-reviews-preview.json").read_text(encoding="utf8"))
SLUG = "ai-video-reviews-preview.html"
BASE = "https://tamayuz10x.com"
e = html.escape

TOPICS = {
    "leadership": {"ar": "قيادة", "en": "Leadership"},
    "governance": {"ar": "حوكمة", "en": "Governance"},
    "training": {"ar": "تدريب", "en": "Training"},
}

T = {
 "ar": {
  "lang": "ar", "dir": "rtl", "home": "/", "prefix": "", "css": "assets/css/style.css",
  "other_href": "/en/" + SLUG, "other_label": "English", "other_lang": "en",
  "brand": "التميّز 10X", "author": "الدكتور علاء محمد أحمد",
  "nav": [("/", "الرئيسية"), ("/articles.html", "المقالات"), ("/agentic-ai-10x.html", "Agentic AI 10X"), ("/research.html", "الأبحاث والمنشورات")],
  "title": "نموذج: مراجعات فيديو الذكاء الاصطناعي | التميّز 10X",
  "desc": "نموذج تصميم داخلي لصفحة مراجعات فيديو الذكاء الاصطناعي المُساعِد. لا يتضمن أي مراجعة منشورة.",
  "kicker": "نموذج تصميم · غير منشور",
  "h1": "مراجعات فيديو الذكاء الاصطناعي المُساعِد",
  "lead": "فيديوهات اخترناها من يوتيوب، وبجانب كل فيديو ما يهم القائد: ما قاله الفيديو، وما تحققنا منه، وما نقترحه، وأي ركيزة من ركائز 10X يمسّها.",
  "banner_h": "هذا نموذج للشكل فقط",
  "banner_p": "الفيديوهات الثلاثة أدناه حقيقية، وعنوان كل منها وقناته وصورته من يوتيوب. لكن لم نشاهد أيًّا منها ولم نقرأ نصه، لأن يوتيوب لا يتيح ذلك من بيئة العمل الحالية. لذلك لا توجد مراجعة مكتوبة، ولا تاريخ نشر مؤكد. ستُملأ حقول المراجعة بعد المشاهدة الفعلية.",
  "fields_h": "ماذا ستتضمن كل مراجعة",
  "fields_cap": "حقول بطاقة المراجعة",
  "fields_cols": ("الحقل", "ما يُكتب فيه"),
  "fields": [
    ("ما قاله الفيديو", "ثلاثة أسطر بصياغتنا، دون نقل نص المتحدث."),
    ("ما تحققنا منه", "ما وجدنا له مصدرًا مستقلًا، وما بقي ادعاءً من المتحدث."),
    ("القرار", "استخدمه الآن، أو جرّبه، أو راقبه، أو تجاهله."),
    ("الصلة بـ10X", "الركيزة التي تتأثر، وفرصة للتدريب."),
  ],
  "cards_h": "فيديوهات هذا الأسبوع",
  "checked": "تاريخ الفحص: 19 ديسمبر 2026",
  "pub": "تاريخ نشر الفيديو: لم نتحقق منه",
  "status_l": "حالة المراجعة",
  "status": "لم تُكتب بعد: لم نشاهد الفيديو ولم نقرأ نصه",
  "watch": "شاهد على يوتيوب ↗",
  "alt": "الصورة المصغّرة لفيديو «{t}» على قناة {c}",
  "chan": "القناة",
  "empty": ["ما قاله الفيديو", "ما تحققنا منه", "القرار"],
  "slot": "—  ستُكتب بعد المشاهدة",
  "limits_h": "حدود هذه الصفحة",
  "limits": "نعرض الفيديو بروابطه الأصلية على يوتيوب، ولا ننسخ محتواه. والمراجعة رأينا نحن، وليست بديلًا عن مشاهدة الفيديو. وما لم نستطع التحقق منه نكتبه صراحة، ولا نبني حكمًا على عنوان الفيديو وحده.",
  "foot": "© الدكتور علاء محمد أحمد — التميّز 10X", "back": "العودة إلى Agentic AI 10X", "back_href": "/agentic-ai-10x.html",
 },
 "en": {
  "lang": "en", "dir": "ltr", "home": "/en/", "prefix": "/en", "css": "../assets/css/style.css",
  "other_href": "/" + SLUG, "other_label": "العربية", "other_lang": "ar",
  "brand": "Tamayuz 10X", "author": "Dr. Alaa Mohammad Ahmed",
  "nav": [("/en/", "Home"), ("/en/articles.html", "Articles"), ("/en/agentic-ai-10x.html", "Agentic AI 10X"), ("/en/research.html", "Research")],
  "title": "Preview: AI video reviews | Tamayuz 10X",
  "desc": "An internal design preview of the agentic AI video-review page. It contains no published reviews.",
  "kicker": "Design preview · Not published",
  "h1": "Agentic AI video reviews",
  "lead": "Videos we picked from YouTube. Beside each one is what a leader needs: what the video says, what we checked, what we suggest, and which 10X pillar it touches.",
  "banner_h": "This preview shows the layout only",
  "banner_p": "The three videos below are real, and each title, channel and thumbnail comes from YouTube. But we have not watched any of them or read a transcript, because YouTube does not allow that from our working environment. So there is no written review and no confirmed publication date. The review fields will be filled in after we actually watch each video.",
  "fields_h": "What each review will contain",
  "fields_cap": "Fields on a review card",
  "fields_cols": ("Field", "What goes in it"),
  "fields": [
    ("What the video says", "Three lines in our own words, without copying the speaker."),
    ("What we checked", "What we found an independent source for, and what remains the speaker's claim."),
    ("Decision", "Use now, try, watch, or ignore."),
    ("10X relevance", "The pillar it affects, plus a training opportunity."),
  ],
  "cards_h": "This week's videos",
  "checked": "Checked: December 19, 2026",
  "pub": "Video publication date: not verified",
  "status_l": "Review status",
  "status": "Not written yet: we have not watched the video or read its transcript",
  "watch": "Watch on YouTube ↗",
  "alt": "Thumbnail of the video “{t}” on the channel {c}",
  "chan": "Channel",
  "empty": ["What the video says", "What we checked", "Decision"],
  "slot": "—  To be written after viewing",
  "limits_h": "Limits of this page",
  "limits": "We link to each video on YouTube and do not copy its content. A review is our own judgment and does not replace watching the video. Anything we could not verify is stated plainly, and we never judge a video by its title alone.",
  "foot": "© Dr. Alaa Mohammad Ahmed — Tamayuz 10X", "back": "Back to Agentic AI 10X", "back_href": "/en/agentic-ai-10x.html",
 },
}

CSS = ("""
.vr-hero{background:linear-gradient(145deg,#102e4d,#174c69);color:#fff;padding:56px 20px}
.vr-hero .container{max-width:920px}.vr-hero h1{color:#fff;font-size:clamp(1.9rem,4.6vw,3.2rem);line-height:1.35;margin:10px 0}
.vr-hero p{color:#e5edf6;line-height:1.9;font-size:1.1rem}
.vr-wrap{max-width:960px;margin:auto;padding:40px 20px 72px}
.vr-wrap h2{margin:34px 0 14px;color:#103d60;font-size:1.6rem}
.vr-banner{padding:20px 22px;background:#fff9eb;border-inline-start:4px solid #b48a46;border-radius:12px;line-height:1.9}
.vr-banner h2{margin:0 0 8px;font-size:1.25rem}.vr-banner p{margin:0;color:#334155}
.vr-table{width:100%;border-collapse:collapse;line-height:1.7;table-layout:fixed}
.vr-table th,.vr-table td{border:1px solid #dbe4ea;padding:10px 12px;vertical-align:top;text-align:start}
.vr-table th{background:#eef5f9;color:#103d60}.vr-table th[scope=row]{width:32%}
.vr-table caption{caption-side:top;font-weight:800;color:#103d60;padding:6px 0;text-align:start}
.vr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px}
.vr-card{border:1px solid #dbe4ea;border-radius:14px;overflow:hidden;background:#fff;display:flex;flex-direction:column}
.vr-card img{display:block;width:100%;aspect-ratio:16/9;object-fit:contain;background:#eef5f9}
.vr-body{padding:16px 18px 20px;display:flex;flex-direction:column;gap:10px;flex:1}
.vr-tag{align-self:flex-start;padding:2px 10px;border-radius:999px;background:#eef5f9;border:1px solid #b9cfdd;color:#103d60;font-size:.82rem;font-weight:700}
.vr-card h3{margin:0;font-size:1.1rem;line-height:1.6;color:#103d60}
.vr-meta{margin:0;color:#475569;font-size:.95rem;line-height:1.7}
.vr-status{margin:0;padding:8px 10px;background:#fff4f2;border:1px solid #f0c9c2;border-radius:8px;color:#7a2e22;font-size:.92rem;line-height:1.7}
.vr-slots{margin:0;padding:0;list-style:none;font-size:.95rem;line-height:1.7;color:#64748b}
.vr-slots b{color:#103d60}
.vr-watch{margin-top:auto;display:inline-block;padding:10px 14px;border-radius:10px;background:#103d60;color:#fff;text-align:center;font-weight:700;text-decoration:none}
@media(max-width:560px){.vr-hero{padding:40px 16px}.vr-wrap{padding:28px 16px 56px}.vr-table{font-size:.9rem}.vr-table th,.vr-table td{padding:8px 6px}}
""").strip().replace("\n", "")

def build(lang):
    t = T[lang]
    url = f"{BASE}{t['prefix']}/{SLUG}"
    ar_url, en_url = f"{BASE}/{SLUG}", f"{BASE}/en/{SLUG}"
    nav = "".join(f'<a href="{h}">{e(l)}</a>' for h, l in t["nav"])
    rows = "".join(f'<tr><th scope="row">{e(a)}</th><td>{e(b)}</td></tr>' for a, b in t["fields"])
    cards = []
    for v in DATA["videos"]:
        alt = t["alt"].format(t=v["title"], c=v["channel"])
        slots = "".join(f'<li><b>{e(s)}:</b> {e(t["slot"])}</li>' for s in t["empty"])
        cards.append(
            f'<article class="vr-card"><a href="https://www.youtube.com/watch?v={v["id"]}" target="_blank" rel="noopener">'
            f'<img src="https://i.ytimg.com/vi/{v["id"]}/mqdefault.jpg" alt="{e(alt)}" width="320" height="180" loading="lazy" decoding="async"></a>'
            f'<div class="vr-body"><span class="vr-tag">{e(TOPICS[v["topic"]][lang])}</span>'
            f'<h3><bdi dir="ltr">{e(v["title"])}</bdi></h3>'
            f'<p class="vr-meta">{e(t["chan"])}: <bdi dir="ltr">{e(v["channel"])}</bdi><br>{e(t["checked"])}<br>{e(t["pub"])}</p>'
            f'<p class="vr-status"><strong>{e(t["status_l"])}:</strong> {e(t["status"])}</p>'
            f'<ul class="vr-slots">{slots}</ul>'
            f'<a class="vr-watch" href="https://www.youtube.com/watch?v={v["id"]}" target="_blank" rel="noopener">{e(t["watch"])}</a></div></article>')
    return f'''<!DOCTYPE html><html lang="{t["lang"]}" dir="{t["dir"]}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{e(t["title"])}</title><meta name="description" content="{e(t["desc"])}"><meta name="robots" content="noindex,nofollow"><link rel="canonical" href="{url}"><link rel="alternate" hreflang="ar" href="{ar_url}"><link rel="alternate" hreflang="en" href="{en_url}"><link rel="alternate" hreflang="x-default" href="{ar_url}"><link rel="stylesheet" href="{t["css"]}"><style>{CSS}</style></head><body><header class="site-header"><div class="topbar"><div class="container topbar-inner"><div class="lang-switch"><a href="{t["other_href"]}" hreflang="{t["other_lang"]}">{e(t["other_label"])}</a></div></div></div><div class="container brand-row"><a class="brand" href="{t["home"]}"><img class="brand-logo" src="/assets/images/file_0000000047188210ac6952e999d2eda7.png" alt="{e(t["brand"])}"><div><strong>{e(t["brand"])}</strong><small>{e(t["author"])}</small></div></a><button class="menu-toggle" aria-label="Menu">☰</button></div><nav class="main-nav"><div class="container nav-links">{nav}</div></nav></header><main><section class="vr-hero"><div class="container"><span>{e(t["kicker"])}</span><h1>{e(t["h1"])}</h1><p>{e(t["lead"])}</p></div></section><div class="vr-wrap"><div class="vr-banner" role="note"><h2>{e(t["banner_h"])}</h2><p>{e(t["banner_p"])}</p></div><h2>{e(t["fields_h"])}</h2><table class="vr-table"><caption>{e(t["fields_cap"])}</caption><thead><tr><th scope="col">{e(t["fields_cols"][0])}</th><th scope="col">{e(t["fields_cols"][1])}</th></tr></thead><tbody>{rows}</tbody></table><h2>{e(t["cards_h"])}</h2><div class="vr-grid">{"".join(cards)}</div><h2>{e(t["limits_h"])}</h2><p>{e(t["limits"])}</p></div></main><footer class="site-footer"><div class="container"><p>{e(t["foot"])}</p><a href="{t["back_href"]}">{e(t["back"])}</a></div></footer><script src="/assets/js/main.js"></script></body></html>
'''

if __name__ == "__main__":
    (ROOT / SLUG).write_text(build("ar"), encoding="utf8")
    (ROOT / "en" / SLUG).write_text(build("en"), encoding="utf8")
    print("wrote", SLUG, "and en/" + SLUG)
