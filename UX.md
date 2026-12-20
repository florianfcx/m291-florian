# UX

## 1. Pour qui, pour quoi

- **Persona :** Arthur, 15 ans, rameur compétitif : il note ses séances sur papier ou de tête, donc il perd ses chiffres et ne sait plus où il en est. · [design/persona.md](design/persona.md)
- **Tâche principale :** « Noter mon entraînement juste après la séance, depuis mon téléphone. » · [design/user-flow.md](design/user-flow.md)
- **Ce que le site lui apporte :** un formulaire unique et rapide, ses records et le classement du club au même endroit.

## 2. Du brief au site

| Écran du brief | Ce que le site fait | Écart avec le brief ? | Où le voir |
| --- | --- | --- | --- |
| Ajouter une séance | Un seul formulaire (date, durée, distance, cadence, type) ; les champs « sur l'eau » apparaissent seulement en sortie sur l'eau | Non : un seul formulaire, comme dans le brief ; météo, parcours et bateau sont dans le brief et n'apparaissent qu'en « Sur l'eau ». À comparer avec tes wireframes. | Bouton « Nouvel entraînement » sur l'écran Entraînements |
| Liste des entraînements | Cartes triées par date, avec filtre et tri | Non : liste, filtre et tri sont dans le brief. Ajout depuis le test : l'accueil renvoie vers cette page. | Onglet « Entraînements » |
| Écran du club (TV) | Records et dernières séances en grand, mis à jour automatiquement | Non : l'écran TV et son rafraîchissement automatique (`setInterval`) sont dans le brief. | Onglet « Club TV » |

Liens utiles : [design/brief.md](design/brief.md) · [design/maquette-finale.html](design/maquette-finale.html)

## 3. Les cinq critères

Les mesures de taille ont été faites le 19.12.2026 avec un navigateur automatisé (écran de 390 px, design Lac, mode démo). **Refais-les toi-même** (F12 et WebAIM) avant le rendu pour qu'elles soient les tiennes.

| Critère | Ma preuve | Où l'ouvrir |
| --- | --- | --- |
| Lisibilité | Texte courant à 17 px mesuré (taille calculée de `body`, design Lac) ; le texte suit la taille de police du système (`<meta name="text-scale">`) | F12 > Éléments > `body`, taille calculée |
| Navigation | La barre du haut met en couleur la page active (`aria-current="page"`) et reste visible sur toutes les pages ; chaque lien mesure au moins 48 × 48 px, le bouton principal 358 × 56 px (cibles tactiles ≥ 44 px) ; pas de défilement de côté à 390 px | Toutes les pages |
| Retour visuel | Bouton qui s'enfonce, coche verte après l'enregistrement, squelette pendant le chargement, erreurs dans `#erreurs` | Formulaire « Ajouter », liste |
| Cohérence | Un seul style de bouton `.btn`, de titre et de carte sur Entraînements et Records | Deux écrans |
| Accessibilité visuelle | Contraste texte/fond 12,4:1 et bouton 6,4:1 en Lac (calcul selon la formule WCAG, à confirmer dans WebAIM) ; le statut « erreur » est écrit en toutes lettres, pas seulement en rouge | [design/contrastes.md](design/contrastes.md) |

## 4. Ce que le test a changé

- **Ce qu'on a observé :** un participant cherchait un entraînement hors des premiers résultats et a dit : « ça n'a pas de sens de ne pas juste envoyer à la page entraînement » · [design/observation.md](design/observation.md)
- **Ce que j'ai changé :** le bouton « Afficher plus » de l'accueil ouvre maintenant la page Entraînements
- **Commit :** [fdc1f1c](https://github.com/florianfcx/m291-florian/commit/fdc1f1c9d3f80abc1cce3e15a918db8832c78a90)
- **Avant / après :** [design/iteration/avant.png](design/iteration/avant.png) et [design/iteration/apres.png](design/iteration/apres.png)

## 5. Ce qui reste faible

- **Le point le plus faible du site pour la persona :** la lisibilité des petits textes : le plus petit texte mesure 13,6 px, sous le texte courant de 17 px (mesure du 19.12.2026, design Lac). *Brouillon : garde ce point seulement si tu le constates aussi sur ton téléphone, sinon remplace-le par le tien.*
- **Ce que je changerais avec une semaine de plus :** passer les petits textes à 14 px au minimum et remesurer le contraste de chaque paire dans WebAIM. *(brouillon à confirmer)*
