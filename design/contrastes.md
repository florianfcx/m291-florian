# Contrastes et parcours au clavier

## Design retenu : Lac (C), thème clair

**Méthode :** valeurs calculées avec la formule WCAG 2 (la même que WebAIM). Seuil : 4,5:1 pour le texte courant, 3:1 pour les contours et éléments d'interface.

**Mesure :** les valeurs de la colonne « Mesuré dans WebAIM » ont été relevées par Florian sur webaim.org (22.12.2026). Elles diffèrent de 0,01 du calcul local à cause de l'arrondi ; les 8 paires dépassent le seuil.

| Paire | Couleurs (texte / fond) | Ratio calculé | Mesuré dans WebAIM | Seuil atteint ? |
| --- | --- | --- | --- | --- |
| Texte sur fond | `#16302b` / `#eaf2ee` | 12,36:1 | 12,35:1 | oui |
| Texte sur carte | `#16302b` / `#fbfdfc` | 13,78:1 | 13,78:1 | oui |
| Texte secondaire sur carte | `#466059` / `#fbfdfc` | 6,68:1 | 6,67:1 | oui |
| Texte secondaire sur fond | `#466059` / `#eaf2ee` | 5,99:1 | 5,98:1 | oui |
| Texte sur carte secondaire | `#16302b` / `#e3eee9` | 11,85:1 | 11,84:1 | oui |
| Bouton principal | `#ffffff` / `#0f6b5c` | 6,41:1 | 6,4:1 | oui |
| Bouton secondaire (lien « Voir tous ») | `#0f6b5c` / `#e3eee9` | 5,39:1 | 5,39:1 | oui |
| Accent sur fond | `#0f6b5c` / `#eaf2ee` | 5,62:1 | 5,62:1 | oui |

## Information jamais donnée par la couleur seule

- Les erreurs du formulaire sont écrites en toutes lettres dans `#erreurs` (« Indique une durée valide... »), avec un lien vers le champ.
- Le statut d'une séance (« Enregistrée ») est un texte et une coche, pas seulement une couleur.

## Parcours au clavier (à faire sur le site, en Lac)

- [ ] Tab traverse la barre du haut puis le contenu, dans l'ordre de lecture
- [ ] Le focus est visible sur chaque bouton et chaque lien
- [ ] Le formulaire « Nouvel entraînement » s'envoie avec Entrée, les erreurs reçoivent le focus
- [ ] Échap ferme ce qui doit se fermer, sans piéger le clavier
