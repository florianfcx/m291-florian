# Release : AvironLog v1.0

- **Adresse du site :** https://fcretegny.eleves.mediamatique.ch/RowingHQ/
- **Dépôt :** https://github.com/florianfcx/m291-florian
- **Date :** 2026-12-25

## Contenu
- Site statique (`index.html`, `style.css`, `design-*.css`, `js/`), données dans `data.json` (48 séances fictives) chargées par `fetch` (`js/api.js`).
- Quatre états : chargement, liste, vide, erreur. Filtre et tri sur les entraînements, formulaire validé avec les erreurs dans `#erreurs`.
- Trois micro-interactions (bouton, coche, squelette), coupées par `prefers-reduced-motion`.
- Design par défaut : Lac (C), thème clair ou sombre.

## Limites connues
- Sur l'hébergement statique, le site tourne en mode démo : le mot de passe n'est pas vérifié et les séances ajoutées restent sur l'appareil.
- La synchro Concept2 n'a été testée que contre un faux serveur.
- `TESTS.md` (résultats, test croisé, corrections) reste à compléter.
