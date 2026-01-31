import json, sys, subprocess, shutil, tempfile
from pathlib import Path

def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    return r.returncode, r.stdout, r.stderr

def main():
    repo = Path(".").resolve()
    expected = repo / "golden" / "expected_hashes.json"
    if not expected.exists():
        raise SystemExit("expected_hashes.json missing")

    # Run exporter (expects brique 6 script path)
    project_id = "00000000-0000-0000-0000-000000000101"
    code, out, err = run(["python3","-c","print('placeholder: call exporter here')"])
    # This is a template: agent must wire the real exporter invocation.
    if code != 0:
        print(err)
        sys.exit(2)

    # Compare hashes (template expects exporter to write hashes.json somewhere stable)
    # Agent must implement extraction and comparison for real paths.
    print("COMPARE TEMPLATE OK (wire real exporter + hashes paths).")

if __name__ == "__main__":
    main()
