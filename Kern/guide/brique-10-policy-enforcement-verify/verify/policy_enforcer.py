def apply_compiled_policy(compiled, check_results):
    # check_results: list of {check,status,details}
    by_check = {r['check']: r for r in check_results}
    applied = {
        "policy": "compiled",
        "rules": [],
        "overall": "pass",
        "invalid_rules": compiled.get("invalid", []),
    }

    for rule in compiled.get("rules", []):
        checks = rule.get("checks", [])
        # a rule can target multiple checks; fail if any targeted check fails
        targeted = []
        statuses = []
        for chk in checks:
            cr = by_check.get(chk)
            targeted.append({"check": chk, "status": (cr or {}).get("status", "missing"), "details": (cr or {}).get("details", "")})
            statuses.append((cr or {}).get("status", "missing"))
        status = "pass" if all(s == "pass" for s in statuses) else "fail"

        applied_rule = {
            "id": rule.get("id"),
            "version": rule.get("version"),
            "severity": rule.get("severity"),
            "enforcement": rule.get("enforcement"),
            "checks": checks,
            "status": status,
            "targeted": targeted,
            "source_file": rule.get("source_file"),
        }
        applied["rules"].append(applied_rule)

        if status == "fail" and rule.get("enforcement") == "stop" and rule.get("severity") in ("error","block"):
            applied["overall"] = "fail"

    return applied
