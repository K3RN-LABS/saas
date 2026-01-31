#!/usr/bin/env bash
set -euo pipefail

ZIP_MASTER_PATH="${1:-}"
POLICY="${2:-industrial}"

if [ -z "$ZIP_MASTER_PATH" ]; then
  echo "Usage: ./run_verify.sh <zip-master-path> [policy]"
  exit 1
fi

python3 verify/run_verify.py "$ZIP_MASTER_PATH" "$POLICY"
