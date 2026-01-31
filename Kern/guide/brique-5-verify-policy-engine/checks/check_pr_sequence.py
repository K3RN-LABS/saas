from pathlib import Path

def check_pr_sequence(zip_master: Path):
    pr_dir = zip_master / "05_EXECUTION" / "PR_SEQUENCE"
    if not pr_dir.exists():
        return {"check":"pr_sequence","status":"fail","details":"PR_SEQUENCE missing"}
    # accept empty as pass for now (warn handled by policy)
    return {"check":"pr_sequence","status":"pass","details":{"files": len(list(pr_dir.glob('*.md')))}}
