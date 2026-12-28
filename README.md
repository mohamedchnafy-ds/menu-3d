# O’Braiise, menu 3D

Menu de restaurant à ouvrir sur téléphone : on touche un plat, on le fait tourner en 3D, puis « Voir sur la table » le pose devant soi avec la caméra.

- `carte.js` : noms, prix, descriptions, allergènes et couleurs des plats.
- `plats/` : pour chaque plat, l'image (`.webp`), la 3D affichée à l'écran (`.json` et `-0.webp`…), le modèle iPhone (`.usdz`) et le modèle Android (`.glb`).
- `app.js` : le menu et l'ouverture de la caméra. `studio.js` : l'affichage 3D (three.js, dans `vendor/`).

Aucune étape de compilation : les fichiers sont servis tels quels par GitHub Pages.

Après chaque modification, changer le numéro `?v=` dans `index.html` et `app.js` : sinon les téléphones peuvent garder l’ancienne version une dizaine de minutes.
