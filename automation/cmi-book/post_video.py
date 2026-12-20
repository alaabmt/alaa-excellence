"""Publish one video day of the "Mastering Case Mix Index" series (English only).

Usage: python3 -I post_video.py post --day N [--dry-run]
Needs videos/DayNN_EN.mp4 and videos/DayNN_thumb_9x16.png. Token comes from the
environment's network secret and is never printed. Logs to log.jsonl.
"""
import argparse, json, sys, datetime, hashlib
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE)); sys.path.insert(0, str(HERE.parent / "daily-wisdom"))
import post_linkedin as pl  # noqa: E402
import post_cmi as pc  # noqa: E402


APPROVED = set(json.loads((HERE / "videos" / "approved.json").read_text())["approved_days"]) if (HERE / "videos" / "approved.json").exists() else set()


def text(n):
    p = pc.DATA["posts"][n - 1]
    tags = " ".join("{hashtag|\\#|" + t + "}" for t in pc.DATA["hashtags"])
    return pl.escape(f"{p['en']}\n\n📘 Get the book:\n{pc.DATA['amazon']}") + "\n\n" + tags


def main():
    ap = argparse.ArgumentParser(); ap.add_argument("cmd", choices=["post", "next"])
    ap.add_argument("--day", type=int); ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args(); n = a.day
    done = pc.posted_days()
    if a.cmd == "next":
        nxt = next((d for d in range(19, 31) if d not in done), 0)
        ok = nxt in APPROVED
        print(json.dumps({"next_day": nxt, "approved": ok, "video_exists": (HERE / "videos" / f"Day{nxt:02d}_EN.mp4").exists() if nxt else False}))
        return
    if not n: sys.exit("--day is required")
    if n not in APPROVED: sys.exit(f"Day {n} is not in videos/approved.json: the owner has not approved this video yet. Do not post.")
    vid = HERE / "videos" / f"Day{n:02d}_EN.mp4"; thumb = HERE / "videos" / f"Day{n:02d}_thumb_9x16.png"
    for f in (vid, thumb):
        if not f.exists(): sys.exit(f"Missing {f}")
    if n in pc.posted_days(): sys.exit(f"Day {n} already logged")
    t = text(n)
    if a.dry_run:
        print(json.dumps({"day": n, "chars": len(t), "video_bytes": vid.stat().st_size}, indent=1)); return
    owner, _ = pl.person_urn()
    data = vid.read_bytes()
    _, _, res = pl.call("POST", pl.API + "/rest/videos?action=initializeUpload", body={"initializeUploadRequest": {
        "owner": owner, "fileSizeBytes": len(data), "uploadCaptions": False, "uploadThumbnail": True}})
    v = res["value"]; urn = v["video"]; etags = []
    for part in v["uploadInstructions"]:
        chunk = data[part["firstByte"]:part["lastByte"] + 1]
        _, h, _ = pl.call("PUT", part["uploadUrl"], data=chunk, headers={"Content-Type": "application/octet-stream"}, auth=False)
        etags.append({k.lower(): x for k, x in h.items()}["etag"])
    pl.call("PUT", v["thumbnailUploadUrl"], data=thumb.read_bytes(), headers={"Content-Type": "application/octet-stream"}, auth=False)
    pl.call("POST", pl.API + "/rest/videos?action=finalizeUpload", body={"finalizeUploadRequest": {
        "video": urn, "uploadToken": v.get("uploadToken", ""), "uploadedPartIds": etags}})
    body = {"author": owner, "commentary": t, "visibility": pl.CONFIG.get("visibility", "PUBLIC"),
            "distribution": {"feedDistribution": "MAIN_FEED", "targetEntities": [], "thirdPartyDistributionChannels": []},
            "content": {"media": {"id": urn, "title": f"Mastering Case Mix Index, insight {n}"}},
            "lifecycleState": "PUBLISHED", "isReshareDisabledByAuthor": False}
    status, headers, _ = pl.call("POST", pl.API + "/rest/posts", body=body)
    lower = {k.lower(): x for k, x in headers.items()}
    pid = lower.get("x-restli-id") or lower.get("x-linkedin-id")
    if status != 201: sys.exit(f"Unexpected status {status}")
    url = f"https://www.linkedin.com/feed/update/{pid}/" if pid else None
    with pc.LOG.open("a", encoding="utf-8") as f:
        f.write(json.dumps({"day": n, "format": "video", "post_id": pid, "url": url,
                            "posted_at": datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds")}) + "\n")
    print(json.dumps({"ok": True, "day": n, "post_id": pid, "url": url}))


if __name__ == "__main__":
    main()
