#!/usr/bin/env bash
# Push only when every suite passes.
#
# Main, 1 Jan 2027: a suite that runs and does not gate the push is a report, not a check. Earlier
# today a commit went out with a failing assertion in it because the command that ran the suite and
# the command that pushed were separate lines and the first one's exit status was never consulted.
#
#   scripts/push-if-green.sh <message-file> <path> [path...]
#
# It runs every test file in scripts/test-*.mjs, stops at the first failure, and only then stages the
# named paths, commits and pushes. Nothing is committed when a suite fails, so a red suite cannot
# leave a half-made commit behind.
set -euo pipefail
cd "$(dirname "$0")/.."

if [ "$#" -lt 2 ]; then
  echo "usage: $0 <commit-message-file> <path> [path...]" >&2
  exit 2
fi
MSG="$1"; shift
if [ ! -f "$MSG" ]; then echo "no such message file: $MSG" >&2; exit 2; fi

failed=0
for t in scripts/test-*.mjs; do
  echo "== $t"
  if ! node "$t"; then
    echo "FAILED: $t - nothing committed, nothing pushed" >&2
    failed=1
    break
  fi
done
if [ "$failed" -ne 0 ]; then
  exit 1
fi


# 1 يناير 2027: بناء محلي لا يُنتج كل ملفات docs (مثل docs/digest.json الذي يكتبه digest.mjs في مهمة
# التحديث فقط). فتكون الملفات غائبة عن الشجرة، وgit add يحذفها من المستودع، ويُخدم على الحافة نسخة
# قديمة. نُعيد كل ملف موجود في origin/main وغائب محليًا قبل الإضافة. MISSING-FROM-BUILD
if git rev-parse --verify -q origin/main >/dev/null; then
  missing=$(comm -23 <(git ls-tree -r --name-only origin/main -- docs | sort) <(git ls-files docs | sort))
  if [ -n "$missing" ]; then
    echo "$missing" | while read -r f; do [ -n "$f" ] && git checkout origin/main -- "$f"; done
    echo "restored $(echo "$missing" | wc -l) docs file(s) the local build does not produce"
  fi
fi

git add -- "$@"
if git diff --cached --quiet; then
  echo "nothing staged; nothing to push"
  exit 0
fi
git commit -q -F "$MSG"
git fetch origin -q
git rebase --autostash -X theirs origin/main >/dev/null 2>&1 || { echo "rebase failed; commit kept locally, not pushed" >&2; exit 1; }
TOKEN=$(cat /home/sandbox/.vault/github-repo-push-token-a29db9/password)
git push "https://x-access-token:${TOKEN}@github.com/mahmoedrabso8-png/gulf-jobs.git" HEAD:main 2>&1 | tail -1
git log --oneline -1
