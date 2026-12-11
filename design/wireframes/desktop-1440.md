# Wireframe desktop 1440 px (S06-AV1)

Zone de contenu maximale : **1200 px** centrée (`margin-inline: auto`), grille à **12 colonnes**, gouttière 24 px.

```
┌──────────────────────────────────────────────────────────────┐ 1440 px
│  [logo AvironLog]   Accueil  Séances  Records  Profil   [☾]  │ en-tête, navigation horizontale
├──────────────────────────────────────────────────────────────┤
│        ┌───────────┬──────────────────────────────────┐      │
│        │ FILTRES   │  CARTES DE SÉANCES               │      │
│        │ 3 col.    │  9 colonnes, grille 3 × n        │      │
│        │ (fixe)    │  ┌────┐ ┌────┐ ┌────┐            │      │
│        │ Type      │  │ ▒▒ │ │ ▒▒ │ │ ▒▒ │            │      │
│        │ Niveau    │  └────┘ └────┘ └────┘            │      │
│        │ Période   │  ┌────┐ ┌────┐ ┌────┐            │      │
│        │           │  └────┘ └────┘ └────┘            │      │
│        └───────────┴──────────────────────────────────┘      │
└──────────────────────────────────────────────────────────────┘
```

- **En-tête :** logo à gauche, navigation horizontale développée (4 entrées), bascule de thème à droite.
- **Colonne gauche (3 colonnes) :** filtres, collée en haut (`position: sticky`).
- **Zone droite (9 colonnes) :** cartes en 3 colonnes.
