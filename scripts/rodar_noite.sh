#!/usr/bin/env bash
# Overnight queue, fine-tuning first: v3 for the base Qwen models, then one execution of the
# fine-tuned models (as soon as resultados_ft.zip from Colab is in ~/Downloads) and a partial
# evaluation, then v3 Gemma, the remaining fine-tuned executions and the final evaluation.
# One model in memory at a time (8 GB Mac). Resumable: main_v2 skips runs already logged.
# Usage: caffeinate -i scripts/rodar_noite.sh [resultados_ft.zip]
set -uo pipefail
cd "$(dirname "$0")/.."
PY=env_langgraph/bin/python
MODELOS_DIR="${MODELOS_DIR:-$HOME/models}"
ZIP="${1:-$HOME/Downloads/resultados_ft.zip}"
unset ELECTRON_RUN_AS_NODE

porta() {
  case "$1" in
    gemma) echo 8081 ;; qwen) echo 8082 ;; qwen-coder) echo 8083 ;;
    gemma-ft) echo 8084 ;; qwen-ft) echo 8085 ;; qwen-coder-ft) echo 8086 ;;
  esac
}
arquivo() {
  case "$1" in
    gemma-ft) echo gemma3-270m-cypress-ft-q8_0.gguf ;;
    qwen-ft) echo qwen2.5-0.5b-cypress-ft-q8_0.gguf ;;
    qwen-coder-ft) echo qwen2.5-coder-0.5b-cypress-ft-q8_0.gguf ;;
  esac
}

# rodar <modelo> <execucoes> [extra args for main_v2]
rodar() {
  local modelo=$1 execucoes=$2; shift 2
  local p; p=$(porta "$modelo")
  pkill -f llama-server; sleep 2
  scripts/iniciar_slms.sh "$modelo"
  until curl -s "localhost:$p/health" | grep -q ok; do sleep 2; done
  echo "##### $(date '+%H:%M') $modelo (executions 1-$execucoes)"
  $PY -u -m src.main_v2 --versao v3 --modelos "$modelo" --modos livre estruturado --execucoes "$execucoes" "$@"
  pkill -f llama-server; sleep 2
}

# fine-tuned GGUFs: unzip once the Colab download is there (waits up to 4 h the first time)
modelos_ft() {
  local espera=${1:-0} t=0
  while [ ! -f "$ZIP" ] && [ $t -lt "$espera" ]; do sleep 60; t=$((t + 60)); done
  if [ -f "$ZIP" ]; then
    mkdir -p results/finetune
    unzip -o -q -j "$ZIP" '*.gguf' -d "$MODELOS_DIR"
    unzip -o -q -j "$ZIP" 'treino_info_*.json' -d results/finetune
  fi
  for m in qwen-coder-ft qwen-ft gemma-ft; do
    [ -f "$MODELOS_DIR/$(arquivo "$m")" ] && echo "$m"
  done
}

rodar qwen 3
rodar qwen-coder 3

FT=$(modelos_ft 14400)
echo "##### $(date '+%H:%M') fine-tuned models: ${FT:-none}"
for m in $FT; do rodar "$m" 1 --sem-exemplos; done
echo "##### $(date '+%H:%M') partial evaluation"
$PY -u -m src.avaliar

rodar gemma 3

FT=$(modelos_ft 0)
for m in $FT; do rodar "$m" 3 --sem-exemplos; done
echo "##### $(date '+%H:%M') final evaluation"
$PY -u -m src.avaliar
echo "##### $(date '+%H:%M') done"
