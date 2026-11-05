#!/usr/bin/env python3
"""Exporte un notebook Jupyter pour le portfolio, sans créer de dépôt à part.

Usage : python outils/export_notebook.py chemin/mon_notebook.ipynb [slug]

Produit :
  assets/figures/<slug>-NN.png   les images (matplotlib) trouvées dans les sorties
  travaux/<slug>.html            le notebook en HTML SANS le code (si nbconvert est installé : pip install nbconvert)
"""
import base64, json, pathlib, re, subprocess, sys
src = pathlib.Path(sys.argv[1]); slug = sys.argv[2] if len(sys.argv) > 2 else re.sub(r"[^a-z0-9]+", "-", src.stem.lower()).strip("-")
nb = json.loads(src.read_text(encoding="utf-8"))
out = pathlib.Path("assets/figures"); out.mkdir(parents=True, exist_ok=True)
n = 0
for cell in nb["cells"]:
    if cell["cell_type"] != "code": continue
    for o in cell.get("outputs", []):
        png = o.get("data", {}).get("image/png")
        if png:
            n += 1; (out / f"{slug}-{n:02d}.png").write_bytes(base64.b64decode(png))
print(f"{n} figure(s) extraite(s) dans {out}/ : choisis les 3 à 5 meilleures, supprime le reste.")
try:
    pathlib.Path("travaux").mkdir(exist_ok=True)
    subprocess.run([sys.executable, "-m", "jupyter", "nbconvert", "--to", "html", "--no-input", "--output-dir", "travaux", "--output", slug + ".html", str(src)], check=True)
    print(f"HTML sans code : travaux/{slug}.html")
except Exception as e:
    print("nbconvert indisponible (pip install nbconvert) :", e)
