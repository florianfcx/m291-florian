# UX

## 1. Pour qui, pour quoi

- **Persona :** Arthur, 15 ans, rameur compétitif : il note ses séances sur papier ou de tête, donc il perd ses chiffres et ne sait plus où il en est. · [design/persona.md](design/persona.md)
- **Tâche principale :** « Noter mon entraînement juste après la séance, depuis mon téléphone. » · [design/user-flow.md](design/user-flow.md)
- **Ce que le site lui apporte :** un formulaire unique et rapide, ses records et le classement du club au même endroit.

## 2. Du brief au site

| Écran du brief | Ce que le site fait | Écart avec le brief ? | Où le voir |
| --- | --- | --- | --- |
| Ajouter une séance | Un seul formulaire (date, durée, distance, cadence, type) ; les champs « sur l'eau » apparaissent seulement en sortie sur l'eau | (à compléter après relecture de design/brief.md) | Bouton « Nouvel entraînement » sur l'écran Entraînements |
| Liste des entraînements | Cartes triées par date, avec filtre et tri | (à compléter) | Onglet « Entraînements » |
| Écran du club (TV) | Records et dernières séances en grand, mis à jour automatiquement | (à compléter) | Onglet « Club TV » |

Liens utiles : [design/brief.md](design/brief.md) · [design/maquette-finale.html](design/maquette-finale.html)

## 3. Les cinq critères

Les chiffres ci-dessous sont à **remesurer par toi** (outils de développement et WebAIM) avant le rendu.

| Critère | Ma preuve | Où l'ouvrir |
| --- | --- | --- |
| Lisibilité | Texte courant à 16 px (1 rem) ; le texte suit la taille de police du système (`<meta name="text-scale">`) | F12 > Éléments > `body`, taille calculée |
| Navigation | La barre du haut met en couleur la page active (`aria-current="page"`) ; la barre reste visible sur toutes les pages pour revenir en arrière | Toutes les pages |
| Retour visuel | Bouton qui s'enfonce, coche verte après l'enregistrement, squelette pendant le chargement, erreurs dans `#erreurs` | Formulaire « Ajouter », liste |
| Cohérence | Un seul style de bouton `.btn`, de titre et de carte sur Entraînements et Records | Deux écrans |
| Accessibilité visuelle | Contraste texte/fond au moins 12:1 et bouton 6,5:1 pour le design par défaut (calcul maison, à confirmer dans WebAIM) ; le statut « erreur » est écrit en toutes lettres, pas seulement en rouge | [design/contrastes.md](design/contrastes.md) |

## 4. Ce que le test a changé

- **Ce qu'on a observé :** (un fait vu pendant un test, pas un avis) · [design/observation.md](design/observation.md) ou `TESTS.md`, partie 2
- **Ce que j'ai changé :** (un seul changement, tiré de cette observation)
- **Commit :** (adresse du commit sur GitHub)
- **Avant / après :** (captures dans `design/iteration/` ou description)

## 5. Ce qui reste faible

- **Le point le plus faible du site pour la persona :** (un critère de la partie 3, avec la preuve)
- **Ce que je changerais avec une semaine de plus :**
