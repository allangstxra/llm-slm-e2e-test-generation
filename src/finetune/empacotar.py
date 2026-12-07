"""Zips what finetune/finetune_colab.ipynb needs: treinar.py and the dataset files."""
import glob
import os
import zipfile

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
DESTINO = os.path.join(RAIZ, "finetune", "finetune_pacote.zip")

with zipfile.ZipFile(DESTINO, "w", zipfile.ZIP_DEFLATED) as z:
    z.write(os.path.join(os.path.dirname(__file__), "treinar.py"), "treinar.py")
    for caminho in glob.glob(os.path.join(RAIZ, "finetune", "data", "*.jsonl")):
        if os.path.basename(caminho) != "requisitos.jsonl":
            z.write(caminho, os.path.basename(caminho))
    print("\n".join(z.namelist()))
print(f"-> {DESTINO}")
