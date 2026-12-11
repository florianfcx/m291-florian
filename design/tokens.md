# Design tokens : documentation (S04-AV1)

`design/tokens.css` fixe deux échelles.

- **Espacement** : `--space-1` = 8 px, puis +8 px à chaque cran (16, 24, 32, 40, 48). Pas de valeur « libre » comme 13 px, 17 px ou 22 px.
- **Typographie** : 12, 14, 16, 20, 24 et 32 px, écrits en `rem` pour suivre la taille de texte choisie par la personne.

## Trois règles d'usage

1. **Padding (marge interne)** : toujours un token. Une carte ou un bouton utilise `--space-2` (16 px) ou `--space-3` (24 px) ; jamais une valeur en pixels écrite à la main.
2. **Margin (marge externe)** : l'espace entre deux blocs est plus grand que l'espace à l'intérieur d'un bloc (proximité visuelle). Si le padding vaut `--space-2`, la marge vaut au moins `--space-3`.
3. **Un seul pas par relation** : éléments liés (label + champ) = `--space-1` ; éléments d'un même groupe = `--space-2` ; sections différentes = `--space-4` ou plus.
