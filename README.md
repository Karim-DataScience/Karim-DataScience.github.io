# Portfolio de Karim Merkache

Site statique pour GitHub Pages. Mode clair/sombre, FR/EN, polices auto-hébergées, aucun robot autorisé.

```
index.html, a-propos.html, parcours.html, publications.html, blog.html   Pages principales (FR)
credits.html, mentions-legales.html                                        Générique (sources) et mentions légales
404.html                                                                   Page « Valeur manquante » interactive
projets/        5 études de cas (dont Mujam-OCR), autres projets, explorateur SQL
blog/           9 articles
en/             Version anglaise (mêmes noms de fichiers)
fonts/          Bricolage Grotesque et Lora (licence OFL), auto-hébergées
og/             Images d'aperçu pour le partage (LinkedIn, etc.)
assets/         avatar.jpg, figures/ (graphiques des notebooks), logos/ (à fournir, voir LISEZMOI.txt)
outils/         export_notebook.py (figures + HTML sans code), publier_depot.py (publie un dossier sur GitHub avec garde-fous)
travaux/        (optionnel) notebooks exportés en HTML, hébergés dans ce même dépôt
site.js, site.css
robots.txt      Interdit tous les robots
cv-karim-merkache.pdf   À ajouter (le bouton se masque tant qu'il est absent)
```

## Mise en ligne
1. Dépôt `Karim-DataScience.github.io`, branche `main`, tous les fichiers à la racine.
2. Settings → Pages → Source : `main`, dossier `/ (root)`.

## Robots
Toutes les pages portent `noindex`, et `robots.txt` interdit tout. Ce sont des demandes respectées par les robots honnêtes, pas un blocage technique. Conséquence : le site n'apparaîtra pas dans Google, et certains réseaux peuvent ne pas afficher l'aperçu du lien. Pour autoriser uniquement les aperçus de partage, ajoute au début de `robots.txt` :
`User-agent: LinkedInBot` puis `Allow: /` (même chose pour `WhatsApp`, `Slackbot`, `Twitterbot`).

## Statistiques de visites (GoatCounter)
Dans `site.js`, remplace `var GC='';` par ton code (ex. `var GC='karim';`). Si tu l'actives, la page Mentions légales le prévoit déjà.
