"""Phase 6 rehearsal, only to a newly created LOCAL bare repository.

No production repository, credentials, deployment or website network calls.
"""
from __future__ import annotations
import hashlib
import subprocess
from pathlib import Path
from .controller import Conflict,require

REF="refs/heads/staging"

def git(root,*args,check=True):
    p=subprocess.run(["git",*args],cwd=root,capture_output=True,timeout=120)
    if check and p.returncode:
        raise Conflict("local release Git operation failed")
    return p

def remote_head(root,remote):
    return git(root,"--git-dir",str(remote),"rev-parse","--verify",REF).stdout.decode().strip()

def move(root,remote,expected,candidate):
    require(remote.is_dir() and remote.is_absolute(),"local fixture repository required")
    observed=remote_head(root,remote)
    if observed==candidate:return "already_applied"
    if observed!=expected:raise Conflict("staging reference changed")
    require(git(root,"merge-base","--is-ancestor",expected,candidate,check=False).returncode==0,"non-fast-forward release")
    git(root,"push","--force-with-lease="+REF+":"+expected,str(remote),candidate+":"+REF)
    require(remote_head(root,remote)==candidate,"staging release not verified")
    return "applied"

def rehearse(root,remote,base,candidate,files):
    remote=remote.resolve()
    require(not remote.exists(),"fixture remote must be new")
    git(root,"init","--bare",str(remote))
    git(root,"push",str(remote),base+":"+REF)
    require(move(root,remote,base,candidate)=="applied","local release did not apply")
    for path,sha in files.items():
        blob=git(root,"--git-dir",str(remote),"show",candidate+":"+path).stdout
        require(hashlib.sha256(blob).hexdigest()==sha,"released file hash mismatch")
    require(move(root,remote,base,candidate)=="already_applied","idempotent reconciliation failed")
    intermediate=git(root,"rev-parse",candidate+"^").stdout.decode().strip()
    try:move(root,remote,base,intermediate)
    except Conflict:pass
    else:raise Conflict("stale release was accepted")
    require(remote_head(root,remote)==candidate,"staging ref mutated")
    return {"mode":"local_fixture_only","result":"PASS","exact_release_sha":candidate,
            "file_hashes_verified":len(files),"idempotent_replay":"PASS","stale_release_rejected":"PASS",
            "github_pages":"NOT TESTED","public_http":"NOT TESTED"}
