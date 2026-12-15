# Choix argumenté : 3 directions, je retiens le Lac

Les trois maquettes sont des pages réelles du site (captures dans [maquettes/](maquettes/)) :

| Levier | Sobre (A · Apple) | Chaleureuse (C · Lac) | Audacieuse (D · Régate) |
| --- | --- | --- | --- |
| Couleurs | bleu `#0a66d9` sur gris clair | vert d'eau `#0f6b5c` sur fond `#eaf2ee` | orange brique `#a83700` sur vert pâle |
| Police | sans-serif du système | serif pour les titres, sans-serif pour le texte | sans-serif gras en capitales |
| Forme | coins arrondis 22 px | coins arrondis 30 px | coins carrés, angles coupés |
| Espace | aéré | aéré, lignes plus hautes | dense, lignes en forme de couloirs |

## Mon choix : le Lac (C)

Arthur est compétitif, mais il veut une chose simple : noter une séance vite, juste après l'entraînement, et voir ses records sans se comparer en détail aux autres. Le Lac répond à ça :

- **Il a du caractère sans surcharger.** Les titres en serif et le vert d'eau donnent une identité propre au club, sans effet qui détourne de la tâche.
- **Il est calme.** Pas d'alerte rouge ni d'effet qui presse : après une séance difficile, l'écran reste apaisant.
- **Il devrait rester lisible sur l'écran du club.** Les grands chiffres en serif sont à vérifier sur la vue TV (à faire avant le rendu).
- **Il est personnel sans être bavard.** Il a une identité (couleur d'eau, titres serif) mais garde chaque écran simple.

Le design D (Régate) est plus spectaculaire et motive la compétition, mais il est plus dense sur un petit écran, et il surcharge la tâche principale. Le design A est sûr, mais il ressemble à beaucoup d'autres applications.

## Fiches critiques

### A · Sobre
- **Preuve :** contraste texte 15,3:1, bouton 5,4:1 (calculs, voir `contrastes.md`).
- **Fort :** lisible, rassurant, très simple à prendre en main.
- **Faible :** peu d'identité ; il ressemble à beaucoup d'applications et n'a pas de lien avec l'aviron.

### C · Lac (retenu)
- **Preuve :** contraste texte 12,4:1, bouton 6,4:1 (calculs, voir `contrastes.md`).
- **Fort :** caractère sobre et personnel, calme, lisible sur téléphone comme sur l'écran du club.
- **Faible :** moins de sensation de compétition. Réponse : le classement et les records restent visibles sur l'accueil, avec la couleur d'accent sur les nouveaux records.

### D · Régate
- **Preuve :** contraste texte 13,7:1, bouton 6,5:1.
- **Fort :** le classement se lit comme une course, très motivant pour un compétiteur.
- **Faible :** plus dense et plus bruyant sur un téléphone ; le titre des pages doit être réduit pour tenir à 390 px.

## Ce que le test a changé

Le test (voir `observation.md`) m'a fait changer le bouton « Afficher plus » de l'accueil, qui ouvre maintenant la page Entraînements. Ce changement est dans `design/iteration/`.
