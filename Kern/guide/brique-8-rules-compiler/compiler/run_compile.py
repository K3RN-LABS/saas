import sys, json, re
from pathlib import Path

FRONT_RE = re.compile(r"^---\s*(.*?)\s*---\s*", re.DOTALL)

def parse_frontmatter(text: str):
    m = FRONT_RE.match(text)
    if not m:
        return None, "missing frontmatter"
    raw = m.group(1).strip().splitlines()
    data = {}
    key = None
    for line in raw:
        if not line.strip():
            continue
        if line.startswith("  - ") and key:
            data.setdefault(key, []).append(line.replace("  - ", "").strip())
            continue
        if ":" in line:
            k, v = line.split(":", 1)
            k = k.strip()
            v = v.strip()
            if v == "":
                key = k
                data[key] = []
            else:
                key = None
                data[k] = v
        else:
            return None, f"invalid line: {line}"
    return data, None

def main():
    rules_dir = Path(sys.argv[1]).resolve()
    mapping_path = Path(sys.argv[2]).resolve()
    out_dir = Path(sys.argv[3]).resolve()
    out_dir.mkdir(parents=True, exist_ok=True)

    mapping = json.loads(mapping_path.read_text())
    compiled = {"compiled_at": "manual", "rules": [], "invalid": []}

    for p in sorted(rules_dir.glob("*.md"), key=lambda x: x.name.lower()):
        txt = p.read_text()
        fm, err = parse_frontmatter(txt)
        if err:
            compiled["invalid"].append({"file": p.name, "error": err})
            continue
        required = ["id","version","severity","enforcement","checks"]
        missing = [k for k in required if k not in fm or fm[k] in (None,"",[])]
        if missing:
            compiled["invalid"].append({"file": p.name, "error": f"missing: {missing}"})
            continue

        rid = fm["id"]
        exc = mapping.get("exceptions", {}).get(rid, {})
        checks = exc.get("checks", fm["checks"])

        compiled["rules"].append({
            "id": rid,
            "version": fm["version"],
            "severity": fm["severity"],
            "enforcement": fm["enforcement"],
            "checks": checks,
            "source_file": p.name
        })

    # stable sort by id
    compiled["rules"] = sorted(compiled["rules"], key=lambda r: r["id"].lower())

    (out_dir / "policies_compiled.json").write_text(json.dumps(compiled, indent=2, ensure_ascii=False))

    lines = ["# Policies compiled", ""]
    lines.append(f"Rules: {len(compiled['rules'])}")
    lines.append(f"Invalid: {len(compiled['invalid'])}")
    lines.append("")
    for r in compiled["rules"]:
        lines.append(f"- {r['id']}@{r['version']} [{r['severity']}/{r['enforcement']}] checks={','.join(r['checks'])} source={r['source_file']}")
    if compiled["invalid"]:
        lines.append("")
        lines.append("## Invalid rules")
        for inv in compiled["invalid"]:
            lines.append(f"- {inv['file']}: {inv['error']}")
    (out_dir / "policies_compiled.md").write_text("\n".join(lines))

if __name__ == "__main__":
    if len(sys.argv) < 4:
        raise SystemExit("Usage: run_compile.py <rules_dir> <mapping.json> <out_dir>")
    main()
