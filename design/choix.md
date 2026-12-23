# Choix argumenté : trois directions initiales, je retiens le Lac

Les trois maquettes initiales sont des pages réelles du site (captures dans [maquettes/](maquettes/)) :

| Levier | Sobre (A · Apple) | Chaleureuse (C · Lac) | Audacieuse (D · Régate) |
|---|---|---|---|
| Couleurs | Bleu sur gris clair | Vert d'eau sur fond vert pâle | Orange brique sur vert pâle |
| Police | Sans-serif système | Serif pour les titres, sans-serif pour le texte | Sans-serif grasse en capitales |
| Forme | Coins arrondis | Coins généreux | Angles coupés |
| Espace | Aéré | Aéré, lignes plus hautes | Plus dense, lignes en forme de couloirs |

## Mon choix : le Lac (C)

Arthur veut noter une séance rapidement et consulter ses records sans que l'interface détourne son attention. Le Lac répond à cette tâche :

- **Identité visuelle :** le vert d'eau et les titres serif donnent une identité liée au calme du lac.
- **Lisibilité :** les contrastes calculés dépassent 4,5:1 pour les paires principales en clair et en sombre.
- **Simplicité :** les cartes et les espaces généreux gardent la tâche principale visible.
- **Compétition sans surcharge :** les records et le classement restent accessibles sans transformer chaque écran en tableau de course.

## Statut du design dans le code

Le design C est le design par défaut défini dans \`js/theme.js\`. Il reste possible de choisir A, B ou D depuis le profil ou avec \`?design=a|b|c|d\`. Une préférence déjà enregistrée peut remplacer le défaut.

Les maquettes de départ comparent A, C et D. **B — Compétition** est une quatrième variante ajoutée dans le code, mais elle ne possède pas de maquette PNG dans le dossier \`design/maquettes/\`. Elle n'a donc pas participé à la comparaison initiale.

## Fiches critiques

### A — Apple
- **Fort :** lisible, rassurant, simple.
- **Faible :** identité visuelle moins liée à l'aviron.

### C — Lac (retenu)
- **Fort :** caractère calme, titres serif, espaces généreux.
- **Faible :** moins spectaculaire qu'un classement en course.
- **Réponse :** le classement et les records restent visibles sur l'accueil.

### D — Régate
- **Fort :** le classement se lit comme une course, ce qui donne une identité forte à l'aviron.
- **Faible :** plus dense et plus démonstratif sur téléphone.
- **Statut :** variante facultative, pas le design par défaut.

### B — Compétition (variante supplémentaire)
- **Fort :** chiffres monospace et présentation orientée résultats.
- **Limite documentaire :** pas de maquette initiale ni de fiche critique visuelle dédiée.

## Ce que le test utilisateur a changé

Le test décrit dans [observation.md](observation.md) a conduit à remplacer l'ancien bouton « Afficher plus » de l'accueil par « Voir tous les entraînements », qui ouvre directement la liste complète. La date et le commit de cette observation restent à compléter dans la fiche de test.
