#!/usr/bin/env bash
# Runs the v3 experiment one model at a time (only that model's llama-server in memory, the Mac
# has 8 GB), then the evaluation of all specs. Resumable: main_v2 skips runs already logged.
# Usage: caffeinate -i scripts/rodar_v3.sh [modelo ...]   (default: openai qwen qwen-coder gemma)
set -uo pipefail
cd "$(dirname "$0")/.."
PY=env_langgraph/bin/python
unset ELECTRON_RUN_AS_NODE

porta() {
  case "$1" in gemma) echo 8081 ;; qwen) echo 8082 ;; qwen-coder) echo 8083 ;; *) echo "" ;; esac
}

[ $# -eq 0 ] && set -- openai qwen qwen-coder gemma
pkill -f llama-server; sleep 2
for modelo in "$@"; do
  p=$(porta "$modelo")
  if [ -n "$p" ]; then
    scripts/iniciar_slms.sh "$modelo"
    until curl -s "localhost:$p/health" | grep -q ok; do sleep 2; done
  fi
  echo "##### $(date '+%H:%M') $modelo"
  $PY -u -m src.main_v2 --versao v3 --modelos "$modelo" --modos livre estruturado --execucoes 3
  [ -n "$p" ] && pkill -f "port $p"
  sleep 2
done
echo "##### $(date '+%H:%M') evaluation"
$PY -u -m src.avaliar
echo "##### $(date '+%H:%M') done"
