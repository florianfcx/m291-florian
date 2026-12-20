# Release 1.0.0 – AvironLog

- **Date de préparation :** 20.12.2026
- **Site publié :** https://fcretegny.eleves.mediamatique.ch/RowingHQ/
- **Base du code :** commit `e1a15ec` (branche `correction-exercices`)
- **Statut :** copie prête à publier ; le commit « Release finale » se fait à la dernière séance.

## Contenu de ce dossier

Les fichiers à mettre dans le dossier `RowingHQ/` du serveur, sans changer l'arborescence :

- `index.html`, `style.css`, `design-b.css`, `design-c.css`, `design-d.css`
- `js/` (`theme.js`, `api.js`, `app.js`)
- `data.json` (48 séances fictives)
- `icones/` (8 fichiers SVG)

Ne sont pas inclus : `server.js` et `db.json` (l'hébergement n'a pas Node), le dossier `design/` et les fichiers `.md` du dépôt.

## Ce que fait cette version

- Design par défaut : Lac (C). Les designs A, B et D restent disponibles dans le profil ou avec `?design=a`, `b` ou `d`.
- Sur l'hébergement statique, l'application tourne en mode démo : les données sont dans le navigateur et le mot de passe n'est pas vérifié.
- Accueil : le lien « Voir tous les entraînements » remplace « Afficher plus » (retour du test).
- Texte : 14 px au minimum.

## Limites connues

- La synchronisation Concept2 n'a été testée que contre un faux serveur, et seulement avec `server.js`.
- Les contrastes ont été calculés à la main ; les valeurs WebAIM sont à confirmer dans `design/contrastes.md`.
- Les résultats de `TESTS.md` ont été préremplis par un navigateur automatisé ; ils sont à refaire sur le site publié.
