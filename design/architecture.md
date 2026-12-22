# Fiche d'architecture

*Version tapée pour t'aider à recopier ta fiche à la main. Relis chaque ligne : tu dois pouvoir l'expliquer sans ce texte.*

## 1. Le trajet des données

```
data.json  →  fetch (js/api.js)  →  js/app.js  →  écran
```

1. **`data.json`** : 48 séances fictives (membre, date, catégorie, distance, durée, cadence).
2. **`js/api.js`** : `fetch("data.json")` lit le fichier. Sur ton hébergement il n'y a pas de serveur, donc l'application passe en **mode démo** : les comptes et les séances que tu ajoutes sont gardés dans le navigateur (`localStorage`), jamais envoyés.
3. **`js/app.js`** : calcule ce qu'on voit (classement, records, allure /500 m), filtre et trie la liste, puis construit les écrans (`vueAccueil`, `vueEntrainements`, `vueRecords`, `vueProfil`, `vueTv`).
4. **L'écran** : le résultat s'affiche. Les 4 états sont : chargement (squelettes), liste, vide (« Aucune séance… »), erreur (« Impossible de charger les séances »).

## 2. Les fichiers

| Fichier | Rôle |
| --- | --- |
| `index.html` | Page unique, barre de navigation, icônes (sprite SVG) |
| `style.css` + `design-b/c/d.css` | Styles de base, puis un fichier par design (Lac = C par défaut) |
| `js/theme.js` | Choisit thème clair/sombre et design avant l'affichage |
| `js/api.js` | Accès aux données (fetch, mode démo) |
| `js/app.js` | Écrans, formulaire, validation, erreurs |

## 3. Trois micro-interactions

*(les 3 lignes du README)*

- **Bouton qui s'enfonce** au clic (réduction de 4 %). Il dit : « Ton clic est bien pris en compte. »
- **Coche verte qui se dessine** après l'enregistrement d'une séance. Il dit : « Ta séance est enregistrée. »
- **Squelettes qui brillent, puis fondu** pendant le chargement de la liste. Il dit : « Je charge tes séances, ça arrive. »

**Si on me demande pourquoi `prefers-reduced-motion` existe** *(brouillon, à dire avec tes mots)* : certaines personnes ont des malaises avec les animations, alors elles activent « réduire les animations » dans leur système ; mon CSS (`style.css`, bloc `@media (prefers-reduced-motion: reduce)`) coupe alors les mouvements et l'information reste la même.
