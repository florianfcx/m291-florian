# Plan de tests — AvironLog

## 1. Résultats de vérifications statiques déjà effectuées

Ces contrôles portent sur les fichiers du dépôt. Ils ne remplacent pas les tests dans un navigateur.

| Contrôle | Méthode | Résultat obtenu | Statut |
|---|---|---|---|
| Structure de `data.json` | Analyse JSON et vérification des champs | 48 entrées, structure cohérente | Réussi |
| Identifiants | Vérification des doublons | 48 identifiants uniques | Réussi |
| Catégories et types | Comparaison avec les valeurs utilisées par l'application | Indoor/outdoor et quatre types reconnus | Réussi |
| Calcul du split | Recalcul de `dureeSec / distanceM × 500` | Écart maximal observé : 0,1 seconde après arrondi au dixième | Réussi |
| Syntaxe JavaScript | Compilation syntaxique V8 de `js/app.js`, `js/api.js`, `js/theme.js` et `server.js` | Les quatre fichiers sont syntaxiquement valides | Réussi |
| Fenêtre de 30 jours | Test isolé avec date de référence 23.12.2026 | Inclut le 24.11 et le 23.12 ; exclut le 23.11 et le 24.12 | Réussi |
| Validation des dates serveur | Test isolé de la logique de validation | Accepte le 23.12.2026 et le 29.02.2024 ; refuse le lendemain et les dates calendaires impossibles | Réussi |
| Tailles CSS | Scan des déclarations `font-size` dans les quatre feuilles de style | Aucune taille déclarée sous 14 px | Réussi pour les feuilles inspectées |
| Contrastes | Calcul de la luminance relative selon WCAG 2.1 à partir des couleurs CSS | Les paires principales documentées dépassent 4,5:1 | Réussi pour les paires calculées |
| WebAIM | Aucun test WebAIM effectué | Non utilisé | Non effectué |

## 2. Scénarios à exécuter dans un navigateur

Pour chaque scénario, remplir « Résultat obtenu », « Date » et « Statut » après l'avoir réellement exécuté. Ne pas recopier le résultat attendu comme résultat obtenu.

| N° | Scénario et étapes | Résultat attendu | Résultat obtenu | Statut |
|---|---|---|---|---|
| 1 | Ouvrir le site en mode démo | Les données se chargent et les séances apparaissent | À compléter | À effectuer |
| 2 | Rendre temporairement `data.json` indisponible | Un état d'erreur et un bouton « Réessayer » apparaissent | À compléter | À effectuer |
| 3 | Ouvrir un compte sans séance personnelle | Un état vide et le bouton de création apparaissent | À compléter | À effectuer |
| 4 | Filtrer par Indoor puis par un type sans résultat | La liste est filtrée ; un message apparaît si aucun résultat ne correspond | À compléter | À effectuer |
| 5 | Trier par distance, durée et allure | L'ordre des séances correspond au tri choisi | À compléter | À effectuer |
| 6 | Enregistrer une séance valide | La confirmation apparaît et la séance est visible dans le carnet | À compléter | À effectuer |
| 7 | Envoyer le formulaire vide | Les erreurs apparaissent dans `#erreurs`, sans fenêtre `alert` | À compléter | À effectuer |
| 8 | Entrer 99 m puis 100 m | 99 m est refusé ; 100 m est accepté si les autres champs sont valides | À compléter | À effectuer |
| 9 | Entrer 60 000 m puis 60 001 m | 60 000 m est accepté ; 60 001 m est refusé | À compléter | À effectuer |
| 10 | Entrer une cadence de 9, 10, 60 puis 61 | 10 et 60 sont acceptés ; 9 et 61 sont refusés | À compléter | À effectuer |
| 11 | Entrer une durée de 10 h puis 10 h 1 s | 10 h est accepté ; 10 h 1 s est refusé | À compléter | À effectuer |
| 12 | Choisir une date future | Le formulaire refuse la date | À compléter | À effectuer |
| 13 | Provoquer une erreur puis corriger le formulaire | Les champs restent remplis et les erreurs disparaissent après correction | À compléter | À effectuer |
| 14 | Changer le thème Auto, Clair et Sombre | Les couleurs et les contrôles restent lisibles | À compléter | À effectuer |
| 15 | Choisir C puis D | Chaque design s'applique et la navigation reste utilisable | À compléter | À effectuer |
| 16 | Parcourir le site avec Tab, Entrée, Espace et les flèches | Tous les contrôles sont atteignables ; le groupe Indoor/Sur l'eau réagit aux flèches | À compléter | À effectuer |
| 17 | Activer `prefers-reduced-motion: reduce` | Les animations et transitions non essentielles sont supprimées ou réduites | À compléter | À effectuer |
| 18 | Afficher les pages principales à 390 px | Aucun défilement horizontal ; contenu et commandes restent lisibles | À compléter | À effectuer |
| 19 | Importer un CSV valide puis un CSV contenant des doublons | Aperçu correct ; doublons signalés et non réimportés | À compléter | À effectuer |
| 20 | Afficher Club TV pendant plus de 30 secondes | Les données sont actualisées périodiquement | À compléter | À effectuer |
| 21 | Tester la synchronisation Concept2 avec un compte de test autorisé | Connexion, récupération et détection des doublons fonctionnent | À compléter | Non vérifié |
| 22 | Appuyer sur un bouton principal | Le bouton donne un retour visuel pressé, sans bloquer l'action | À compléter | À effectuer |
| 23 | Ralentir le réseau puis charger la page | Les squelettes apparaissent pendant le chargement et sont remplacés par le contenu | À compléter | À effectuer |

## 3. Corrections apportées pendant la revue

| Problème | Correction | Fichier | Retest nécessaire |
|---|---|---|---|
| Classement basé sur la date du dernier entraînement | Calcul basé sur la date actuelle et une fenêtre de 30 jours | `js/app.js` | Oui |
| Mauvais libellés de période | Mention explicite des 30 derniers jours | `js/app.js` | Oui |
| Sauvegarde locale silencieusement refusée | Affichage d'une erreur au lieu d'une fausse confirmation | `js/api.js` | Oui |
| Tailles de texte inférieures à 14 px | Tailles relevées | `style.css`, `design-d.css` | Oui |
| Cases à cocher trop petites | Cible portée à 44 × 44 px | `style.css` | Oui |
| Groupe radio sans navigation fléchée | Flèches, Home, End et focus mobile entre les deux options | `js/app.js` | Oui |
| Date initiale calculée en UTC | Calcul de la date locale | `js/app.js` | Oui |
| Métadonnée de mise à l'échelle non standard | Suppression | `index.html` | Non |

## 4. Retests après correction

À remplir après les tests réels. Ajouter la date, le navigateur et la largeur d'écran.

| Correction | Scénario à rejouer | Résultat obtenu | Date / environnement | Statut |
|---|---|---|---|---|
| Fenêtre des 30 jours | 20 et 30 | À compléter | À compléter | À effectuer |
| Sauvegarde locale | 6 et test de stockage indisponible | À compléter | À compléter | À effectuer |
| Tailles et cibles tactiles | 8, 9, 10, 16 et 18 | À compléter | À compléter | À effectuer |
| Navigation radio | 16 | À compléter | À compléter | À effectuer |
| Date locale et durée maximale | 11 et 12 | À compléter | À compléter | À effectuer |

## 5. Test utilisateur croisé

- **Participant :** à compléter (ne pas publier de nom complet).
- **Date :** à compléter.
- **Appareil et navigateur :** à compléter.
- **Tâche :** enregistrer un entraînement depuis un téléphone.
- **Durée :** à compléter.
- **Résultat :** réussie / réussie avec aide / abandonnée.
- **Erreurs observées :** à compléter.
- **Amélioration décidée :** à compléter.

