"""Isolated candidate renderer and technical QA. No push or production API.

A technical PASS is not an editorial approval or a permission to publish.
The CLI only constructs a clearly synthetic candidate in a detached worktree.
"""
from __future__ import annotations
import argparse
import hashlib
import html
import json
import os
import re
import subprocess
import sys
import tempfile
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

from .controller import Invalid, require, digest

ROOT = Path(__file__).resolve().parents[2]
BASE = "case-new-zealand-bowel-screening-early-detection"
HOST = "https://tamayuz10x.com"
LANGS = ("ar", "en")
SLUG = re.compile(r"case-[a-z0-9]+(?:-[a-z0-9]+)*")
AR_DISCLAIMER = "الآراء والتحليلات الواردة في هذا المقال تمثل رأي الكاتب وتحليله المهني استنادًا إلى المصادر المشار إليها، ولا تمثل بالضرورة المواقف الرسمية للجهات المذكورة. وللاطلاع على المعلومات والمراجع الأصلية والكاملة والأحدث، يُرجى الرجوع مباشرة إلى المصادر الأصلية والوثائق الرسمية الواردة في قائمة المراجع."
EN_DISCLAIMER = "The views and analysis represent the author's professional interpretation of the cited sources and do not necessarily represent the official positions of the organizations mentioned. Consult the original sources and official documents for complete and current information."

def run(root, *args, timeout=180):
    return subprocess.run(args, cwd=root, check=True, timeout=timeout,
                          capture_output=os.environ.get("TENX_PRIVATE_QA")=="1",
                          env={**os.environ, "TZ":"Asia/Dubai", "GIT_AUTHOR_NAME":"Offline QA",
                          "GIT_AUTHOR_EMAIL":"qa@invalid.example","GIT_COMMITTER_NAME":"Offline QA",
                          "GIT_COMMITTER_EMAIL":"qa@invalid.example"})

def read(root, path):
    return (root / path).read_text(encoding="utf-8")

def write(root,path,value):
    (root/path).write_text(value,encoding="utf-8")

def esc(s):
    return html.escape(s,quote=True)

def js(obj):
    return json.dumps(obj,ensure_ascii=False).replace("<",r"\u003c").replace(">",r"\u003e").replace("&",r"\u0026")

def nonempty(s):
    return isinstance(s,str) and bool(s.strip()) and len(s)<30000

def validate_spec(spec):
    require(isinstance(spec,dict) and set(spec)=={"slug","date","ar","en","references"},"invalid candidate spec")
    slug=spec["slug"]
    require(isinstance(slug,str) and SLUG.fullmatch(slug) and len(slug)<=100,"invalid slug")
    require(spec["date"]==datetime.now(ZoneInfo("Asia/Dubai")).date().isoformat(),"candidate date not today Dubai")
    refs=spec["references"]
    require(isinstance(refs,list) and 1<=len(refs)<=40,"missing references")
    from urllib.parse import urlsplit
    for ref in refs:
        require(isinstance(ref,dict) and set(ref)=={"title","url"} and all(nonempty(v) for v in ref.values()),"bad reference")
        u=urlsplit(ref["url"])
        require(u.scheme=="https" and u.hostname and not u.username and not u.password,"unsafe reference URL")
    for lang in LANGS:
        d=spec[lang]
        require(isinstance(d,dict) and set(d)=={"title","description","intro","sections","cover_title","cover_subtitle","cover_alt"},"invalid edition fields")
        require(all(nonempty(d[k]) for k in ("title","description","intro","cover_subtitle","cover_alt")),"missing edition text")
        require(isinstance(d["cover_title"],list) and 1<=len(d["cover_title"])<=3 and all(nonempty(x) for x in d["cover_title"]),"invalid cover title")
        require(isinstance(d["sections"],list) and 2<=len(d["sections"])<=20,"missing sections")
        for section in d["sections"]:
            require(isinstance(section,dict) and set(section)=={"heading","paragraphs","citations"} and nonempty(section["heading"]),"invalid section")
            require(isinstance(section["paragraphs"],list) and bool(section["paragraphs"]) and all(nonempty(p) for p in section["paragraphs"]),"invalid paragraphs")
            require(isinstance(section["citations"],list) and all(type(i)is int and 1<=i<=len(refs) for i in section["citations"]),"invalid citation index")
    return slug

def route(slug,lang):
    return ("/en/" if lang=="en" else "/")+slug+".html"

def render(root,spec,lang):
    slug=spec["slug"]; d=spec[lang]; ar=lang=="ar"; path=route(slug,lang)
    url=HOST+path; title=d["title"]; desc=d["description"]; day=spec["date"]
    author="الدكتور علاء محمد أحمد" if ar else "Dr. Alaa Mohammad Ahmed"
    site="التميّز 10X" if ar else "Tamayuz 10X"
    other="en" if ar else "ar"
    template=read(root,BASE+".html")
    styles=re.findall(r"<style>(.*?)</style>",template,re.S)
    require(len(styles)==1,"approved reference CSS template changed")
    meta={"og:type":"article","og:locale":"ar_AE" if ar else "en_US","og:locale:alternate":"en_US" if ar else "ar_AE",
          "og:site_name":site,"og:title":title,"og:description":desc,"og:url":url,
          "article:published_time":day,"article:modified_time":day,"article:section":"حالات التميّز 10X" if ar else "10X Cases"}
    head='<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
    for k,v in meta.items(): head+=f'<meta property="{k}" content="{esc(v)}">'
    for k,v in {"author":author,"description":desc,"robots":"index,follow,max-image-preview:large","twitter:card":"summary_large_image","twitter:title":title,"twitter:description":desc}.items():
        head+=f'<meta name="{k}" content="{esc(v)}">'
    head+=f'<title>{esc(title)}</title><link rel="canonical" href="{url}">'
    for l in LANGS: head+=f'<link rel="alternate" hreflang="{l}" href="{HOST+route(slug,l)}">'
    head+=f'<link rel="alternate" hreflang="x-default" href="{HOST+route(slug,"ar")}">'
    schema={"@context":"https://schema.org","@type":"Article","headline":title,"description":desc,"inLanguage":lang,
            "datePublished":day,"dateModified":day,"author":{"@type":"Person","name":author},
            "publisher":{"@type":"Organization","name":site,"url":HOST},"mainEntityOfPage":url,"isAccessibleForFree":True}
    head+='<script type="application/ld+json">'+js(schema)+'</script><style>'+styles[0]+'</style>'
    body=f'<main class="case"><a class="lang-switch" hreflang="{other}" href="{route(slug,other)}">{"English" if ar else "العربية"}</a> <a href="{"/articles.html" if ar else "/en/articles.html"}">{"مكتبة المقالات" if ar else "All articles"}</a><header><h1>{esc(title)}</h1><p class="byline" data-no-speech="true">{author} · <time datetime="{day}">{day}</time></p></header>'
    body+=f'<article id="case-article" data-tenx-article><p id="{lang}-intro">{esc(d["intro"])}</p>'
    for i,sec in enumerate(d["sections"],1):
        body+=f'<h2 id="{lang}-s{i}">{esc(sec["heading"])}</h2>'
        for j,p in enumerate(sec["paragraphs"],1):
            cites="".join(f' <a class="citation" data-no-speech="true" href="#ref-{n}">[{n}]</a>' for n in sec["citations"]) if j==len(sec["paragraphs"]) else ""
            body+=f'<p id="{lang}-s{i}-p{j}">{esc(p)}{cites}</p>'
    body+=f'<h2 data-no-speech="true">{"المراجع" if ar else "References"}</h2><ol class="references" data-no-speech="true">'
    for i,ref in enumerate(spec["references"],1):
        body+=f'<li id="ref-{i}">{esc(ref["title"])}. <a href="{esc(ref["url"])}" rel="noopener noreferrer">{esc(ref["url"])}</a></li>'
    body+='</ol><p data-no-speech="true"><strong>'+("تنويه تحريري:" if ar else "Editorial disclaimer:")+'</strong> '+esc(AR_DISCLAIMER if ar else EN_DISCLAIMER)+'</p></article></main>'
    if ar: body+='<script src="/assets/js/arabic-tts-standard.js" defer></script>'
    body+='<script src="/assets/js/site-engagement.js" defer></script>'
    return f'<!doctype html><html lang="{lang}" dir="{"rtl" if ar else "ltr"}"><head>{head}</head><body>{body}</body></html>'

def add_index(root,spec,lang):
    slug=spec["slug"]; d=spec[lang]; day=spec["date"]; ar=lang=="ar"
    path="articles.html" if ar else "en/articles.html"; source=read(root,path)
    pattern=r'<article\b[^>]*data-href="[^"]*'+re.escape(BASE)+r'\.html"[^>]*>.*?</article>'
    m=list(re.finditer(pattern,source,re.S)); require(len(m)==1,"index insertion anchor changed")
    href=route(slug,lang); title=esc(d["title"]); desc=esc(d["description"])
    words=sum(len(p.split()) for s in d["sections"] for p in s["paragraphs"])+len(d["intro"].split())
    minutes=max(1,(words+179)//180)
    card=f'<article class="article-card" data-story-card="true" data-category="case" data-date="{day}" data-href="{slug}.html" data-read-minutes="{minutes}" data-topic="{title}"><div class="article-meta"><span class="tag">{"حالة 10X" if ar else "10X Case"}</span><span>{minutes} {"دقيقة قراءة" if ar else "min read"}</span><time datetime="{day}">{day}</time></div><h3><a href="{href}">{title}</a></h3><p><a href="{href}">{desc}</a></p><a class="article-action" href="{href}">{"اقرأ الحالة ←" if ar else "Read the case →"}</a></article>'
    source=source[:m[0].start()]+card+source[m[0].start():]
    count=0
    def update(match):
        nonlocal count
        data=json.loads(match[2])
        if isinstance(data,dict) and data.get("@type")=="CollectionPage" and isinstance(data.get("hasPart"),list):
            data["hasPart"].insert(0,{"@type":"Article","headline":d["title"],"url":HOST+href})
            count+=1
            return match[1]+js(data)+match[3]
        return match[0]
    source=re.sub(r'(<script\b[^>]*type=["\']application/ld\+json["\'][^>]*>)(.*?)(</script>)',update,source,flags=re.S)
    require(count==1,"collection schema anchor changed")
    write(root,path,source)

def bundle_paths(slug):
    return {slug+".html","en/"+slug+".html","articles.html","en/articles.html",
            "data/article-publication-dates.json","data/article-covers.json","sitemap.xml",
            *("assets/previews/story/"+slug+"-"+l+".jpg" for l in LANGS)}

def build(root,spec):
    slug=validate_spec(spec)
    dates=json.loads(read(root,"data/article-publication-dates.json"))
    require(not any(k.startswith("case-") and v==spec["date"] for k,v in dates.items()),"case already registered today")
    require(not any((root/route(slug,l).lstrip("/")).exists() for l in LANGS) and slug+".html" not in dates,"duplicate candidate slug")
    manifest=json.loads(read(root,"data/article-covers.json"))
    require(not any(c["slug"]==slug for c in manifest["cards"]),"duplicate cover slug")
    card={"slug":slug,"category":"case","procedural_scene":"abstract-transformation"}
    for l in LANGS:
        d=spec[l]
        card[l]={"title":d["cover_title"],"subtitle":d["cover_subtitle"],"alt":d["cover_alt"]}
        write(root,route(slug,l).lstrip("/"),render(root,spec,l))
        add_index(root,spec,l)
    manifest["cards"].append(card)
    dates[slug+".html"]=spec["date"]; dates["en/"+slug+".html"]=spec["date"]
    write(root,"data/article-covers.json",json.dumps(manifest,ensure_ascii=False,indent=2)+"\n")
    write(root,"data/article-publication-dates.json",json.dumps(dates,ensure_ascii=False,indent=2)+"\n")
    run(root,sys.executable,"scripts/generate_story_covers.py","--slug",slug)
    # Use existing targeted sync functions, not broad full-site rewrite.
    run(root,sys.executable,"-c", "import sys,re; from pathlib import Path; from scripts.sync_story_covers import sync_page,sync_card,style_link,slug_from_card; s=sys.argv[1]; exec('for l in (\"ar\",\"en\"):\\n p=Path(\"en\" if l==\"en\" else \".\")/(s+\".html\")\\n sync_page(p,s,l)\\n i=p.parent/\"articles.html\"\\n v=i.read_text()\\n v=re.sub(r\"<article\\\\b[^>]*>.*?</article>\",lambda m:sync_card(m[0],l) if slug_from_card(m[0])==s else m[0],v,flags=re.S)\\n i.write_text(style_link(v))')",slug)
    paths=bundle_paths(slug)
    run(root,"git","add","--",*sorted(paths-{"sitemap.xml"}))
    run(root,"git","-c","commit.gpgsign=false","commit","-qm","Offline candidate only")
    run(root,sys.executable,"scripts/update_sitemap.py")
    run(root,"git","add","--","sitemap.xml")
    run(root,"git","-c","commit.gpgsign=false","commit","-qm","Offline candidate sitemap")
    return paths

def fixture_spec():
    def edition(ar):
        return {"title":"اختبار تقني غير مخصص للنشر" if ar else "Synthetic technical test — never publish",
          "description":"مادة اختبار اصطناعية بلا ادعاءات واقعية." if ar else "Synthetic test content with no factual claims.",
          "intro":"هذه مادة اختبار للمحرك فقط وليست دراسة حالة." if ar else "This is a technical test, not a case study.",
          "sections":[{"heading":"ملخص تنفيذي" if ar else "Executive snapshot","paragraphs":["نص اصطناعي للاختبار." if ar else "Synthetic test paragraph."],"citations":[1]},
                      {"heading":"حدود الاختبار" if ar else "Test limitations","paragraphs":["لا توجد نتائج فعلية." if ar else "There are no real outcomes."],"citations":[]}],
          "cover_title":["اختبار تقني"] if ar else ["Technical test"],
          "cover_subtitle":"ليس للنشر" if ar else "Never publish",
          "cover_alt":"رسم توضيحي اصطناعي للاختبار" if ar else "Synthetic illustration for testing"}
    return {"slug":"case-synthetic-release-fixture","date":datetime.now(ZoneInfo("Asia/Dubai")).date().isoformat(),
            "ar":edition(True),"en":edition(False),"references":[{"title":"Synthetic fixture, not a source","url":"https://example.invalid/fixture"}]}

def verify_in_worktree(spec,report,mode="synthetic_no_publish",on_verified=None):
    report=Path(report).resolve()
    with tempfile.TemporaryDirectory(prefix="tenx-candidate-") as tmp:
        w=Path(tmp)/"site"
        base=subprocess.check_output(["git","rev-parse","HEAD"],cwd=ROOT,text=True).strip()
        run(ROOT,"git","worktree","add","--detach",str(w),base)
        try:
            paths=build(w,spec)
            changed=set(subprocess.check_output(["git","diff","--name-only",base,"HEAD"],cwd=w,text=True).splitlines())
            require(changed==paths,"unexpected candidate paths")
            for script in ("check_story_covers.py","check_article_dates.py","site_health_audit.py","audit_unified_navigation.py","check_editorial_collections.py","enforce_language_runtime_isolation.py"):
                run(w,sys.executable,"scripts/"+script)
            from .mobile import check
            mobile=check(w,spec["slug"],report.parent/"candidate-mobile")
            files={p:hashlib.sha256((w/p).read_bytes()).hexdigest() for p in sorted(paths)}
            result={"mode":mode,"technical_result":"PASS","candidate_sha":subprocess.check_output(["git","rev-parse","HEAD"],cwd=w,text=True).strip(),
                    "files":files,"bundle_sha":digest(files),"mobile":mobile,
                    "editorial":"NOT VERIFIED","sources":"NOT VERIFIED","audio":"NOT VERIFIED","publication":"NOT APPLICABLE"}
            if mode=="synthetic_no_publish":
                from .release_rehearsal import rehearse
                result["release_rehearsal"]=rehearse(w,Path(tmp)/"release.git",base,result["candidate_sha"],files)
            if on_verified is not None:
                on_verified(w,base,result,report.parent/"candidate-mobile")
            report.parent.mkdir(parents=True,exist_ok=True)
            report.write_text(json.dumps(result,indent=2)+"\n")
            return result
        finally:
            run(ROOT,"git","worktree","remove","--force",str(w))

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--fixture",action="store_true",required=True)
    parser.add_argument("--report",required=True)
    args=parser.parse_args()
    result=verify_in_worktree(fixture_spec(),args.report)
    print(json.dumps({k:v for k,v in result.items() if k not in ("files","mobile")},indent=2))

if __name__=="__main__": main()
