# Mes étiquettes : AvironLog

Projet : AvironLog (journal d'entraînement d'un club d'aviron). `data.json` contient 48 séances, toutes avec les mêmes étiquettes (vérifié par script).

| Étiquette | Écran du brief qui l'affiche | Sert à (afficher, filtrer, trier) | Sorte de valeur | Unique ? | Exemple |
| --- | --- | --- | --- | --- | --- |
| `id` | aucun | distinguer les fiches | nombre | oui | 1 |
| `membre` | Liste, Détail, Classement | afficher, filtrer | texte | non | "Arthur Metzner" |
| `niveau` | Profil, Classement | afficher, filtrer | texte (débutant, intermédiaire, avancé) | non | "Intermédiaire" |
| `categorie` | Liste, Écran du club | filtrer | texte (indoor, outdoor) | non | "outdoor" |
| `type` | Liste, Détail | afficher, filtrer | texte | non | "Intervalles" |
| `date` | Liste, Détail | afficher, trier | texte (AAAA-MM-JJ, triable) | non | "2026-10-28" |
| `dureeSec` | Liste, Détail | afficher | nombre (secondes) | non | 1604 |
| `distanceM` | Liste, Détail, Records | afficher, trier | nombre (mètres) | non | 6000 |
| `cadence` | Détail | afficher | nombre (coups/min) | non | 27 |
| `splitSec` | Détail, Records | afficher, trier | nombre (secondes aux 500 m) | non | 133.7 |
| `meteo` | Détail | afficher | texte | non | "Vent faible" |
| `parcours` | Détail | afficher | texte | non | "Lac de Joux : Le Pont – L'Abbaye" |
| `bateau` | Détail | afficher | texte | non | "Skiff" |
| `notes` | Détail | afficher | texte | non | "Beau lever de soleil." |
