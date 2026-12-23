# AvironLog — notes de version

## Version 1.0.0 — candidate de remise M291

- **Date de préparation :** 23.12.2026
- **Branche de travail :** `ameliorations-m291`
- **Statut :** candidate de remise ; les tests manuels du navigateur restent à effectuer.
- **Site public de référence :** https://fcretegny.eleves.mediamatique.ch/RowingHQ/

Cette note décrit l'état du code et de la documentation sur la branche de travail. Elle ne signifie pas que cette branche a été déployée sur le site public.

## Fonctionnalités présentes

- Consultation des entraînements depuis `data.json`.
- Chargement avec Fetch et gestion des états de chargement, erreur et liste vide.
- Filtres et tris des séances.
- Création, modification et suppression de séances.
- Validation côté client et côté serveur.
- Records personnels et du club.
- Classement et statistiques sur les 30 derniers jours.
- Écran TV avec actualisation périodique.
- Thème clair/sombre et quatre variantes graphiques.
- Import CSV Concept2.
- Synchronisation OAuth2 Concept2 côté serveur, non validée avec le service réel.
- Micro-interactions et règles de réduction des animations.

## Modifications de cette revue

- Correction de la période du classement : elle est maintenant calculée depuis la date actuelle.
- Harmonisation des libellés « 30 derniers jours ».
- Signalement des échecs d'écriture dans le stockage local au lieu de confirmer une sauvegarde non effectuée.
- Augmentation des tailles de texte ciblées à 14 px minimum.
- Agrandissement des cases à cocher d'import à 44 × 44 px.
- Navigation au clavier améliorée dans le groupe Indoor/Sur l'eau.
- Date du formulaire calculée selon la date locale.
- Navigation active harmonisée pour les sous-pages.
- Suppression d'une métadonnée non standard.
- Documentation mise à jour : README, UX, tests, choix du design, user flow, tokens et contrastes.

## Vérifications effectuées et tests rapportés

| Vérification | Résultat |
|---|---|
| Analyse du JSON | 48 entrées analysées |
| Identifiants | 48 identifiants uniques |
| Structure des données | Champs et valeurs attendus présents |
| Calcul du split | Écart maximal observé : 0,1 seconde après arrondi au dixième |
| Syntaxe JavaScript | Les quatre fichiers JS principaux sont syntaxiquement valides selon le parseur V8 |
| Fenêtre de 30 jours | Test isolé réussi : 24.11–23.12.2026 inclus, bornes voisines exclues |
| Validation de date serveur | Test isolé réussi : date valide et année bissextile acceptées ; lendemain et dates impossibles refusés |
| Tailles CSS | Aucune déclaration de taille inférieure à 14 px dans les quatre feuilles inspectées |
| Ratios de contraste | Calculés avec la formule WCAG 2.1 pour les paires principales des quatre designs, en clair et en sombre |
| WebAIM | Non utilisé |
| Tests dans un navigateur | Le développeur confirme avoir testé les fonctionnalités dans Chrome sur ordinateur, téléphone et tablette ; les détails par scénario ne sont pas indépendamment observés dans cette revue |
| Responsive | Testé selon le développeur sur ordinateur, téléphone et tablette ; dimensions exactes non consignées |
| Test clavier / lecteur d'écran | À effectuer manuellement |
| Synchronisation Concept2 réelle | Non vérifiée |

Les vérifications du JSON et les calculs de contraste sont des contrôles statiques. Ils ne prouvent pas que les interactions fonctionnent dans tous les navigateurs.

## Limites connues

1. Le mode démo ne vérifie pas le mot de passe ; les données sont stockées localement.
2. Le serveur rend actuellement les séances publiques pour alimenter l'écran TV. Les noms, parcours et notes peuvent donc être consultés sans connexion. Utiliser uniquement des données fictives tant que la confidentialité n'est pas revue.
3. La synchronisation OAuth2 Concept2 n'a pas été validée avec un compte et des clés réels.
4. Les wireframes de l'ajout et du détail d'une séance sont absents.
5. Les tests fonctionnels et responsive sont déclarés réussis par le développeur et consignés comme tels dans `TESTS.md`. Un test indépendant avec un autre participant et des preuves visuelles restent utiles pour renforcer le dossier M291.
6. La branche de travail n'a pas été déployée sur le site public.

## Conditions avant de déclarer la livraison définitive

- [x] Tests fonctionnels et responsive effectués par le développeur selon sa déclaration ; voir `TESTS.md`.
- [ ] Archiver des captures d'écran sur téléphone, tablette et ordinateur.
- [ ] Faire vérifier le parcours par un participant indépendant.
- [ ] Documenter séparément un contrôle complet au clavier et avec lecteur d'écran.
- [ ] Faire relire le parcours par une personne autre que le développeur.
- [ ] Vérifier la branche finale et décider explicitement de son déploiement.
