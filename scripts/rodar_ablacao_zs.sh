#!/usr/bin/env bash
# Zero-shot ablation: base Qwen models with the same prompt as the fine-tuned ones (v3, no examples),
# so "fine-tuned vs base" compares the same prompt. Waits for scripts/rodar_noite.sh to finish
# (one model in memory at a time), then evaluates and rebuilds the delivery folder.
# Usage: caffeinate -i scripts/rodar_ablacao_zs.sh [execucoes]   (default: 1)
set -uo pipefail
cd "$(dirname "$0")/.."
PY=env_langgraph/bin/python
EXECUCOES="${1:-1}"
unset ELECTRON_RUN_AS_NODE

until grep -q "^##### .* done" logs/rodar_noite.log; do sleep 60; done

for modelo in qwen-zs qwen-coder-zs; do
  case "$modelo" in qwen-zs) p=8087 ;; qwen-coder-zs) p=8088 ;; esac
  pkill -f llama-server; sleep 2
  scripts/iniciar_slms.sh "$modelo"
  until curl -s "localhost:$p/health" | grep -q ok; do sleep 2; done
  echo "##### $(date '+%H:%M') $modelo (executions 1-$EXECUCOES)"
  $PY -u -m src.main_v2 --versao v3 --modelos "$modelo" --modos livre estruturado --execucoes "$EXECUCOES" --sem-exemplos
  pkill -f llama-server; sleep 2
done
echo "##### $(date '+%H:%M') evaluation"
$PY -u -m src.avaliar
$PY scripts/montar_entrega.py
echo "##### $(date '+%H:%M') done"
