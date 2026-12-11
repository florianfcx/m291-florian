# États et transitions : 4 micro-interactions (S06-AV2)

| # | Élément | État par défaut | État actif | Durée |
|---|---|---|---|---|
| 1 | Carte de séance | fond blanc, ombre légère | `:hover` : ombre plus marquée, aucun déplacement | 200 ms |
| 2 | Contour de focus clavier | aucun contour | `:focus-visible` : contour de 2 px, contraste ≥ 3:1 avec le fond | immédiat |
| 3 | Détail de séance (modale) | fermée | s'ouvre en superposition (overlay sombre à 50 %), focus sur le bouton « Fermer », Échap ferme | 200 ms (fondu) |
| 4 | Bouton principal | couleur d'accent | `:hover` : halo de 4 px ; `:active` : légère réduction | 200 ms |

Schéma de la modale :

```
┌────────────── overlay 50 % ──────────────┐
│     ┌──────────────────────────┐         │
│     │ Détail de la séance  [×] │         │
│     │ distance · durée · notes │         │
│     └──────────────────────────┘         │
└──────────────────────────────────────────┘
```

Avec `prefers-reduced-motion: reduce`, les durées passent à 0 : les états changent sans transition.
