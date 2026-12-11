# Design Roast : grille d'audit des 4 captures (e2-1)

Barème : 1 = cassé · 3 = moyen · 5 = ça va. Ratios de contraste calculés avec la formule WCAG (seuil AA : 4,5:1 pour le texte courant).

| Capture | Lisibilité | Navigation | Feedback | Cohérence | Accessibilité |
|---|---|---|---|---|---|
| 01 Mur de texte | 1 | 2 | 1 | 2 | 1 |
| 02 Labyrinthe | 3 | 1 | 1 | 2 | 2 |
| 03 Silence | 3 | 3 | 1 | 3 | 1 |
| 04 Carnaval | 1 | 2 | 1 | 1 | 1 |

## 01 — Mur de texte (NewsNow)

- **Lisibilité (1)** : `h1`, `h2`, `h3`, `p` et `a` sont tous en `font-size: 11px`, `font-weight: normal`, `display: inline`. Aucune hiérarchie : le titre ne se distingue pas du texte. *Recommandation :* `h1` à 32 px, `h2` à 24 px, corps à 16 px, `line-height: 1.5`, titres en `display: block`.
- **Navigation (2)** : 8 liens collés sans repérage de la page active. *Recommandation :* limiter à 5 entrées, ajouter `aria-current="page"` et un soulignement sur l'entrée active.
- **Feedback (1)** : aucun style `:hover` ni `:focus-visible`. *Recommandation :* contour de focus de 2 px, contraste ≥ 3:1.
- **Cohérence (2)** : une seule taille pour tout, donc aucune règle visuelle. *Recommandation :* échelle 16 / 20 / 24 / 32 px.
- **Accessibilité (1)** : `#888` sur blanc = 3,54:1, sous 4,5:1. *Recommandation :* `#555` (7,46:1).

## 02 — Labyrinthe (Portail)

- **Lisibilité (3)** : texte en Arial 13 px, correct mais petit pour une consigne essentielle. *Recommandation :* 16 px.
- **Navigation (1)** : la consigne demande de passer par « Menu > Espace > Plus > Options > Avancé > Liste », soit 5 niveaux, et le bouton principal n'est pas désigné. *Recommandation :* un bouton principal visible, au plus 2 clics.
- **Feedback (1)** : liens sans état au survol ni focus. *Recommandation :* `:hover` et `:focus-visible` marqués.
- **Cohérence (2)** : « Aide? » est positionné en `position:absolute; left:70%` alors que le contenu part à `margin-left:40%` : trois alignements différents. *Recommandation :* une seule colonne à marge gauche 16 px.
- **Accessibilité (2)** : liens « menu · espace · plus » vagues, pas de `main` ni `nav`. *Recommandation :* libellés explicites et `<nav aria-label="Principal">`.

## 03 — Silence (Créer un compte)

- **Lisibilité (3)** : `<input>` sans `<label>` (texte juste à côté, non lié) ; mention légale en `#ccc` 11 px (1,61:1). *Recommandation :* `<label for>` et `#555` à 14 px.
- **Navigation (3)** : une seule page, simple.
- **Feedback (1)** : le gestionnaire de clic est vide (`/* rien. volontaire. */`) : aucun message après « ok ». *Recommandation :* afficher « Compte créé » ou une erreur dans une zone `aria-live`.
- **Cohérence (3)** : champs sans type `email`, bouton sans libellé d'action. *Recommandation :* `type="email"` et bouton « Créer mon compte ».
- **Accessibilité (1)** : bouton `#ddd` sur `#ddd` = 1:1 (texte invisible). *Recommandation :* fond `#0f172a`, texte `#fff` (17,85:1), taille ≥ 44 × 44 px.

## 04 — Carnaval (SHOP!!!)

- **Lisibilité (1)** : texte vert `#0f0` sur fond jaune `#ff0` = 1,28:1 ; quatre polices (Comic Sans, Impact, Georgia, Courier) ; liens et bouton à 11 px. *Recommandation :* une seule famille, fond blanc, texte `#0f172a`.
- **Navigation (2)** : « CLICK », « BUY », « info » : libellés peu parlants. *Recommandation :* verbes précis (« Voir l'article », « Ajouter au panier »).
- **Feedback (1)** : aucun état au survol ni au focus. *Recommandation :* halo de 4 px au survol et contour de focus de 2 px.
- **Cohérence (1)** : quatre polices et cinq couleurs sans rôle. *Recommandation :* 1 couleur d'accent, 2 niveaux de gris.
- **Accessibilité (1)** : promo en rouge et normal en vert, « rien d'autre ne le dit » : invisible en daltonisme rouge-vert (critère WCAG 1.4.1). *Recommandation :* ajouter le texte « Promo » ou une étiquette, en plus de la couleur.

## La pire pour la présentation

**Capture n° 03** : le bouton `#ddd` sur `#ddd` (1:1) est invisible et son clic ne fait rien : une personne ne saurait jamais si son compte est créé. Le défaut tient à deux chiffres vérifiables, contraste 1:1 et gestionnaire de clic vide.
