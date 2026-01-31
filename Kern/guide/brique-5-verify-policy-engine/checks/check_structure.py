from pathlib import Path

REQUIRED = [
  "MANIFEST.json",
  "01_CONTEXT",
  "02_CORTEX",
  "03_DECISIONS",
  "05_EXECUTION",
  "99_PROOFS"
]

def check_structure(zip_master: Path):
    missing = []
    for item in REQUIRED:
        if not (zip_master / item).exists():
            missing.append(item)
    return {"check":"structure","status":"pass" if not missing else "fail","details": {"missing": missing}}
