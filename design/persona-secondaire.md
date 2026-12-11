# Persona secondaire antagoniste : Jean-Luc (S05-AV2)

Personnage fictif, pour contrebalancer Arthur (15 ans, très connecté).

## Fiche d'identité
- **Jean-Luc, 64 ans**, retraité, entraîneur bénévole du club d'aviron.
- **Matériel :** téléphone de 5 ans, écran fissuré, taille de texte système agrandie.
- **Contraintes :** presbytie, mains un peu tremblantes, peu d'habitude des applications ; lit l'app debout au bord du lac, en plein soleil.
- **Objectif :** consulter les séances de ses jeunes rameurs et valider qu'elles sont bien saisies.

## 4 zones de conflit avec Arthur
| # | Arthur (persona principal) | Jean-Luc | Conflit |
|---|---|---|---|
| 1 | Interface dense, nombreuses stats à la fois | A besoin de peu d'informations, en gros caractères | Densité contre lisibilité |
| 2 | Icônes seules, gestes rapides | Ne comprend pas une icône sans mot ; manque les petites cibles | Icône seule contre libellé |
| 3 | Mode sombre, faible luminosité | Plein soleil : le texte gris clair disparaît | Esthétique contre contraste |
| 4 | Animations, transitions | Les mouvements le désorientent | Mouvement contre calme |

## Solution d'arbitrage unifiée
- Taille de texte relative (`rem`) et prise en compte de la taille de texte du système.
- Chaque icône accompagnée d'un mot ; cibles tactiles de 44 × 44 px ou plus.
- Contraste ≥ 4,5:1 en thème clair comme sombre, thème choisi par la personne.
- Mouvements courts et coupés avec `prefers-reduced-motion`.
- Les statistiques détaillées sont dans la fiche d'une séance, la liste ne montre que l'essentiel.
La même application sert les deux : la version « calme et lisible » est la base, la richesse d'Arthur vient en couche supplémentaire.
