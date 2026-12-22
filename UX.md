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
| Accessibilité visuelle | Contraste texte/fond 12,4:1 et bouton 6,4:1 en Lac (calcul selon la formule WCAG, à confirmer dans WebAIM) ; le statut « erreur » est écrit en toutes lettres, pas seulement en rouge | [design/contrastes.md](design/contrastes.md) |

## 4. Ce que le test a changé

- **Ce qu'on a observé :** un participant cherchait un entraînement hors des premiers résultats et a dit : « ça n'a pas de sens de ne pas juste envoyer à la page entraînement » · [design/observation.md](design/observation.md)
- **Ce que j'ai changé :** le bouton « Afficher plus » de l'accueil ouvre maintenant la page Entraînements
- **Commit :** (adresse du commit sur GitHub, à coller après le push)
- **Avant / après :** [design/iteration/avant.png](design/iteration/avant.png) et [design/iteration/apres.png](design/iteration/apres.png)

## 5. Ce qui reste faible

- **Le point le plus faible du site pour la persona :** (un critère de la partie 3, avec la preuve)
- **Ce que je changerais avec une semaine de plus :**
