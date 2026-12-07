# Model files

The small models run locally with llama.cpp (`llama-server`) as GGUF files in `~/models`
(`scripts/iniciar_slms.sh`). The files are too large for git, so this page records where each one
comes from and its SHA-256 hash, so that a copy can be checked to be exactly the file used in the
experiment:

```bash
shasum -a 256 ~/models/*.gguf
```

## Base models (downloaded, not modified)

The hashes match the files published in the official Hugging Face repositories (checked on 2026-12-06).

| File in `~/models` | Source (Hugging Face) | Original file name | SHA-256 |
|---|---|---|---|
| `gemma3-270m-it-Q8_0.gguf` | [ggml-org/gemma-3-270m-it-GGUF](https://huggingface.co/ggml-org/gemma-3-270m-it-GGUF) | `gemma-3-270m-it-Q8_0.gguf` | `0ef57d2c838458a1952664260dcba38e5bdda37494f3af732f06e4add24068e3` |
| `qwen2.5-0.5b-instruct-q8_0.gguf` | [Qwen/Qwen2.5-0.5B-Instruct-GGUF](https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF) | same | `ca59ca7f13d0e15a8cfa77bd17e65d24f6844b554a7b6c12e07a5f89ff76844e` |
| `qwen2.5-coder-0.5b-instruct-q8_0.gguf` | [Qwen/Qwen2.5-Coder-0.5B-Instruct-GGUF](https://huggingface.co/Qwen/Qwen2.5-Coder-0.5B-Instruct-GGUF) | same | `e1a77721fa97d412f121878223eec81fb4ae6f271e18f922d746711f67b344d1` |

The Gemma file was renamed after download (`gemma-3-…` → `gemma3-…`); the name used here is the one
`scripts/iniciar_slms.sh` expects.

## Fine-tuned models (produced in this work)

LoRA (rank 16, alpha 32, all linear layers, 3 epochs, lr 2e-4) merged into the base model and exported to GGUF Q8_0 with
`finetune/finetune_colab.ipynb`. Training configuration, loss curves and the validation check are in
`results/finetune/treino_info_<model>.json`. The LoRA adapters were not kept, only the merged GGUF.

| File in `~/models` | Base model (training) | SHA-256 | Download |
|---|---|---|---|
| `gemma3-270m-cypress-ft-q8_0.gguf` | `unsloth/gemma-3-270m-it` | `81b88b71ee55e0ad1dad7f9564aad052cf9bd9c8ab7f365338a9553d3c488437` | [download](https://github.com/allangstxra/llm-slm-e2e-test-generation/releases/download/v1.0-modelos/gemma3-270m-cypress-ft-q8_0.gguf) |
| `qwen2.5-0.5b-cypress-ft-q8_0.gguf` | `Qwen/Qwen2.5-0.5B-Instruct` | `c991b092b9e1136a782c93a057d90d4cd86e1966da24c3ab4669138bbfb31667` | [download](https://github.com/allangstxra/llm-slm-e2e-test-generation/releases/download/v1.0-modelos/qwen2.5-0.5b-cypress-ft-q8_0.gguf) |
| `qwen2.5-coder-0.5b-cypress-ft-q8_0.gguf` | `Qwen/Qwen2.5-Coder-0.5B-Instruct` | `7fc06e065ca01ce0738d421e148a8d956638dea81e9581121ca6ffeb22d17a2c` | [download](https://github.com/allangstxra/llm-slm-e2e-test-generation/releases/download/v1.0-modelos/qwen2.5-coder-0.5b-cypress-ft-q8_0.gguf) |

The fine-tuned files (≈1.3 GB in total) are published as assets of the
[v1.0-modelos release](https://github.com/allangstxra/llm-slm-e2e-test-generation/releases/tag/v1.0-modelos);
the SHA-256 digests GitHub reports for them match the hashes above.

```bash
mkdir -p ~/models && cd ~/models
gh release download v1.0-modelos --repo allangstxra/llm-slm-e2e-test-generation --pattern '*.gguf'
shasum -a 256 *-cypress-ft-q8_0.gguf
```

## Models accessed through APIs

| Model | Provider | Notes |
|---|---|---|
| GPT-4.1 (`gpt-4.1`) | OpenAI API | Generation (v1–v3) and the fine-tuning requirement paraphrases (`src/finetune/gerar_dataset.py`). Scheduled to leave the API on 2027-01-14; all outputs are kept in `specs*/`, `results/` and `finetune/data/` |
| Llama 4 Maverick (`meta-llama/llama-4-maverick`) | OpenRouter | v1 only |
| `text-embedding-3-small` | OpenAI API | Embeddings for the RAG retriever |
