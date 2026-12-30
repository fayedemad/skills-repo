#!/usr/bin/env bash
# Usage: bash run-grid.sh <run-id> [<run-id> ...]   run ids like A-small-r1, C-large-r2
# Runs in the scratchpad copy; results go to grid/. Skips finished runs; stops on the first failure.
set -u
T="C:/Users/Fayed/projects/personal/delegation-test"
P="C:/Users/Fayed/AppData/Local/Temp/claude/s/631154964446/scratchpad/pilot"
G="$T/grid"; mkdir -p "$G"
cd "$P/proj" || exit 1
TOOLS=(Read Glob Grep Edit Write Agent "Bash(npm test*)" "Bash(npm run typecheck*)" "Bash(npm run build*)" "Bash(npx tsx*)" "Bash(git status*)" "Bash(git diff*)" "Bash(ls*)")
PAD="Read each of these files in full, then reply only with the word ready. Do not edit anything. docs/HANDOFF.md docs/design/architecture.md docs/plans/tech-plan-frontend-track.md docs/design/design-learning-tracks.md docs/design/design-playground-tests.md docs/design/design-playground-resilience.md docs/design/design-playground-microservices.md content/frontend/01-url-to-pixels.md content/frontend/02-rendering-pipeline.md content/frontend/03-rendering-strategies.md content/frontend/04-hydration-server-components.md content/frontend/05-web-vitals.md content/frontend/06-loading-assets.md lib/viz/fe-load.ts lib/viz/fe-perf.ts lib/viz/index.ts tests/viz-fe.test.ts"
TASK=$(cat "$T/pilot/task.txt")
reset() { git reset -q && git checkout -q -- . && git clean -fdq; }

for ID in "$@"; do
  [ -s "$G/$ID.json" ] && { echo "skip $ID"; continue; }
  OPT=${ID%%-*}; REST=${ID#*-}; SIZE=${REST%%-*}; REP=${REST#*-}
  case $OPT in A|B|C) MODEL=claude-opus-5-5; M=opus;; D|E) MODEL=claude-sonnet-5-5; M=sonnet;; esac
  EXTRA=(); case $OPT in A|D) EXTRA=(--disallowedTools Agent);; esac
  PROMPT="$(cat "$T/pilot/arm-$OPT.txt")

$TASK"
  reset
  SESS=()
  if [ "$SIZE" = large ]; then
    BF="$G/base-$M-$REP.json"
    if [ ! -s "$BF" ]; then
      claude -p "$PAD" --model $MODEL --output-format json --allowedTools Read Glob Grep > "$BF" 2> "$G/base-$M-$REP.err"
      RC=$?; echo "base $M $REP exit=$RC" | tee -a "$G/runs.log"; [ $RC -eq 0 ] || { rm -f "$BF"; exit 1; }
    fi
    SESS=(--resume "$(jq -r .session_id "$BF")" --fork-session)
  fi
  START=$(date +%s)
  claude -p "$PROMPT" --model $MODEL "${SESS[@]}" --output-format json --allowedTools "${TOOLS[@]}" "${EXTRA[@]}" > "$G/$ID.json" 2> "$G/$ID.err"
  RC=$?; echo "$ID exit=$RC secs=$(( $(date +%s) - START ))" | tee -a "$G/runs.log"
  if [ $RC -ne 0 ] || ! jq -e '.is_error==false' "$G/$ID.json" >/dev/null 2>&1; then
    mv -f "$G/$ID.json" "$G/$ID.failed.json" 2>/dev/null; echo "stopping: $ID failed" | tee -a "$G/runs.log"; reset; exit 1
  fi
  git add -A -N . && git diff > "$G/$ID.patch"; git reset -q
  npm test > "$G/$ID-test.log" 2>&1; Ts=$?
  npm run typecheck > "$G/$ID-typecheck.log" 2>&1; Cs=$?
  npm run build > "$G/$ID-build.log" 2>&1; Bs=$?
  echo "$ID test=$Ts typecheck=$Cs build=$Bs" | tee -a "$G/runs.log"
done
reset
echo "batch done"
