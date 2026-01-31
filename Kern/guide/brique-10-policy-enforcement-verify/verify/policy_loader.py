import json
from pathlib import Path

def load_compiled_policy(path: Path):
    if not path.exists():
        return None, f"compiled policy not found: {path}"
    try:
        data = json.loads(path.read_text())
    except Exception as e:
        return None, f"invalid compiled policy json: {e}"
    # expected keys: rules, invalid
    if "rules" not in data:
        return None, "compiled policy missing 'rules'"
    return data, None

def resolve_compiled_policy(repo_root: Path):
    # canonical relative location (may differ in CI workspace)
    candidates = [
        repo_root / "compiler" / "outputs" / "policies_compiled.json",
        repo_root / "Kern" / "guide" / "brique-8-rules-compiler" / "compiler" / "outputs" / "policies_compiled.json",
        repo_root / "_ci_workspace" / "Kern" / "guide" / "brique-8-rules-compiler" / "compiler" / "outputs" / "policies_compiled.json",
    ]
    for c in candidates:
        if c.exists():
            return c
    return None
