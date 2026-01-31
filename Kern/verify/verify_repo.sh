#!/usr/bin/env bash
set -euo pipefail

# Remote Access Gate : vérification accès remote git
KERN_VERIFY_REMOTE="$(dirname "$0")/../verify/verify_remote_access.sh"
if [ -x "$KERN_VERIFY_REMOTE" ]; then
  "$KERN_VERIFY_REMOTE" || exit 1
else
  echo "[Remote Access Gate] ERREUR : Script de vérification introuvable ($KERN_VERIFY_REMOTE)" >&2
  exit 1
fi

echo "== k3rn verify repo =="

need(){ [ -e "$1" ] || { echo "FAIL: missing $1" >&2; exit 1; }; }

need Kern
need Kern/PROMPT_MASTER_ORCHESTRATOR.md

if [ -f package.json ]; then
  echo "OK: package.json present at repo root."
  if [ -d src/app ] || [ -d app ]; then
    echo "OK: app directory detected at repo root."
  else
    if [ -f k0_skeleton/package.json ]; then
      echo "OK: k0_skeleton workspace detected."
      if [ -d k0_skeleton/src/app ] || [ -d k0_skeleton/app ]; then
        echo "OK: k0_skeleton app directory present."
      else
        echo "FAIL: missing k0_skeleton/src/app (or app)" >&2; exit 1;
      fi
    else
      echo "INFO: no app at repo root; no k0_skeleton/package.json found."
    fi
  fi
else
  echo "INFO: package.json not present yet (expected before PR_001)."
fi

echo "OK."
