import json
from pathlib import Path

def check_manifest(zip_master: Path):
    p = zip_master / "MANIFEST.json"
    if not p.exists():
        return {"check":"manifest","status":"fail","details":"MANIFEST.json missing"}
    try:
        data = json.loads(p.read_text())
    except Exception as e:
        return {"check":"manifest","status":"fail","details":f"invalid json: {e}"}
    # minimal keys
    required = ["zip_master_version","generated_at","project_id","locale","region_scope","labs_order","rules_loaded","hashing"]
    missing = [k for k in required if k not in data]
    return {"check":"manifest","status":"pass" if not missing else "fail","details":{"missing": missing}}
