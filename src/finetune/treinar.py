"""LoRA fine-tuning of a small chat model on the Cypress dataset (gerar_dataset.py).

Self-contained (no imports from this repo) so it can be uploaded alone to Colab/Kaggle
together with train.jsonl / val.jsonl; see finetune/finetune_colab.ipynb.

- loss only on the assistant answer (prompt tokens masked with -100)
- LoRA on all linear layers; fp32 on GPUs without bf16 (T4), bf16 otherwise
- after training: quick check on the validation set, LoRA merged into the base model and
  saved in Hugging Face format, ready for llama.cpp's convert_hf_to_gguf.py

Usage:
    python treinar.py --modelo Qwen/Qwen2.5-Coder-0.5B-Instruct --saida qwen-coder-ft \
        --treino train.jsonl --val val.jsonl
"""
import argparse
import json
import re

import torch
from peft import LoraConfig, get_peft_model
from transformers import (AutoModelForCausalLM, AutoTokenizer, DataCollatorForSeq2Seq, Trainer,
                          TrainingArguments)


def carregar(caminho: str) -> list[dict]:
    with open(caminho, encoding="utf-8") as f:
        return [json.loads(l) for l in f]


def tokenizar(tok, mensagens: list[dict], max_len: int) -> dict | None:
    """Prompt and answer are tokenized separately and concatenated, exactly as at inference
    time (the server tokenizes the prompt and the model continues from it)."""
    prompt = tok.apply_chat_template(mensagens[:-1], tokenize=False, add_generation_prompt=True)
    completo = tok.apply_chat_template(mensagens, tokenize=False)
    assert completo.startswith(prompt), "chat template renders the prompt differently with the answer"
    ids_prompt = tok(prompt, add_special_tokens=False)["input_ids"]
    ids_resposta = tok(completo[len(prompt):], add_special_tokens=False)["input_ids"]
    ids = ids_prompt + ids_resposta
    if len(ids) > max_len:
        return None
    return {"input_ids": ids, "attention_mask": [1] * len(ids),
            "labels": [-100] * len(ids_prompt) + ids_resposta}


def preparar(tok, exemplos: list[dict], max_len: int) -> list[dict]:
    dados = [t for t in (tokenizar(tok, e["messages"], max_len) for e in exemplos) if t]
    tamanhos = sorted(len(d["input_ids"]) for d in dados)
    print(f"{len(dados)}/{len(exemplos)} examples (max_len={max_len}); "
          f"tokens: median {tamanhos[len(tamanhos) // 2]}, max {tamanhos[-1]}")
    return dados


@torch.no_grad()
def checar_validacao(model, tok, exemplos: list[dict], n: int) -> dict:
    """Greedy generation on n validation examples; exact match of the answer and, for the
    structured mode, valid JSON with the same steps."""
    model.eval()
    acertos = {"livre": [0, 0], "estruturado": [0, 0]}
    for e in exemplos[:n]:
        prompt = tok.apply_chat_template(e["messages"][:-1], tokenize=False, add_generation_prompt=True)
        entrada = tok(prompt, return_tensors="pt", add_special_tokens=False).to(model.device)
        saida = model.generate(**entrada, max_new_tokens=900, do_sample=False)
        texto = tok.decode(saida[0][entrada["input_ids"].shape[1]:], skip_special_tokens=True).strip()
        alvo = e["messages"][-1]["content"].strip()
        if e["modo"] == "estruturado":
            try:
                ok = json.loads(texto)["tests"][0]["steps"] == json.loads(alvo)["tests"][0]["steps"]
            except (json.JSONDecodeError, KeyError, IndexError, TypeError):
                ok = False
        else:
            linhas = lambda s: [l.strip() for l in s.splitlines() if re.match(r"\s*cy\.", l)]
            ok = linhas(texto) == linhas(alvo)
        acertos[e["modo"]][0] += ok
        acertos[e["modo"]][1] += 1
    resumo = {m: f"{a}/{t}" for m, (a, t) in acertos.items() if t}
    print(f"Validation (same steps as the gold answer): {resumo}")
    return resumo


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--modelo", required=True, help="Hugging Face id of the base instruct model")
    p.add_argument("--saida", required=True, help="output folder for the merged model")
    p.add_argument("--treino", default="train.jsonl")
    p.add_argument("--val", default="val.jsonl")
    p.add_argument("--epocas", type=float, default=3)
    p.add_argument("--lr", type=float, default=2e-4)
    p.add_argument("--rank", type=int, default=16)
    p.add_argument("--batch", type=int, default=2)
    p.add_argument("--acumulacao", type=int, default=8)
    p.add_argument("--max-len", type=int, default=3072)
    p.add_argument("--checar-val", type=int, default=20, help="validation examples to generate after training")
    p.add_argument("--max-passos", type=int, default=-1, help="smoke tests only")
    a = p.parse_args()

    torch.manual_seed(42)
    tok = AutoTokenizer.from_pretrained(a.modelo)
    if tok.pad_token is None:
        tok.pad_token = tok.eos_token
    bf16 = torch.cuda.is_available() and torch.cuda.is_bf16_supported()
    model = AutoModelForCausalLM.from_pretrained(
        a.modelo, dtype=torch.bfloat16 if bf16 else torch.float32,
        attn_implementation="eager" if "gemma" in a.modelo.lower() else "sdpa")

    treino = preparar(tok, carregar(a.treino), a.max_len)
    exemplos_val = carregar(a.val)
    val = preparar(tok, exemplos_val, a.max_len)

    model = get_peft_model(model, LoraConfig(
        r=a.rank, lora_alpha=2 * a.rank, lora_dropout=0.05, task_type="CAUSAL_LM",
        target_modules=["q_proj", "k_proj", "v_proj", "o_proj", "gate_proj", "up_proj", "down_proj"]))
    model.print_trainable_parameters()

    args = TrainingArguments(
        output_dir=f"{a.saida}-checkpoints", num_train_epochs=a.epocas, max_steps=a.max_passos,
        per_device_train_batch_size=a.batch, per_device_eval_batch_size=a.batch,
        gradient_accumulation_steps=a.acumulacao, learning_rate=a.lr, lr_scheduler_type="cosine",
        warmup_ratio=0.05, weight_decay=0.0, logging_steps=5, eval_strategy="epoch", save_strategy="no",
        bf16=bf16, gradient_checkpointing=True, gradient_checkpointing_kwargs={"use_reentrant": False},
        report_to="none", seed=42,
    )
    trainer = Trainer(model=model, args=args, train_dataset=treino, eval_dataset=val,
                      data_collator=DataCollatorForSeq2Seq(tok, padding=True, label_pad_token_id=-100))
    trainer.train()

    resumo = checar_validacao(model, tok, exemplos_val, a.checar_val) if a.checar_val else {}

    model = model.merge_and_unload()
    model.save_pretrained(a.saida, safe_serialization=True)
    tok.save_pretrained(a.saida)
    with open(f"{a.saida}/treino_info.json", "w") as f:
        json.dump({"base": a.modelo, "args": vars(a), "validacao": resumo,
                   "historico": trainer.state.log_history}, f, indent=1)
    print(f"Merged model saved to {a.saida}/")


if __name__ == "__main__":
    main()
