# UX

## 1. Pour qui, pour quoi

- **Persona :** Arthur, 15 ans, rameur compétitif : il note ses séances sur papier ou de tête, donc il perd ses chiffres et ne sait plus où il en est. · [design/persona.md](design/persona.md)
- **Tâche principale :** « Noter mon entraînement juste après la séance, depuis mon téléphone. » · [design/user-flow.md](design/user-flow.md)
- **Ce que le site lui apporte :** un formulaire unique et rapide, ses records et le classement du club au même endroit.

## 2. Du brief au site

| Écran du brief | Ce que le site fait | Écart avec le brief ? | Où le voir |
| --- | --- | --- | --- |
| Ajouter une séance | Aucun écart : un seul formulaire, comme dans le brief || Un seul formulaire (date, durée, distance, cadence, type) ; les champs « sur l'eau » apparaissent seulement en sortie sur l'eau | (à compléter après relecture de design/brief.md) | Bouton « Nouvel entraînement » sur l'écran Entraînements |
| Liste des entraînements | Cartes triées par date, avec filtre et tri | (à compléter) | Onglet « Entraînements » |
| Écran du club (TV) | Records et dernières séances en grand, mis à jour automatiquement | (à compléter) | Onglet « Club TV » |

Liens utiles : [design/brief.md](design/brief.md) · [design/maquettes/chaleureuse-lac.png](design/maquettes/chaleureuse-lac.png)

## 3. Les cinq critères

Les contrastes ont été mesurés dans WebAIM (voir `design/contrastes.md`).

| Critère | Ma preuve | Où l'ouvrir |
| --- | --- | --- |
| Lisibilité | Texte courant à 17 px (1,0625 rem), aucun texte sous 14 px (0,875 rem minimum) ; les tailles sont en rem, donc elles suivent le réglage de taille de police du navigateur | F12 > Éléments > `body`, taille calculée |
| Navigation | La barre du haut met en couleur la page active (`aria-current="page"`) ; la barre reste visible sur toutes les pages pour revenir en arrière | Toutes les pages |
| Retour visuel | Bouton qui s'enfonce, coche verte après l'enregistrement, squelette pendant le chargement, erreurs dans `#erreurs` | Formulaire « Ajouter », liste |
| Cohérence | Un seul style de bouton `.btn`, de titre et de carte sur Entraînements et Records | Deux écrans |
| Accessibilité visuelle | Contraste texte/fond 12,35:1 et bouton 6,4:1 en Lac (mesuré dans WebAIM) ; le statut « erreur » est écrit en toutes lettres, pas seulement en rouge | [design/contrastes.md](design/contrastes.md) |

## 4. Ce que le test a changé

- **Ce qu'on a observé :** un participant cherchait un entraînement hors des premiers résultats et a dit : « ça n'a pas de sens de ne pas juste envoyer à la page entraînement » · [design/observation.md](design/observation.md)
- **Ce que j'ai changé :** le bouton « Afficher plus » de l'accueil ouvre maintenant la page Entraînements
- **Commit :** [fdc1f1c](https://github.com/florianfcx/m291-florian/commit/fdc1f1c)
- **Avant / après :** [design/iteration/avant.png](design/iteration/avant.png) et [design/iteration/apres.png](design/iteration/apres.png)

## 5. Ce qui reste faible

- **Le point le plus faible du site pour la persona :** (un critère de la partie 3, avec la preuve)
- **Ce que je changerais avec une semaine de plus :**
