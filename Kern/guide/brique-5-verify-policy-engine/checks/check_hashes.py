import json, hashlib
from pathlib import Path

def sha256_file(p: Path):
    h = hashlib.sha256()
    with p.open('rb') as f:
        for chunk in iter(lambda: f.read(8192), b''):
            h.update(chunk)
    return h.hexdigest()

def check_hashes(zip_master: Path):
    p = zip_master / "99_PROOFS" / "hashes.json"
    if not p.exists():
        return {"check":"hashes","status":"fail","details":"hashes.json missing"}
    try:
        data = json.loads(p.read_text())
    except Exception as e:
        return {"check":"hashes","status":"fail","details":f"invalid json: {e}"}
    if "_self" not in data:
        return {"check":"hashes","status":"fail","details":"_self missing"}
    # _self should match file hash
    actual = sha256_file(p)
    ok = (data["_self"] == actual)
    return {"check":"hashes","status":"pass" if ok else "fail","details":{"expected": data["_self"], "actual": actual}}
