#!/usr/bin/env bash
# Starts one llama-server per local model (ports must match PORTAS_LOCAIS in src/graph_v2.py).
# Usage: scripts/iniciar_slms.sh [modelo ...]   (default: gemma qwen qwen-coder)
# Fine-tuned GGUFs from finetune/finetune_colab.ipynb go in $MODELOS_DIR with the names below.
set -euo pipefail
MODELOS_DIR="${MODELOS_DIR:-$HOME/models}"
LOG_DIR="$(cd "$(dirname "$0")/.." && pwd)/logs"
mkdir -p "$LOG_DIR"

[ $# -eq 0 ] && set -- gemma qwen qwen-coder
for modelo in "$@"; do
  case "$modelo" in
    gemma)         arquivo=gemma3-270m-it-Q8_0.gguf;                porta=8081 ;;
    qwen)          arquivo=qwen2.5-0.5b-instruct-q8_0.gguf;         porta=8082 ;;
    qwen-coder)    arquivo=qwen2.5-coder-0.5b-instruct-q8_0.gguf;   porta=8083 ;;
    gemma-ft)      arquivo=gemma3-270m-cypress-ft-q8_0.gguf;        porta=8084 ;;
    qwen-ft)       arquivo=qwen2.5-0.5b-cypress-ft-q8_0.gguf;       porta=8085 ;;
    qwen-coder-ft) arquivo=qwen2.5-coder-0.5b-cypress-ft-q8_0.gguf; porta=8086 ;;
    qwen-zs)       arquivo=qwen2.5-0.5b-instruct-q8_0.gguf;         porta=8087 ;;  # zero-shot ablation
    qwen-coder-zs) arquivo=qwen2.5-coder-0.5b-instruct-q8_0.gguf;   porta=8088 ;;
    *) echo "Unknown model: $modelo"; exit 1 ;;
  esac
  echo "Starting $modelo on port $porta"
  nohup llama-server -m "$MODELOS_DIR/$arquivo" --port "$porta" \
    --ctx-size 4096 --jinja --threads 4 > "$LOG_DIR/llama-$modelo.log" 2>&1 &
done
