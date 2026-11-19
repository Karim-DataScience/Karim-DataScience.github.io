#!/usr/bin/env python3
"""Publie un dossier de projet sur GitHub SANS falsifier l'historique.

Usage : python outils/publier_depot.py DOSSIER URL_DU_DEPOT [--oui]

- Dossier avec historique Git : il est poussé tel quel, les dates réelles des commits sont conservées.
- Dossier sans historique : un premier commit est créé à la date du jour (aucun antidatage).
  Ajoute alors « Projet démarré en <mois année> » dans le README.
- Avant tout : recherche de secrets (clés, mots de passe), de gros fichiers et de médias.
  Si quelque chose est trouvé, le script s'arrête ; corrige, ou relance avec --oui en connaissance de cause.
  Un secret déjà présent dans l'historique doit être purgé (git filter-repo), pas seulement supprimé.
"""
import os, re, subprocess, sys

dossier, url = sys.argv[1], sys.argv[2]
force = "--oui" in sys.argv
PAT = re.compile(r"(sk-[A-Za-z0-9]{20,}|AIza[0-9A-Za-z_\-]{30,}|ghp_[A-Za-z0-9]{30,}|xox[abp]-[A-Za-z0-9-]+|AKIA[0-9A-Z]{16}"
                 r"|(?i:api[_-]?key|secret|token|password|mot_de_passe)\s*[:=]\s*['\"][^'\"]{8,})")
BAD_NAMES = (".env", "id_rsa", ".pem", ".key", "credentials.json", "service-account")
MEDIA = (".mp4", ".mov", ".wav", ".mp3", ".psd", ".zip")
SKIP = {".git", "node_modules", "venv", ".venv", "__pycache__", "dist", "build"}


def git(*a):
    return subprocess.run(["git", "-C", dossier, *a], capture_output=True, text=True)


problemes = []
for racine, dirs, fichiers in os.walk(dossier):
    dirs[:] = [d for d in dirs if d not in SKIP]
    for f in fichiers:
        p = os.path.join(racine, f)
        rel = os.path.relpath(p, dossier)
        low = f.lower()
        if any(low == b or low.endswith(b) for b in BAD_NAMES):
            problemes.append(f"fichier sensible : {rel}")
        if low.endswith(MEDIA):
            problemes.append(f"média ou archive (droits ? poids ?) : {rel}")
        try:
            taille = os.path.getsize(p)
            if taille > 50 * 1024 * 1024:
                problemes.append(f"fichier > 50 Mo : {rel}")
            elif taille < 1024 * 1024:
                if PAT.search(open(p, encoding="utf-8", errors="ignore").read()):
                    problemes.append(f"secret probable dans : {rel}")
        except OSError:
            pass

a_historique = os.path.isdir(os.path.join(dossier, ".git")) and git("rev-parse", "HEAD").returncode == 0
if a_historique:
    n = len(PAT.findall(git("log", "--all", "-p", "--no-color").stdout))
    if n:
        problemes.append(f"{n} secret(s) probable(s) dans l'HISTORIQUE Git : purge nécessaire (git filter-repo)")

if problemes:
    print("À vérifier avant publication :")
    for x in problemes[:40]:
        print(" -", x)
    if not force:
        sys.exit("Arrêt. Corrige, ou relance avec --oui.")

if not a_historique:
    subprocess.run(["git", "-C", dossier, "init"], check=True)
    gi = os.path.join(dossier, ".gitignore")
    if not os.path.exists(gi):
        open(gi, "w").write(".env\nnode_modules/\n__pycache__/\nvenv/\n*.log\n")
    git("add", "-A")
    subprocess.run(["git", "-C", dossier, "commit", "-m", "Premier commit"], check=True)

git("remote", "remove", "origin")
git("remote", "add", "origin", url)
git("branch", "-M", "main")
r = subprocess.run(["git", "-C", dossier, "push", "-u", "origin", "main"])
print("Publié." if r.returncode == 0 else "Échec du push : vérifie l'URL et tes droits GitHub.")
