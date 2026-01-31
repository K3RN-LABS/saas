import json, sys, os
from pathlib import Path
from checks.check_structure import check_structure
from checks.check_manifest import check_manifest
from checks.check_hashes import check_hashes
from checks.check_decision_chain import check_decision_chain
from checks.check_pr_sequence import check_pr_sequence

def load_policy(root: Path, policy_name: str):
    p = root / "policies" / f"policy_{policy_name}.json"
    if not p.exists():
        raise SystemExit(f"Policy not found: {p}")
    return json.loads(p.read_text())

def run_checks(zip_master_path: Path):
    results = []
    results.append(check_structure(zip_master_path))
    results.append(check_manifest(zip_master_path))
    results.append(check_hashes(zip_master_path))
    results.append(check_decision_chain(zip_master_path))
    results.append(check_pr_sequence(zip_master_path))
    return results

def apply_policy(policy, results):
    by_check = {r['check']: r for r in results}
    out = {"policy": policy["name"], "rules": [], "overall": "pass"}
    for rule in policy["rules"]:
        chk = by_check.get(rule["check"])
        status = "pass" if (chk and chk["status"] == "pass") else "fail"
        out["rules"].append({**rule, "status": status, "details": (chk or {}).get("details", "")})
        if status == "fail" and rule["enforcement"] == "stop":
            out["overall"] = "fail"
    return out

def write_reports(root: Path, applied):
    outdir = Path(__file__).parent / "outputs"
    outdir.mkdir(parents=True, exist_ok=True)
    (outdir / "verify_report.json").write_text(json.dumps(applied, indent=2, ensure_ascii=False))
    # minimal human md
    lines = [f"# Verify Report ({applied['policy']})", "", f"Overall: **{applied['overall']}**", ""]
    for r in applied["rules"]:
        lines.append(f"- {r['id']} [{r['severity']}] — {r['status']} — {r['description']}")
    (outdir / "verify_report.md").write_text("\n".join(lines))

def main():
    zip_master = Path(sys.argv[1]).resolve()
    policy_name = sys.argv[2] if len(sys.argv) > 2 else "industrial"
    root = Path(__file__).parent
    policy = load_policy(root, policy_name)
    results = run_checks(zip_master)
    applied = apply_policy(policy, results)
    write_reports(root, applied)
    if applied["overall"] != "pass":
        sys.exit(2)

if __name__ == "__main__":
    main()
