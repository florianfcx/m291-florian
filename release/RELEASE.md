# Release 1.0.0 – AvironLog

- **Date :** 23.12.2026
- **Site publié :** https://fcretegny.eleves.mediamatique.ch/RowingHQ/
- **Statut :** version finale rendue.

## Contenu de ce dossier

Les fichiers publiés dans le dossier `RowingHQ/` du serveur, avec la même arborescence :

- `index.html`, `style.css`, `design-b.css`, `design-c.css`, `design-d.css`
- `js/` (`theme.js`, `api.js`, `app.js`)
- `data.json` (48 séances fictives, 13 membres fictifs)
- `icones/` (8 fichiers SVG)

Ne sont pas inclus : `server.js` et `db.json` (l'hébergement n'a pas Node), le dossier `design/` et les fichiers `.md` du dépôt.

## Ce que fait cette version

- Design par défaut : Lac (C). Les designs A, B et D restent disponibles dans le profil ou avec `?design=a`, `b` ou `d`.
- Écrans : connexion, accueil (classement, régate, nouveaux records, entraînements récents), entraînements (filtre, tri), records, profil, formulaire d'ajout et de modification, écran du club (TV, rafraîchi seul).
- Le formulaire valide les champs et affiche les erreurs dans `#erreurs`. Les 4 états (chargement, liste, vide, erreur) sont gérés.
- Sur l'hébergement statique, l'application tourne en mode démo : les données ajoutées restent dans le navigateur et le mot de passe n'est pas vérifié.
- Texte de 14 px au minimum, contrastes mesurés dans WebAIM (8 paires, voir `design/contrastes.md`), parcours au clavier testé.
- Micro-interactions coupées avec `prefers-reduced-motion`.

## Changements depuis le test utilisateur

- Accueil : le lien « Voir tous les entraînements » remplace « Afficher plus ».
- Les plus petits textes passent de 13,6 px à 14 px.

## Limites connues

- La synchronisation Concept2 n'a été testée que contre un faux serveur, avec `server.js` ; elle n'est pas disponible sur l'hébergement statique.
- Un seul test avec une personne extérieure a été fait.
