import json, hashlib
from pathlib import Path

def sha256_text(s: str):
    return hashlib.sha256(s.encode('utf-8')).hexdigest()

def canonical_json(obj):
    return json.dumps(obj, sort_keys=True, separators=(',',':'), ensure_ascii=False)

def check_decision_chain(zip_master: Path):
    chain_p = zip_master / "03_DECISIONS" / "decision_chain.json"
    if not chain_p.exists():
        return {"check":"decision_chain","status":"fail","details":"decision_chain.json missing"}
    try:
        chain = json.loads(chain_p.read_text())
    except Exception as e:
        return {"check":"decision_chain","status":"fail","details":f"invalid json: {e}"}
    prev = None
    for i, entry in enumerate(chain.get("entries", [])):
        # validate hashes are consistent if decision object exists
        obj_p = zip_master / "03_DECISIONS" / "decision_objects" / f"{entry['decision_id']}.json"
        if obj_p.exists():
            obj = json.loads(obj_p.read_text())
            dh = sha256_text(canonical_json(obj))
            if dh != entry.get("decision_hash"):
                return {"check":"decision_chain","status":"fail","details":f"decision_hash mismatch at {i}"}
        # chain hash
        base = ("GENESIS" if prev is None else prev) + entry.get("decision_hash","")
        ch = sha256_text(base)
        if ch != entry.get("chain_hash"):
            return {"check":"decision_chain","status":"fail","details":f"chain_hash mismatch at {i}"}
        prev = ch
    return {"check":"decision_chain","status":"pass","details":{"entries": len(chain.get("entries", []))}}
