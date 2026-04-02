#!/usr/bin/env python3
"""Bundle R1/R2 extraction markdown files into narratives.json."""
import json, re
from pathlib import Path

EXTRACTIONS = Path("/Users/uthlekan/Library/CloudStorage/Dropbox/00Todo/00_ToReview/evidfolder/AMR_AI_scoping/extractions")
OUTPUT = Path("public/data/narratives.json")
MAX_LEN = 10000  # 10 KB per file

result = {}
for reviewer_dir in ["reviewer1", "reviewer2"]:
    key = "r1" if "1" in reviewer_dir else "r2"
    for f in sorted((EXTRACTIONS / reviewer_dir).iterdir()):
        if not f.name.endswith(".md"):
            continue
        m = re.match(r"(\d+)_", f.name)
        if not m:
            continue
        sid = m.group(1)
        text = f.read_text(encoding="utf-8")[:MAX_LEN]
        if sid not in result:
            result[sid] = {}
        result[sid][key] = text

OUTPUT.write_text(json.dumps(result, ensure_ascii=False), encoding="utf-8")
print(f"Wrote {len(result)} studies to {OUTPUT} ({OUTPUT.stat().st_size // 1024} KB)")
