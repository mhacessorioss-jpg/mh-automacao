"""Gera fotos de Natal em lote. Uso: python -m mh.natal <lista.json>
lista.json: [{"fotos": ["img1", "img2", ...], "prompt": "...", "saida": "caminho/saida.png"}]"""
import sys, json
from concurrent.futures import ThreadPoolExecutor
from . import config, gemini

def um(it):
    try:
        s = config.RAIZ / it["saida"]; s.parent.mkdir(parents=True, exist_ok=True)
        gemini.gerar_imagem(it["prompt"], [config.RAIZ / f for f in it["fotos"]], s)
        print("ok", it["saida"], flush=True)
    except Exception as e:
        print("erro", it["saida"], e, flush=True)

if __name__ == "__main__":
    lista = json.load(open(config.RAIZ / sys.argv[1], encoding="utf-8"))
    with ThreadPoolExecutor(4) as ex: list(ex.map(um, lista))
