#!/usr/bin/env bash
# Evaluates the fine-tuned SLMs (finetune/finetune_colab.ipynb) in the v3 pipeline, zero-shot,
# one model at a time, then the evaluation of all specs.
# Usage: caffeinate -i scripts/rodar_ft.sh [resultados_ft.zip]   (default: ~/Downloads/resultados_ft.zip)
set -uo pipefail
cd "$(dirname "$0")/.."
PY=env_langgraph/bin/python
MODELOS_DIR="${MODELOS_DIR:-$HOME/models}"
unset ELECTRON_RUN_AS_NODE

ZIP="${1:-$HOME/Downloads/resultados_ft.zip}"
mkdir -p results/finetune
unzip -o -j "$ZIP" '*.gguf' -d "$MODELOS_DIR"
unzip -o -j "$ZIP" 'treino_info_*.json' -d results/finetune

pkill -f llama-server; sleep 2
for modelo in qwen-coder-ft qwen-ft gemma-ft; do
  case "$modelo" in
    gemma-ft)      arquivo=gemma3-270m-cypress-ft-q8_0.gguf;        porta=8084 ;;
    qwen-ft)       arquivo=qwen2.5-0.5b-cypress-ft-q8_0.gguf;       porta=8085 ;;
    qwen-coder-ft) arquivo=qwen2.5-coder-0.5b-cypress-ft-q8_0.gguf; porta=8086 ;;
  esac
  if [ ! -f "$MODELOS_DIR/$arquivo" ]; then echo "##### $modelo: $arquivo not found, skipped"; continue; fi
  scripts/iniciar_slms.sh "$modelo"
  until curl -s "localhost:$porta/health" | grep -q ok; do sleep 2; done
  echo "##### $(date '+%H:%M') $modelo"
  $PY -u -m src.main_v2 --versao v3 --modelos "$modelo" --modos livre estruturado --execucoes 3 --sem-exemplos
  pkill -f "port $porta"; sleep 2
done
echo "##### $(date '+%H:%M') evaluation"
$PY -u -m src.avaliar
echo "##### $(date '+%H:%M') done"
