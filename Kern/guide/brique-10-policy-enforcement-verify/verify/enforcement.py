def enforce(rule, result):
    status = result.get("status")
    if status == "pass":
        return None

    sev = rule.get("severity")
    enf = rule.get("enforcement")

    if enf == "stop":
        if sev == "block":
            return 2
        if sev == "error":
            return 1
    return None
