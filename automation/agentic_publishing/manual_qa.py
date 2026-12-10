"""Isolated QA for an already staged manual case with a verified video.
Uses the existing free native handoff runner. Never publishes to main or Pages.
Copies only the reviewed seven content files, renders the two JPEGs, runs the
same static and actual browser gates, then retains a separate QA branch.
"""
import hashlib
import json
import re
import sys
import tempfile
from pathlib import Path
from .candidate import ROOT, LANGS, bundle_paths, run
from .controller import require, digest
from .mobile import check

def validate_request(req, day):
    require(isinstance(req,dict) and set(req)=={"action","slug","date","manual_ref","manual_sha"}, "invalid manual QA request")
    require(req["action"]=="manual_qa" and req["date"]==day, "manual QA date mismatch")
    require(isinstance(req["slug"],str) and re.fullmatch(r"case-[a-z0-9]+(?:-[a-z0-9]+)*",req["slug"]) and len(req["slug"])<=100, "invalid slug")
    require(isinstance(req["manual_ref"],str) and re.fullmatch(r"tenx-manual/[a-z0-9]+(?:-[a-z0-9]+)*",req["manual_ref"]), "invalid manual branch")
    require(isinstance(req["manual_sha"],str) and re.fullmatch(r"[0-9a-f]{40}",req["manual_sha"]), "invalid manual SHA")
    return req["slug"]

def qa_request(req, run_id, token):
    from .handoff import date_now, git, textgit, remote_ref, authenticated_push, confirm_no_duplicate, writejson, git_bytes
    slug=validate_request(req,date_now())
    # Exact owner-authorized one-time exception; no general bypass.
    state=json.loads((ROOT/"automation/10x-cases-state.json").read_text())
    approval=state.get("one_time_date_exception",{})
    exception=(slug=="case-spain-organ-donation-coordination" and req["date"]=="2026-12-10" and
               approval.get("slug")==slug and approval.get("date")==req["date"] and
               set(approval.get("existing_cases",[]))=={"case-bangladesh-cyclone-community-preparedness","case-south-korea-unipass-digital-customs"} and approval.get("status")=="authorized")
    existing=set()
    if exception:
        dates=json.loads((ROOT/"data/article-publication-dates.json").read_text())
        existing={k for k,v in dates.items() if v==req["date"] and (k.startswith("case-") or k.startswith("en/case-"))}
        require(existing=={"case-bangladesh-cyclone-community-preparedness.html","en/case-bangladesh-cyclone-community-preparedness.html","case-south-korea-unipass-digital-customs.html","en/case-south-korea-unipass-digital-customs.html"},"unexpected existing dated cases")
        require(slug+".html" not in dates and "en/"+slug+".html" not in dates,"case already registered")
        require(not state.get("run_lease"),"legacy lease still held")
        require(not any((ROOT/p).exists() for p in (slug+".html","en/"+slug+".html")),"case path already exists")
    else:
        confirm_no_duplicate(ROOT,slug,req["date"])
    base=textgit(ROOT,"rev-parse","HEAD")
    require(remote_ref(ROOT,"refs/heads/main")==base,"main moved before manual QA")
    ref="refs/heads/"+req["manual_ref"]
    require(remote_ref(ROOT,ref)==req["manual_sha"],"manual ref moved")
    git(ROOT,"fetch","--no-tags","origin",ref)
    source=textgit(ROOT,"rev-parse","FETCH_HEAD")
    require(source==req["manual_sha"],"manual ref mismatch")
    original=textgit(ROOT,"rev-parse",source+"^")
    require(git(ROOT,"merge-base","--is-ancestor",original,base,check=False).returncode==0,"manual base not on main")
    paths=bundle_paths(slug)
    inputs=paths-{p for p in paths if p.endswith(".jpg")}
    require(set(textgit(ROOT,"diff","--name-only",original,source).splitlines())==inputs,"unexpected manual branch paths")
    for p in paths:
        a=git(ROOT,"show",original+":"+p,check=False)
        b=git(ROOT,"show",base+":"+p,check=False)
        require(a.returncode==b.returncode and a.stdout==b.stdout,"publication input changed; rebuild")
    with tempfile.TemporaryDirectory(prefix="tenx-manual-qa-") as temp:
        w=Path(temp)/"site"
        git(ROOT,"worktree","add","--detach",str(w),base)
        try:
            for p in inputs:
                out=w/p; out.parent.mkdir(parents=True,exist_ok=True)
                out.write_bytes(git_bytes(ROOT,source,p))
            dates=json.loads((w/"data/article-publication-dates.json").read_text())
            require(dates[slug+".html"]==dates["en/"+slug+".html"]==req["date"],"candidate date mismatch")
            require({k for k,v in dates.items() if v==req["date"] and (k.startswith("case-") or k.startswith("en/case-"))}==existing|{slug+".html","en/"+slug+".html"},"unexpected case date set")
            # No code from the manual branch is executed. All scripts are from the
            # current reviewed main; the seven copied inputs are site data only.
            run(w,sys.executable,"scripts/generate_story_covers.py","--slug",slug)
            from subprocess import run as subprocess_run
            sync_code = """import sys,re
from pathlib import Path
from scripts.sync_story_covers import sync_page,sync_card,style_link,slug_from_card
slug=sys.argv[1]
for l in ("ar","en"):
    p=Path("en" if l=="en" else ".")/(slug+".html")
    sync_page(p,slug,l)
    i=p.parent/"articles.html"
    v=i.read_text()
    v=re.sub(r'<article\\b[^>]*>.*?</article>',lambda m:sync_card(m[0],l) if slug_from_card(m[0])==slug else m[0],v,flags=re.S)
    i.write_text(style_link(v))
"""
            run(w,sys.executable,"-c",sync_code,slug)
            git(w,"add","--",*sorted(paths))
            git(w,"-c","commit.gpgsign=false","commit","-qm","Render reviewed manual case; not published")
            require(set(textgit(w,"diff","--name-only",base,"HEAD").splitlines())==paths,"unexpected rendered paths")
            for script in ("check_story_covers.py","check_article_dates.py","site_health_audit.py","audit_unified_navigation.py","check_editorial_collections.py","enforce_language_runtime_isolation.py"):
                print("Manual QA: "+script,flush=True)
                run(w,sys.executable,"scripts/"+script)
            mobile_dir=Path(temp)/"mobile"
            mobile=check(w,slug,mobile_dir)
            files={p:hashlib.sha256((w/p).read_bytes()).hexdigest() for p in sorted(paths)}
            report={"mode":"manual_candidate_not_published","technical_result":"PASS","base_sha":base,"manual_sha":source,"run_id":run_id,"date":req["date"],"slug":slug,"files":files,"bundle_sha":digest(files),"mobile":mobile,"video_playback":"NOT VERIFIED","audio":"NOT VERIFIED","publication":"NOT APPLICABLE"}
            evidence="automation/10x-handoff/manual-qa"
            writejson(w/evidence/"candidate-report.json",report)
            for l in LANGS:
                (w/evidence/(l+"-390.png")).write_bytes((mobile_dir/(l+"-390.png")).read_bytes())
            git(w,"add","--",evidence)
            git(w,"-c","commit.gpgsign=false","commit","-qm","Retain actual manual candidate QA evidence; no production release")
            staged=textgit(w,"rev-parse","HEAD")
            require(remote_ref(ROOT,"refs/heads/main")==base,"main moved during QA")
            target="refs/heads/tenx-manual-qa/"+slug+"-"+str(run_id)
            authenticated_push(w,staged,target,None,token)
            print(json.dumps({"status":"manual_candidate_ready_for_visual_review","candidate_sha":staged,"ref":target,"run_id":run_id,"bundle_sha":report["bundle_sha"]}),flush=True)
        finally:
            git(ROOT,"worktree","remove","--force",str(w))
