# Contrastes et parcours au clavier

## Méthode

Les ratios ci-dessous ont été recalculés le 23.12.2026 à partir des couleurs hexadécimales définies dans \`style.css\`, \`design-b.css\`, \`design-c.css\` et \`design-d.css\), avec la formule de contraste WCAG 2.1 fondée sur la luminance relative.

**WebAIM n'a pas été utilisé.** Il s'agit de calculs indépendants sur les couleurs CSS, pas de mesures faites avec l'outil WebAIM ni d'un audit complet de toutes les combinaisons visibles.

Seuil WCAG AA pour le texte normal : **4,5:1**. Les ratios indiqués sont arrondis à deux décimales.

## Thèmes clairs

| Design | Texte / fond | Secondaire / fond | Secondaire / carte | Texte bouton / bouton | Accent / fond | Étiquette record |
|---|---:|---:|---:|---:|---:|---:|
| A — Apple | 15,25:1 | 6,03:1 | 6,73:1 | 5,36:1 | 4,81:1 | 6,53:1 |
| B — Compétition | 15,58:1 | 6,63:1 | 7,85:1 | 6,53:1 | 5,51:1 | 7,35:1 |
| C — Lac | 12,36:1 | 5,99:1 | 6,68:1 | 6,41:1 | 5,62:1 | 7,04:1 |
| D — Régate | 13,71:1 | 6,41:1 | 7,26:1 | 6,54:1 | 5,53:1 | 7,76:1 |

## Thèmes sombres

| Design | Texte / fond | Secondaire / fond | Secondaire / carte | Texte bouton / bouton | Accent / fond | Étiquette record |
|---|---:|---:|---:|---:|---:|---:|
| A — Apple | 19,29:1 | 8,18:1 | 6,63:1 | 6,69:1 | 8,00:1 | 9,57:1 |
| B — Compétition | 17,66:1 | 8,19:1 | 7,35:1 | 7,47:1 | 7,52:1 | 8,99:1 |
| C — Lac | 15,68:1 | 8,50:1 | 7,41:1 | 9,13:1 | 9,60:1 | 8,89:1 |
| D — Régate | 15,98:1 | 9,08:1 | 7,96:1 | 8,24:1 | 7,76:1 | 9,74:1 |

## Couleurs du design retenu C — Lac

| Élément | Thème clair | Thème sombre |
|---|---|---|
| Fond | \`#eaf2ee\` | \`#0c1917\` |
| Carte | \`#fbfdfc\` | \`#13262a\` |
| Texte principal | \`#16302b\` | \`#e6f2ee\` |
| Texte secondaire | \`#466059\` | \`#9db8b0\` |
| Accent | \`#0f6b5c\` | \`#5fd0b8\` |
| Texte sur bouton | \`#ffffff\` | \`#04201a\` |

Les paires principales du design C dépassent le seuil de 4,5:1 en clair comme en sombre.

## Lisibilité et cibles

- Les textes secondaires, titres de tuiles et étiquettes de record ciblés dans cette revue ont été relevés à 14 px minimum.
- Les cases à cocher de l'import ont une cible de 44 × 44 px.
- Les boutons et les liens principaux conservent une hauteur minimale de 44 px.
- Les erreurs sont expliquées par du texte ; la couleur n'est pas leur seul indicateur.
- Les nouveaux records sont identifiés par une étiquette textuelle.

## Parcours clavier

Le code contient un lien d'évitement, des indicateurs \`:focus-visible\` et des libellés associés aux champs.

Le groupe Indoor/Sur l'eau prend en charge les flèches, Home et End avec un seul bouton dans l'ordre de tabulation. Les vérifications suivantes doivent encore être réalisées dans un navigateur :

- [ ] Parcourir toutes les pages avec Tab et Maj+Tab.
- [ ] Vérifier que chaque focus est visible.
- [ ] Utiliser les flèches dans le groupe Indoor/Sur l'eau.
- [ ] Soumettre le formulaire avec Entrée.
- [ ] Vérifier que les erreurs reçoivent le focus et permettent d'atteindre les champs.
- [ ] Vérifier la fermeture du dialogue avec Échap.
- [ ] Vérifier les contrastes à l'écran et les états de focus dans les quatre designs.
- [ ] Tester avec un lecteur d'écran.

