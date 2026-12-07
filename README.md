# LangGraph RAG Pipeline for Cypress E2E Test Script Generation

Artifact for the paper *"Using LLMs to Generate Test Automation Scripts for the Cypress Framework: A Comparison between StackSpot AI and LangGraph"*, submitted to SBQS 2026.

## Contents

```
├── src/
│   ├── graph.py        # LangGraph StateGraph pipeline (RAG + LLM nodes)
│   ├── database.py     # ChromaDB indexing and retrieval
│   └── main.py         # Experiment runner — reads spreadsheet and saves generated specs
├── specs/              # Generated Cypress scripts (60 experiment executions)
├── data/
│   ├── Execucao_Experimento.xlsx  # Full experiment results spreadsheet
│   └── Telas_e_Elementos.md       # SauceDemo element ID mapping (knowledge base)
├── requirements.txt
├── .env.example
└── README.md
```

## Prerequisites

- Python 3.10+
- An **OpenAI API key** (for GPT-4.1 and `text-embedding-3-small` embeddings)
- An **OpenRouter API key** (for Llama 4 Maverick via `meta-llama/llama-4-maverick`)

## Setup

```bash
# 1. Clone the repository
git clone <repository-url>
cd <repository-folder>

# 2. Create and activate a virtual environment
python3 -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Configure API keys
cp .env.example .env
# Edit .env and fill in your OPENAI_API_KEY and OPENROUTER_API_KEY
```

## Reproducing the experiment

```bash
# From the project root:
python -m src.main
```

This will:
1. Index the SauceDemo element ID mapping in a local ChromaDB vector store
2. Read each experiment row from `data/Execucao_Experimento.xlsx` (LangGraph sheet)
3. Generate a Cypress script for each (requirement × format × model × execution) combination
4. Save scripts to `specs/` and write metrics back to the spreadsheet

The spreadsheet already contains the original experiment results. Running again will overwrite the metric columns with new values.

## Running a single requirement

```python
from src.main import preparar_banco_saucedemo, rodar_experimento

preparar_banco_saucedemo()
resultado = rodar_experimento(
    requisito_teste="RF1: The system shall allow users to log in ...",
    provedor="openai",          # or "llama"
    nome_spec="my_test",
)
```

## Environment variables

| Variable | Description |
|---|---|
| `OPENAI_API_KEY` | OpenAI API key (GPT-4.1 + embeddings) |
| `OPENROUTER_API_KEY` | OpenRouter API key (Llama 4 Maverick) |
| `EXCEL_PATH` | Path to the experiment spreadsheet (optional, default: `data/Execucao_Experimento.xlsx`) |

## Pipeline architecture

```
Requirement text
      │
      ▼
┌─────────────────┐
│  recuperar_rag  │  Semantic search in ChromaDB (k=3)
│  (RAG Node)     │  Model: text-embedding-3-small
└────────┬────────┘
         │ RAG context (top-3 fragments)
         ▼
┌─────────────────┐
│  gerar_script   │  GPT-4.1 or Llama 4 Maverick
│  (LLM Node)     │  via ChatPromptTemplate (see Listing 1 in paper)
└────────┬────────┘
         │
         ▼
  Cypress .cy.js script
```

## Prompt structure (Listing 1)

```
[System]
You are a QA Engineer specialized in Cypress. Generate E2E test scripts
in JavaScript for the provided requirement.
MANDATORY RULE: Use EXCLUSIVELY the selectors listed below, retrieved from
the application knowledge base. Do not use alternative selectors such as
[data-test], .class or others not listed.

Retrieved RAG context:
{context}

[User]
Requirement: {requirement}
```

## Notes

- The `chroma_db/` directory is created automatically on first run and is excluded from version control.
- The Llama 4 Maverick model was accessed via OpenRouter because it was unavailable as a serverless endpoint on Together AI during the experiment period.
- The `specs/` folder contains all 60 generated scripts from the original experiment (RF1–RF5 and HU1–HU5, with GPT-4.1 and Llama 4 Maverick, 3 repetitions each).

---

# v2: prompt, RAG and fine-tuning for small models

The v1 pipeline above is kept unchanged (`src/graph.py`, `src/main.py`, `specs/`). v2 adds a
second pipeline aimed at small local models (SLMs) and an execution-based evaluation.

```
src/
├── knowledge_base.py   # same 16 elements, v2 format (executable selectors, screens, PT/EN names)
├── database.py         # + v2 retriever (screen chunks + navigation-flow expansion)
├── prompts.py          # prompt v2 (rules, 2 examples, free code or JSON plan)
├── estruturado.py      # structured mode: JSON Schema (selector enums) -> Cypress template
├── validacao.py        # static checks used by the repair loop and the evaluation
├── graph_v2.py         # retrieve -> generate -> validate --(errors)--> repair
├── main_v2.py          # experiment runner (specs_v2/, results/v2_execucoes.jsonl, sheet LangGraph_v2)
├── avaliar.py          # same metrics for v1 and v2, including running the specs with Cypress
└── finetune/
    ├── cenarios.py      # training knowledge base + 48 scenarios (not in the experiment)
    ├── gerar_dataset.py # gold specs validated on Cypress, requirements by GPT-4.1, chat dataset
    ├── treinar.py       # LoRA fine-tuning + merge (runs on Colab/Kaggle T4)
    └── empacotar.py     # zips treinar.py + dataset for the notebook
finetune/finetune_colab.ipynb   # training + GGUF export
e2e/                            # Cypress project used to execute generated specs
scripts/iniciar_slms.sh         # one llama-server per local model
```

## What changed and why

| v1 problem | v2 change |
|---|---|
| k=3 one-element chunks: RF5 needs 11 elements, login errors need 4 | one chunk per screen + screens on the navigation path to the retrieved one (recall 100% on the 10 requirements) |
| Requirements in PT, knowledge base in EN | PT and EN names for screens and elements |
| `id: user-name` and error texts are not selectors | `cy.get('#user-name')`, `.error-message-container`, `.complete-header` |
| No base URL / users in context (SLMs used `example.com`) | application block: URL, page URLs, valid/locked users, password |
| Open prompt, temperature 0.7, loops | numbered rules, two examples of features outside the experiment, temperature 0.2, repeat penalty 1.1 |
| No validation (`erros_encontrados` unused) | static validation + one repair round with the errors |
| Regex metrics only | specs executed on saucedemo.com with Cypress (`executou`, `correto`) |

**Structured mode** (`--modos estruturado`): the model emits a JSON plan whose selector fields
are enums of the retrieved selectors (llama-server turns the JSON Schema into a grammar), and a
fixed template renders the Cypress code. Selectors cannot be invented and the code is always
valid; what is measured is whether the model picks the right steps.

## Running

```bash
scripts/iniciar_slms.sh                      # gemma (8081), qwen (8082), qwen-coder (8083)
python -m src.main_v2 --modelos openai qwen-coder qwen gemma --modos livre estruturado --execucoes 3
python -m src.avaliar                        # results/avaliacao.csv + summary table
```

`ELECTRON_RUN_AS_NODE` (set by VS Code terminals) breaks the Cypress binary; the scripts remove it.

## Fine-tuning

```bash
python -m src.finetune.gerar_dataset             # finetune/data/train.jsonl, val.jsonl
python -m src.finetune.gerar_dataset --estrito   # variant without scenarios close to the experiment
python -m src.finetune.empacotar                 # finetune/finetune_pacote.zip
```

Open `finetune/finetune_colab.ipynb` in Colab (T4) or Kaggle, upload the zip, run all
(dependencies in `requirements-finetune.txt`). Put the three `.gguf` files in `~/models`
(sources, SHA-256 hashes and download links of every model file are in `MODELOS.md`), then:

```bash
scripts/iniciar_slms.sh gemma-ft qwen-ft qwen-coder-ft
python -m src.main_v2 --versao v3 --modelos qwen-coder-ft qwen-ft gemma-ft --sem-exemplos
python -m src.avaliar
```

Fine-tuned models are trained with the zero-shot prompt v3 (no examples, test data retrieved
for the requirement), so they run with `--versao v3 --sem-exemplos`, which also shortens the
prompt. The training scenarios only use valid credentials: the model learns to type the values
of "Test data", and the retrieval picks them for each requirement.

**Leakage control.** Training uses 48 SauceDemo scenarios that are not experiment
requirements (sorting, product details, cart, menu, checkout validations...). No scenario
reproduces valid login, wrong password, wrong user, locked user or complete purchase. 11
scenarios share most steps with one of those (e.g. "username is required", "checkout overview
total") and are tagged `proximo`; `--estrito` drops them for an ablation. All gold specs pass
on Cypress before being used. Train/validation split is by scenario.

**Status of the strict ablation.** The strict dataset was generated (`finetune/data/*_estrito.jsonl`,
`estatisticas_estrito.json`), but no model was trained on it: all fine-tuned results reported
here use the full dataset (`train.jsonl` / `val.jsonl`).

**Training records.** `results/finetune/treino_info_<model>.json` keeps the arguments, the loss
and eval-loss history and the check on the validation set for each model. The Colab notebook was
saved without cell outputs, and the LoRA adapters were not kept (only the merged GGUF files).

# v3: test data retrieval and execution-driven repair

The v2 SLM errors were mostly wrong test data (valid credentials typed for "invalid password" or
"locked user" requirements) and tests that never reached the expected screen. v3 (`--versao v3`)
adds two steps to v2:

- **Test data retrieval** (`knowledge_base.selecionar_dados_teste`): each user/password has a
  regex of the usual ways to name it in a requirement; only the selected values go to the
  context ("Test data"), the valid ones by default, plus the rule "type exactly these values".
  10/10 on the experiment requirements; on 40 held-out GPT-4.1 paraphrases written after the
  lexicon, 30/40 exact and 33/40 with the same outcome on the site
  (`results/v3_dados_teste_teste.json`).
- **Execution-driven repair** (`graph_v2.reparar_por_execucao`): after each (model, mode)
  group, specs run on Cypress; a failing spec goes back to the model once with the Cypress
  error, and the new spec is kept only if it passes the static checks. Specs before this step
  are kept in `specs_v3_pre/` (evaluated as `v3-pre`, the ablation); log in
  `results/v3_reparo_execucao.jsonl`.

```bash
caffeinate -i scripts/rodar_v3.sh   # one model at a time (8 GB Mac), then python -m src.avaliar
```

`correto` uses a requirement oracle (`avaliar.ORACULO`): a passing spec must also check the
outcome of the acceptance criterion. Without it, Gemma copying the HU8 prompt example scored
80% (the copy passes and uses the login fields).

## Threats to validity (v2/v3)

- v3 test-data terms were written knowing the 10 requirements; the held-out paraphrases above
  measure how much of it generalises.
- Execution-driven repair uses the real application during generation (as a tester would);
  the oracle prevents "passing" by weakening the assertion.

- Timing: local SLMs run on a 2-core Intel CPU; generation time is not comparable to APIs, and
  part of the v2 run shared the CPU with dataset generation.
- Execution depends on saucedemo.com being online and unchanged.
- The training domain is the same application (in-domain fine-tuning); results say how well a
  team can specialise a small model on its own app, not how it generalises to other apps.
- The structured mode delegates code syntax to a template; compare it with free mode, not as
  the same task.
