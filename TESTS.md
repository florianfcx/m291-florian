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

## 2. Scénarios manuels — retour du développeur

Le 23.12.2026, le développeur indique avoir testé l'application et que les fonctionnalités testées fonctionnent, sur Chrome et sur ordinateur, téléphone et tablette. Les résultats ci-dessous consignent cette déclaration ; ils n'ont pas été observés indépendamment pendant la revue. La synchronisation OAuth2 Concept2 avec un vrai compte reste séparément non vérifiée.

| N° | Scénario et étapes | Résultat attendu | Résultat obtenu | Statut |
|---|---|---|---|---|
| 1 | Ouvrir le site en mode démo | Les données se chargent et les séances apparaissent | Fonctionne selon le retour du développeur ; non observé indépendamment | Réussi selon déclaration |
| 2 | Rendre temporairement `data.json` indisponible | Un état d'erreur et un bouton « Réessayer » apparaissent | Fonctionne selon le retour du développeur ; non observé indépendamment | Réussi selon déclaration |
| 3 | Ouvrir un compte sans séance personnelle | Un état vide et le bouton de création apparaissent | Fonctionne selon le retour du développeur ; non observé indépendamment | Réussi selon déclaration |
| 4 | Filtrer par Indoor puis par un type sans résultat | La liste est filtrée ; un message apparaît si aucun résultat ne correspond | Fonctionne selon le retour du développeur ; non observé indépendamment | Réussi selon déclaration |
| 5 | Trier par distance, durée et allure | L'ordre des séances correspond au tri choisi | Fonctionne selon le retour du développeur ; non observé indépendamment | Réussi selon déclaration |
| 6 | Enregistrer une séance valide | La confirmation apparaît et la séance est visible dans le carnet | Fonctionne selon le retour du développeur ; non observé indépendamment | Réussi selon déclaration |
| 7 | Envoyer le formulaire vide | Les erreurs apparaissent dans `#erreurs`, sans fenêtre `alert` | Fonctionne selon le retour du développeur ; non observé indépendamment | Réussi selon déclaration |
| 8 | Entrer 99 m puis 100 m | 99 m est refusé ; 100 m est accepté si les autres champs sont valides | Fonctionne selon le retour du développeur ; non observé indépendamment | Réussi selon déclaration |
| 9 | Entrer 60 000 m puis 60 001 m | 60 000 m est accepté ; 60 001 m est refusé | Fonctionne selon le retour du développeur ; non observé indépendamment | Réussi selon déclaration |
| 10 | Entrer une cadence de 9, 10, 60 puis 61 | 10 et 60 sont acceptés ; 9 et 61 sont refusés | Fonctionne selon le retour du développeur ; non observé indépendamment | Réussi selon déclaration |
| 11 | Entrer une durée de 10 h puis 10 h 1 s | 10 h est accepté ; 10 h 1 s est refusé | Fonctionne selon le retour du développeur ; non observé indépendamment | Réussi selon déclaration |
| 12 | Choisir une date future | Le formulaire refuse la date | Fonctionne selon le retour du développeur ; non observé indépendamment | Réussi selon déclaration |
| 13 | Provoquer une erreur puis corriger le formulaire | Les champs restent remplis et les erreurs disparaissent après correction | Fonctionne selon le retour du développeur ; non observé indépendamment | Réussi selon déclaration |
| 14 | Changer le thème Auto, Clair et Sombre | Les couleurs et les contrôles restent lisibles | Fonctionne selon le retour du développeur ; non observé indépendamment | Réussi selon déclaration |
| 15 | Choisir C puis D | Chaque design s'applique et la navigation reste utilisable | Fonctionne selon le retour du développeur ; non observé indépendamment | Réussi selon déclaration |
| 16 | Parcourir le site avec Tab, Entrée, Espace et les flèches | Tous les contrôles sont atteignables ; le groupe Indoor/Sur l'eau réagit aux flèches | Fonctionne selon le retour du développeur ; non observé indépendamment | Réussi selon déclaration |
| 17 | Activer `prefers-reduced-motion: reduce` | Les animations et transitions non essentielles sont supprimées ou réduites | Fonctionne selon le retour du développeur ; non observé indépendamment | Réussi selon déclaration |
| 18 | Afficher les pages principales à 390 px | Aucun défilement horizontal ; contenu et commandes restent lisibles | Fonctionne selon le retour du développeur ; non observé indépendamment | Réussi selon déclaration |
| 19 | Importer un CSV valide puis un CSV contenant des doublons | Aperçu correct ; doublons signalés et non réimportés | Fonctionne selon le retour du développeur ; non observé indépendamment | Réussi selon déclaration |
| 20 | Afficher Club TV pendant plus de 30 secondes | Les données sont actualisées périodiquement | Fonctionne selon le retour du développeur ; non observé indépendamment | Réussi selon déclaration |
| 21 | Tester la synchronisation Concept2 avec un compte de test autorisé | Connexion, récupération et détection des doublons fonctionnent | Non testé / non confirmé avec un compte réel | Non vérifié |
| 22 | Appuyer sur un bouton principal | Le bouton donne un retour visuel pressé, sans bloquer l'action | Fonctionne selon le retour du développeur ; non observé indépendamment | Réussi selon déclaration |
| 23 | Ralentir le réseau puis charger la page | Les squelettes apparaissent pendant le chargement et sont remplacés par le contenu | Fonctionne selon le retour du développeur ; non observé indépendamment | Réussi selon déclaration |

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

Le développeur indique avoir refait ses tests et ne signale pas de régression. Le détail par scénario, les dimensions exactes et les appareils utilisés n'ont pas été fournis ; les résultats sont donc rapportés comme une déclaration, pas comme une preuve reproductible.

| Correction | Scénario à rejouer | Résultat obtenu | Date / environnement | Statut |
|---|---|---|---|---|
| Fenêtre des 30 jours | 20 et 30 | À compléter | Fonctionne selon le retour du développeur ; non observé indépendamment | Réussi selon déclaration |
| Sauvegarde locale | 6 et test de stockage indisponible | À compléter | Fonctionne selon le retour du développeur ; non observé indépendamment | Réussi selon déclaration |
| Tailles et cibles tactiles | 8, 9, 10, 16 et 18 | À compléter | Fonctionne selon le retour du développeur ; non observé indépendamment | Réussi selon déclaration |
| Navigation radio | 16 | À compléter | Fonctionne selon le retour du développeur ; non observé indépendamment | Réussi selon déclaration |
| Date locale et durée maximale | 11 et 12 | À compléter | Fonctionne selon le retour du développeur ; non observé indépendamment | Réussi selon déclaration |

## 5. Test utilisateur croisé

Aucun nouveau test avec un participant indépendant n'a été documenté pendant cette revue. Le développeur a confirmé avoir testé lui-même l'application sur Chrome, ordinateur, téléphone et tablette. Pour une preuve M291 plus solide, ajouter ultérieurement un test observé avec une autre personne, sans publier son nom complet.

