"""Zero-cost Chat-to-GitHub handoff. Data only; never runs paid inference.

Build and release are separate so Chat can inspect the exact generated covers.
The existing repository is public: stage only publication-approved content and
public evidence, never confidential drafts, personal data, or credentials.
"""
from __future__ import annotations
import argparse
import base64
import copy
import hashlib
import json
import os
import re
import subprocess
import sys
import tempfile
import time
import urllib.request
import urllib.error
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo
from .controller import Invalid, Conflict, require, digest
from .candidate import ROOT, HOST, LANGS, bundle_paths, validate_spec, verify_in_worktree
from .editorial import load_standards, NoRedirect

REQUEST="automation/10x-handoff/request.json"
GATE_NAMES=("title","introduction","summary","terminology","evidence","language",
            "executive_snapshot","novice_comprehension","insider_critique","bilingual_parity",
            "originality","causality","cover_claims","tts_policy")
SHA=re.compile(r"[0-9a-f]{40}")
HEX=re.compile(r"[0-9a-f]{64}")
STAGING="refs/heads/tenx-candidate/"
REPORT="automation/10x-handoff/candidate-report.json"

def git(root,*args,data=None,check=True,auth=None):
    env={**os.environ,"GIT_TERMINAL_PROMPT":"0","GIT_AUTHOR_NAME":"Tamayuz 10X automation",
         "GIT_AUTHOR_EMAIL":"41898282+github-actions[bot]@users.noreply.github.com",
         "GIT_COMMITTER_NAME":"Tamayuz 10X automation","GIT_COMMITTER_EMAIL":"41898282+github-actions[bot]@users.noreply.github.com"}
    if auth:
        env.update(GIT_CONFIG_COUNT="1",GIT_CONFIG_KEY_0="http.https://github.com/.extraheader",
                   GIT_CONFIG_VALUE_0="AUTHORIZATION: basic "+base64.b64encode(("x-access-token:"+auth).encode()).decode())
    p=subprocess.run(["git",*args],cwd=root,input=data,capture_output=True,timeout=120,env=env)
    if check and p.returncode: raise Conflict("Git operation failed: "+args[0])
    return p

def textgit(root,*args):
    return git(root,*args).stdout.decode().strip()

def readjson(path):
    require(path.is_file() and path.stat().st_size<=2_000_000,"missing or oversized JSON")
    return json.loads(path.read_text(encoding="utf-8"))

def writejson(path,data):
    path.parent.mkdir(parents=True,exist_ok=True)
    path.write_text(json.dumps(data,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")

def substantive(s):
    return isinstance(s,str) and len(s.strip())>=20 and len(s)<=30000

def standards_hash(root):
    # Commit identity available from GitHub; compare actual standards blobs, not a guessed digest.
    load_standards(root)
    return textgit(root,"rev-parse","HEAD")

def standards_match(root,ref):
    from .editorial import STANDARDS
    load_standards(root)
    return safe_sha(ref) and git(root,"merge-base","--is-ancestor",ref,"HEAD",check=False).returncode==0 and git(root,"diff","--quiet",ref,"HEAD","--",*STANDARDS,check=False).returncode==0

def date_now():
    return datetime.now(ZoneInfo("Asia/Dubai")).date().isoformat()

def safe_sha(s):
    return isinstance(s,str) and SHA.fullmatch(s) is not None

def safe_hex(s):
    return isinstance(s,str) and HEX.fullmatch(s) is not None

def artifact_root(slug):
    require(re.fullmatch(r"case-[a-z0-9]+(?:-[a-z0-9]+)*",slug or "") is not None,"invalid slug")
    return "automation/10x-cases/"+slug

def validate_build(req,root=ROOT,fixture=False):
    require(isinstance(req,dict) and set(req)=={"action","spec","editorial","standards_sha","video"},
            "unexpected handoff fields")
    require(req["action"]=="build" and standards_match(root,req["standards_sha"]),"stale standards")
    slug=validate_spec(req["spec"])
    require(fixture or ("synthetic" not in slug and "fixture" not in slug),"fixture cannot publish")
    e=req["editorial"]; require(isinstance(e,dict) and set(e)=={"review_type","reviewed_at","claims","insider_critique","gates","review_ar","review_en"},"missing editorial review")
    require(e["review_type"]=="ChatGPT editorial simulation; not human or institutional endorsement","invalid review identity")
    require(isinstance(e["reviewed_at"],str) and e["reviewed_at"][:10]==date_now(),"stale review")
    require(substantive(e["insider_critique"]) and substantive(e["review_ar"]) and substantive(e["review_en"]),"empty qualitative review")
    require(isinstance(e["gates"],dict) and set(e["gates"])==set(GATE_NAMES),"incomplete gates")
    for g,v in e["gates"].items():
        require(isinstance(v,dict) and set(v)=={"result","basis"} and v["result"]=="PASS" and substantive(v["basis"]),"editorial gate not passed: "+g)
    refs={r["url"] for r in req["spec"]["references"]}
    claims=e["claims"]
    require(isinstance(claims,list) and 2<=len(claims)<=100,"incomplete evidence pack")
    for c in claims:
        require(isinstance(c,dict) and set(c)=={"claim","source","source_type","date","confidence","limitation","verification_basis"},"invalid evidence record")
        require(substantive(c["claim"]) and c["source"] in refs and substantive(c["limitation"]) and substantive(c["verification_basis"]),"claim not grounded")
        require(c["source_type"] in ("primary","independent") and c["confidence"] in ("high","medium","low") and isinstance(c["date"],str) and bool(c["date"].strip()),"invalid source classification")
        if not fixture: require("example.invalid" not in c["source"],"fixture source")
    require({c["source_type"] for c in claims}=={"primary","independent"} and {c["source"] for c in claims}==refs,"missing direct or independent evidence")
    require(any(c["source_type"]=="primary" and c["confidence"] in ("high","medium") for c in claims),"weak primary evidence")
    v=req["video"]
    require(isinstance(v,dict) and set(v)=={"status","basis"} and v["status"]=="searched_no_suitable_video" and substantive(v["basis"]),
            "current renderer supports only documented no-suitable-video cases; do not omit a verified video")
    return slug

def validate_release(req):
    require(isinstance(req,dict) and set(req)=={"action","slug","date","candidate_sha","build_run_id","bundle_sha","visual_review","standards_sha"},"invalid release approval")
    require(req["action"]=="release" and req["date"]==date_now(),"release is not current Dubai date")
    require(safe_sha(req["candidate_sha"]) and safe_hex(req["bundle_sha"]) and safe_sha(req["standards_sha"]),"invalid approval digest")
    require(type(req["build_run_id"]) is int and req["build_run_id"]>0,"missing build run")
    root=artifact_root(req["slug"])
    require("synthetic" not in root and "fixture" not in root,"fixture cannot publish")
    v=req["visual_review"]
    require(isinstance(v,dict) and set(v)=={"ar","en","basis"} and v["ar"]==v["en"]=="PASS" and substantive(v["basis"]),"actual bilingual visual review missing")
    return req["slug"]

def confirm_no_duplicate(root,slug,day,*,manual_exception=False):
    dates=readjson(root/"data/article-publication-dates.json")
    if slug+".html" in dates or "en/"+slug+".html" in dates: raise Invalid("case already registered; reconcile, never replay")
    state=readjson(root/"automation/10x-cases-state.json")
    require(not state.get("run_lease"),"legacy lease still held")
    require(not any((root/p).exists() for p in (slug+".html","en/"+slug+".html")),"case path already exists")
    existing={k for k,v in dates.items() if v==day and (k.startswith("case-") or k.startswith("en/case-"))}
    if manual_exception and existing:
        # Owner-directed, single-case, single-date exception for the existing manual QA only.
        approved=state.get("one_time_date_exception",{})
        require(day=="2026-12-28" and slug=="case-abu-dhabi-binaa-construction-permits" and approved.get("date")==day and approved.get("slug")==slug and approved.get("status")=="authorized_pending_candidate_qa" and state.get("current_item",{}).get("slug")==slug and state.get("workflow_status")=="in_progress","manual date exception not authorized")
        require(approved.get("existing_cases")==["case-uk-gov-notify-shared-notifications"],"unexpected approved existing cases")
        prior={p+s+".html" for s in approved["existing_cases"] for p in ("","en/")}
        require(existing==prior,"unexpected existing cases on authorized date")
        return prior
    require(not any(k.startswith("case-") and v==day for k,v in dates.items()),"another case already published today")
    return set()

def remote_ref(root,ref):
    s=textgit(root,"ls-remote","--refs","origin",ref)
    if not s:return None
    require(len(s.splitlines())==1 and safe_sha(s.split()[0]),"unexpected remote ref")
    return s.split()[0]

def authenticated_push(root,commit,ref,expected,token):
    require(safe_sha(commit),"invalid push commit")
    observed=remote_ref(root,ref)
    if observed==commit:return
    require(observed==expected,"remote changed; reconcile instead of replay")
    if expected is not None:
        require(git(root,"merge-base","--is-ancestor",expected,commit,check=False).returncode==0,"non-fast-forward publication blocked")
    # No force: the server also rejects a raced non-fast-forward push.
    git(root,"push","origin",commit+":"+ref,auth=token)
    require(remote_ref(root,ref)==commit,"push result not exact; reconcile")

def api(path,token,method="GET"):
    require(path.startswith("/repos/alaabmt/alaa-excellence/"),"unexpected GitHub API target")
    req=urllib.request.Request("https://api.github.com"+path,method=method,
            headers={"Authorization":"Bearer "+token,"Accept":"application/vnd.github+json",
                     "X-GitHub-Api-Version":"2022-11-28","User-Agent":"Tamayuz-zero-cost"})
    with urllib.request.build_opener(NoRedirect()).open(req,timeout=25) as r:
        return json.loads(r.read(3_000_000))

def git_bytes(root,commit,path):
    return git(root,"show",commit+":"+path).stdout

def hash_bytes(b):return hashlib.sha256(b).hexdigest()

def build_request(req,run_id,token):
    slug=validate_build(req)
    confirm_no_duplicate(ROOT,slug,req["spec"]["date"])
    require(os.environ.get("GITHUB_REF")=="refs/heads/main","main-only handoff")
    base=textgit(ROOT,"rev-parse","HEAD")
    require(remote_ref(ROOT,"refs/heads/main")==base,"main moved before build")
    ref=STAGING+slug+"-"+str(run_id)
    with tempfile.TemporaryDirectory(prefix="tenx-handoff-") as temp:
        def retain(w,original,result,mobile):
            require(original==base,"candidate base changed")
            report={"schema":1,"mode":"candidate_not_published","base_sha":base,"run_id":run_id,
                    "request_sha":digest(req),"spec":req["spec"],"editorial":req["editorial"],"video":req["video"],
                    "standards_sha":req["standards_sha"],"technical":result}
            writejson(w/REPORT,report)
            # The actual 390px screenshots are accessible on the public staging
            # branch for visual review. No screenshot is added to main.
            evidence="automation/10x-handoff/visual"
            (w/evidence).mkdir(parents=True,exist_ok=True)
            for l in LANGS:
                (w/evidence/(l+"-390.png")).write_bytes((mobile/(l+"-390.png")).read_bytes())
            git(w,"add","--",REPORT,evidence)
            git(w,"-c","commit.gpgsign=false","commit","-qm","Record candidate QA; not published")
            staged=textgit(w,"rev-parse","HEAD")
            authenticated_push(w,staged,ref,None,token)
            print(json.dumps({"status":"candidate_ready_for_visual_review","slug":slug,"candidate_sha":staged,
                              "bundle_sha":result["bundle_sha"],"run_id":run_id,"staging_ref":ref}))
        verify_in_worktree(req["spec"],Path(temp)/"report.json","hybrid_candidate",on_verified=retain)

def release_request(req,token):
    slug=validate_release(req); day=req["date"]
    require(os.environ.get("GITHUB_REF")=="refs/heads/main","main-only release")
    require(standards_match(ROOT,req["standards_sha"]),"standards changed")
    base=textgit(ROOT,"rev-parse","HEAD")
    require(remote_ref(ROOT,"refs/heads/main")==base,"main moved")
    confirm_no_duplicate(ROOT,slug,day)
    runid=req["build_run_id"]
    run=api("/repos/alaabmt/alaa-excellence/actions/runs/"+str(runid),token)
    require(run.get("conclusion")=="success" and run.get("event")=="push" and run.get("head_branch")=="main" and
            run.get("path","").split("@")[0]==".github/workflows/tenx-zero-cost-handoff.yml","candidate workflow not successful")
    ref=STAGING+slug+"-"+str(runid)
    require(remote_ref(ROOT,ref)==req["candidate_sha"],"candidate ref moved")
    git(ROOT,"fetch","--no-tags","origin",ref)
    candidate=textgit(ROOT,"rev-parse","FETCH_HEAD")
    require(candidate==req["candidate_sha"],"candidate fetch mismatch")
    report=json.loads(git_bytes(ROOT,candidate,REPORT))
    require(report["mode"]=="candidate_not_published" and report["run_id"]==runid and report["base_sha"]==run["head_sha"],"candidate run mismatch")
    original=report["base_sha"]
    require(safe_sha(original) and git(ROOT,"merge-base","--is-ancestor",original,base,check=False).returncode==0,"candidate base not on main")
    build=json.loads(git_bytes(ROOT,original,REQUEST))
    require(validate_build(build)==slug and digest(build)==report["request_sha"],"candidate package mismatch")
    require(build["standards_sha"]==req["standards_sha"],"approval standards ref mismatch")
    require(build["spec"]==report["spec"] and build["editorial"]==report["editorial"] and build["video"]==report["video"],"candidate content changed")
    tech=report["technical"]; files=tech["files"]
    require(tech["technical_result"]=="PASS" and tech["mode"]=="hybrid_candidate" and
            set(files)==bundle_paths(slug) and all(safe_hex(x) for x in files.values()) and
            digest(files)==req["bundle_sha"]==tech["bundle_sha"],"candidate hash or gate mismatch")
    require(len(tech["mobile"])==6 and {(x["lang"],x["width"]) for x in tech["mobile"]}=={(l,w) for l in LANGS for w in (340,390,454)},"missing mobile evidence")
    for p,h in files.items():
        require(hash_bytes(git_bytes(ROOT,candidate,p))==h,"candidate asset modified")
        old=git(ROOT,"show",original+":"+p,check=False)
        now=git(ROOT,"show",base+":"+p,check=False)
        require(old.returncode==now.returncode and old.stdout==now.stdout,"publication input changed; rebuild")
    # Only allow the approval/checkpoint metadata change between build and release.
    # Any unrelated modification must be re-reviewed to avoid stale site QA.
    changed=set(textgit(ROOT,"diff","--name-only",original,base).splitlines())
    require(changed <= {REQUEST,"automation/10x-cases-state.json"},"main changed after candidate QA; rebuild")
    with tempfile.TemporaryDirectory(prefix="tenx-release-") as temp:
        w=Path(temp)/"site"
        git(ROOT,"worktree","add","--detach",str(w),base)
        try:
            for p,h in files.items():
                path=w/p;path.parent.mkdir(parents=True,exist_ok=True)
                path.write_bytes(git_bytes(ROOT,candidate,p))
            # Existing headline checker gets actual browser evidence plus
            # separately documented simulated editorial approval, never invented PASS.
            from scripts.check_arabic_editorial import check
            for lang in LANGS:
                path=w/((("en/" if lang=="en" else "")+slug+".html"))
                qa={"headline":build["spec"][lang]["title"],"reviewer":build["editorial"]["review_type"],
                    "reviewed_at":build["editorial"]["reviewed_at"],
                    "gates":{**{k:build["editorial"]["gates"][k]["result"] for k in ("title","introduction","summary","terminology","evidence","language")},"mobile":"PASS"},
                    "mobile_evidence":{"candidate_run":runid,"results":[x for x in tech["mobile"] if x["lang"]==lang]},
                    "source_evidence":build["editorial"]["claims"]}
                qa_path=Path(temp)/(lang+".json");writejson(qa_path,qa)
                require(not check(path,qa_path),"headline or editorial report mismatch")
            receipt=artifact_root(slug)+"/native-release-evidence.json"
            writejson(w/receipt,{"status":"technical_and_editorial_gates_passed_deployment_not_yet_verified",
                "candidate_sha":candidate,"bundle_sha":req["bundle_sha"],"build_run_id":runid,
                "visual_review":req["visual_review"],"editorial":build["editorial"],"video":build["video"],
                "mobile":tech["mobile"],"audio":"NOT VERIFIED","social":"NOT VERIFIED"})
            git(w,"add","--",*sorted(files),receipt)
            git(w,"-c","commit.gpgsign=false","commit","-qm","Publish reviewed bilingual 10X case "+slug)
            release=textgit(w,"rev-parse","HEAD")
            require(set(textgit(w,"diff","--name-only",base,release).splitlines())==set(files)|{receipt},"unexpected release paths")
            authenticated_push(w,release,"refs/heads/main",base,token)
            print(json.dumps({"status":"committed_on_main","release_sha":release,"slug":slug}),flush=True)
        finally:
            git(ROOT,"worktree","remove","--force",str(w))
    # Token pushes don't initiate Pages automatically. Explicit request required.
    api("/repos/alaabmt/alaa-excellence/pages/builds",token,"POST")
    for _ in range(30):
        builds=api("/repos/alaabmt/alaa-excellence/pages/builds?per_page=10",token)
        if any(b.get("commit")==release and b.get("status")=="built" for b in builds):break
        if any(b.get("commit")==release and b.get("status")=="errored" for b in builds):
            raise Invalid("Pages failed after main commit; reconcile")
        time.sleep(10)
    else: raise Invalid("Pages exact release unverified; reconcile")
    print(json.dumps({"status":"pages_built_exact_release","release_sha":release}),flush=True)
    # Public HTTP is a separate test, not inferred from Pages success.
    for p,h in files.items():
        if p.endswith(".html") and p not in ("articles.html","en/articles.html") or p.endswith(".jpg"):
            request=urllib.request.Request(HOST+"/"+p,headers={"User-Agent":"Tamayuz-Public-QA"})
            with urllib.request.build_opener(NoRedirect()).open(request,timeout=25) as r:
                content=r.read(3_000_001)
                require(r.status==200 and hash_bytes(content)==h,"public file differs from reviewed release")
                mime=r.headers.get_content_type()
                require(mime==("image/jpeg" if p.endswith(".jpg") else "text/html"),"public MIME mismatch")
    for lang in LANGS:
        index=("en/" if lang=="en" else "")+"articles.html"
        with urllib.request.build_opener(NoRedirect()).open(HOST+"/"+index,timeout=25) as r:
            require(r.status==200 and (slug+".html").encode() in r.read(3_000_001),"public index missing case")
    print(json.dumps({"status":"public_verified","release_sha":release,"slug":slug,"audio":"NOT VERIFIED","social":"NOT VERIFIED"}),flush=True)

def native_rehearsal(req,run_id,token):
    """Exercise real runner Git permissions without creating any public site content."""
    require(req=={"action":"rehearse","date":date_now()},"invalid rehearsal request")
    from .candidate import fixture_spec
    base=textgit(ROOT,"rev-parse","HEAD")
    require(remote_ref(ROOT,"refs/heads/main")==base,"main moved before rehearsal")
    with tempfile.TemporaryDirectory(prefix="tenx-native-rehearsal-") as temp:
        def retain(w,original,result,mobile):
            require(original==base and result["mode"]=="synthetic_no_publish","rehearsal identity invalid")
            # Publish ONLY a technical receipt to a dedicated branch based on the
            # original main, never the synthetic article or its candidate tree.
            receipt=Path(temp)/"receipt"
            git(ROOT,"worktree","add","--detach",str(receipt),base)
            try:
                name="automation/10x-handoff/native-rehearsal.json"
                writejson(receipt/name,{"mode":"rehearsal_only","base_sha":base,"run_id":run_id,
                    "technical":result,"publication":"NOT APPLICABLE"})
                git(receipt,"add","--",name)
                git(receipt,"-c","commit.gpgsign=false","commit","-qm","Native handoff permissions rehearsal; no article")
                sha=textgit(receipt,"rev-parse","HEAD")
                require(textgit(receipt,"diff","--name-only",base,sha)==name,"unexpected rehearsal paths")
                ref="refs/heads/tenx-rehearsal/"+str(run_id)
                authenticated_push(receipt,sha,ref,None,token)
                authenticated_push(receipt,sha,ref,None,token)
                print(json.dumps({"status":"native_rehearsal_passed","receipt_sha":sha,"ref":ref,
                    "main_unchanged":remote_ref(ROOT,"refs/heads/main")==base,"publication":"NOT APPLICABLE"}))
            finally:
                git(ROOT,"worktree","remove","--force",str(receipt))
        verify_in_worktree(fixture_spec(),Path(temp)/"report.json","synthetic_no_publish",on_verified=retain)

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--execute",action="store_true",required=True);p.parse_args()
    require(os.environ.get("GITHUB_REPOSITORY")=="alaabmt/alaa-excellence","wrong repository")
    require(os.environ.get("GITHUB_REF")=="refs/heads/main","main only")
    req=readjson(ROOT/REQUEST); token=os.environ.pop("GH_TOKEN","")
    require(token and os.environ.get("GITHUB_RUN_ID","").isdigit(),"native runner credentials missing")
    try:
        if req.get("action")=="build":build_request(req,int(os.environ["GITHUB_RUN_ID"]),token)
        elif req.get("action")=="release":release_request(req,token)
        elif req.get("action")=="rehearse":native_rehearsal(req,int(os.environ["GITHUB_RUN_ID"]),token)
        elif req.get("action")=="manual_qa":
            from .manual_qa import qa_request
            qa_request(req,int(os.environ["GITHUB_RUN_ID"]),token)
        else:raise Invalid("unknown handoff action")
        return 0
    except Exception as e:
        # No automatic retry after a possible main push. Main/Pages evidence must
        # be reconciled on next daily run. No secrets or raw request in logs.
        print("Handoff stopped: "+type(e).__name__+"; inspect exact stage and reconcile before any retry.")
        return 1
if __name__=="__main__":raise SystemExit(main())
