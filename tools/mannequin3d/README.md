# Mannequin 3D

Génère les images de `img3d/` (femme `f`, homme `m`, départ `a`, arrivée `b`).

1. `npm i three@0.160.0` (hors dépôt) et copier `three.min.js` à côté de `r.html`.
2. `node gen.js` : rend chaque exercice utilisé (Playwright + WebGL logiciel) dans `out/`.
3. `python3 conv.py` : recadre et convertit en WebP 416×312 dans `img3d/`.

`exo-3d.js` choisit l'image selon le choix Femme / Homme (stocké dans `localStorage`, clé `cdz.mannequin`).
Un exercice sans image garde le dessin vectoriel.
