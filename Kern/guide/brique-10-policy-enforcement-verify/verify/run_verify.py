import json, sys
from pathlib import Path
from checks.check_structure import check_structure
from checks.check_manifest import check_manifest
from checks.check_hashes import check_hashes
from checks.check_decision_chain import check_decision_chain
from checks.check_pr_sequence import check_pr_sequence
from policy_loader import load_compiled_policies, load_legacy_policy
from enforcement import enforce

CHECKS = {
  "structure": check_structure,
  "manifest": check_manifest,
  "hashes": check_hashes,
  "decision_chain": check_decision_chain,
  "pr_sequence": check_pr_sequence
}

def main():
    zip_master = Path(sys.argv[1]).resolve()
    policy_name = sys.argv[2] if len(sys.argv) > 2 else "industrial"
    root = Path(__file__).parent

    compiled = load_compiled_policies(root)
    if compiled:
        rules = compiled.get("rules", [])
    else:
        legacy = load_legacy_policy(root, policy_name)
        rules = legacy.get("rules", []) if legacy else []

    report = {"rules": [], "overall": "pass"}
    exit_code = 0

    for rule in rules:
        for chk in rule.get("checks", []):
            fn = CHECKS.get(chk)
            if not fn:
                continue
            result = fn(zip_master)
            report["rules"].append({**rule, "check": chk, "result": result})
            code = enforce(rule, result)
            if code:
                report["overall"] = "fail"
                exit_code = code
                break
        if exit_code:
            break

    outdir = root / "outputs"
    outdir.mkdir(parents=True, exist_ok=True)
    (outdir / "verify_report.json").write_text(json.dumps(report, indent=2, ensure_ascii=False))

    if exit_code:
        sys.exit(exit_code)

if __name__ == "__main__":
    main()
