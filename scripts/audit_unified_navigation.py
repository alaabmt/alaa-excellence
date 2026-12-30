#!/usr/bin/env python3
"""Audit shared navigation coverage for all public HTML pages."""
from pathlib import Path
import json
ROOT = Path(__file__).resolve().parents[1]
excluded = ("account/", "admin/", "tools/", ".github/")
# Live is a standalone fullscreen polling application, not a content page.
# Verify it retains its own accessible Home control instead of injecting
# the editorial navigation script into a projected presentation.
# The private learner and editor share a dedicated course header.
standalone_apps = {
    "live/index.html": 'id="home-link"',
    "cphq-course.html": 'id="course-header"',
    "cphq-course-admin.html": 'id="course-header"',
}
rows = []
for p in sorted(ROOT.rglob("*.html")):
    rel = p.relative_to(ROOT).as_posix()
    if rel.startswith(excluded) or "/node_modules/" in rel:
        continue
    content = p.read_text(encoding="utf-8", errors="replace")
    if "<body" not in content.lower():
        continue
    direct = "unified-navigation.js" in content
    main = "assets/js/main.js" in content
    engagement = "site-engagement.js" in content
    if rel in ("cphq-course.html", "cphq-course-admin.html"):
        coverage = (standalone_apps[rel] in content and "assets/cphq-lms/app.mjs" in content
                    and not (direct or main or engagement))
    else:
        coverage = direct or main or engagement or (rel in standalone_apps and standalone_apps[rel] in content)
    rows.append({"page":rel,"direct":direct,"main":main,"engagement":engagement,"covered":coverage})
missing = [r["page"] for r in rows if not r["covered"]]
print(json.dumps({"pages_checked":len(rows),"covered":len(rows)-len(missing),"missing_count":len(missing),"missing":missing},ensure_ascii=False,indent=2))
raise SystemExit(1 if missing else 0)
