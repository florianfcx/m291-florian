# Recherche et évaluation UX — AvironLog

## 1. Public cible et tâche principale

- **Persona principal :** Arthur, 15 ans, rameur compétitif. Il veut enregistrer une séance juste après l'entraînement, depuis son téléphone. Voir [design/persona.md](design/persona.md).
- **Persona secondaire :** Jean-Luc, entraîneur bénévole qui a besoin d'une interface lisible et de commandes explicites. Voir [design/persona-secondaire.md](design/persona-secondaire.md).
- **Tâche principale :** se connecter, ouvrir le formulaire, saisir les informations utiles et enregistrer une séance.
- **Bénéfice :** retrouver son historique, ses records et le classement du club sans ressaisir ses séances sur papier.

## 2. Du brief au produit

| Besoin du brief | Réponse dans le site | Écart / limite |
|---|---|---|
| Ajouter une séance avec un formulaire unique | Un formulaire adapte les champs selon Indoor ou Sur l'eau | Pas de wireframe dédié au formulaire dans le dépôt |
| Consulter les entraînements | Liste, filtres, tris, détail et modification | Les filtres et tris sont des ajouts par rapport au wireframe |
| Voir les records | Records personnels et records du club | Les deux groupes sont présents |
| Voir le classement du club | Podium en C ; régate en D | La variante visuelle dépend du design choisi |
| Utiliser un écran TV | Vue TV avec records, séances récentes, distance et classement | La distance et le classement sont des ajouts par rapport au wireframe |
| Utiliser le site sur mobile | Mise en page fluide et media query pour les petits écrans | Le contrôle réel à 390 px reste à effectuer dans un navigateur |

## 3. Critères UX et méthodes de vérification

| Critère | Méthode | Résultat de l'inspection actuelle | Statut |
|---|---|---|---|
| Lisibilité | Examiner les tailles CSS et tester le texte sur les appareils | Textes ciblés relevés à 14 px minimum ; le développeur confirme avoir testé l'application sur ordinateur, téléphone et tablette | Vérifié selon retour utilisateur |
| Navigation | Parcourir les liens et vérifier la page active | Navigation par ancres, lien de saut, focus du contenu principal et page active ; sous-pages rattachées à leur rubrique | Code inspecté |
| Retour visuel | Vérifier clic, enregistrement et chargement | État pressé, confirmation et squelettes présents dans le code | Code inspecté, test manuel à faire |
| Cohérence | Comparer composants entre les écrans | Boutons, cartes, champs et tokens de couleur partagés ; quatre variantes de design documentées | Partiel |
| Accessibilité | Vérifier contrastes, labels, focus, clavier et mouvement | Ratios calculés ; labels et focus présents ; navigation fléchée du groupe Indoor/Sur l'eau ajoutée | Partiel |
| Responsive | Tester téléphone, tablette et ordinateur | Le développeur confirme avoir testé ces formats dans Chrome et ne signale pas de problème ; largeur exacte et captures non fournies | Vérifié selon retour utilisateur |

## 4. Contrastes

Les contrastes des quatre variantes et de leurs thèmes clair/sombre ont été recalculés à partir des couleurs CSS avec la formule WCAG 2.1. Les paires principales dépassent 4,5:1. Les valeurs détaillées sont dans [design/contrastes.md](design/contrastes.md).

**WebAIM n'a pas été utilisé.** Les valeurs sont des calculs, pas des mesures effectuées avec cet outil.

## 5. Observation utilisateur

Une fiche d'observation déjà présente dans [design/observation.md](design/observation.md) décrit un test avec un participant de 17 ans.

- **Tâche :** trouver un entraînement puis en inscrire un.
- **Observation :** le participant cherchait une séance au-delà des premiers résultats de l'accueil.
- **Retour cité :** « ça n'a pas de sens de ne pas juste envoyer à la page entraînement. »
- **Décision :** remplacer l'ancien bouton « Afficher plus » par « Voir tous les entraînements », qui ouvre la liste complète.

La date et le commit de cette observation sont encore à renseigner dans la fiche d'origine. Ils ne sont pas inventés ici.

## 6. Améliorations réalisées pendant cette revue

- Le classement utilise maintenant les 30 jours précédant la date actuelle, et non la date du dernier entraînement.
- Les libellés indiquent explicitement « 30 derniers jours ».
- Les textes CSS identifiés comme trop petits ont été relevés à 14 px minimum.
- Les cases à cocher d'import ont une cible de 44 × 44 px.
- Le groupe Indoor/Sur l'eau accepte les flèches, Home et End au clavier.
- Les sous-pages affichent leur rubrique active dans la navigation.
- Le mode démo signale une erreur si le navigateur refuse une sauvegarde locale.
- Une métadonnée non standard qui prétendait contrôler la taille du texte a été supprimée.

## 7. Points faibles et limites connues

1. Les wireframes de l'ajout et du détail d'une séance manquent.
2. Le test responsive à 390 px n'a pas été exécuté dans un navigateur pendant cette revue.
3. Le parcours complet au clavier et avec lecteur d'écran reste à vérifier manuellement.
4. La synchronisation Concept2 n'a pas été validée avec le service réel.
5. Le serveur rend les séances publiques pour alimenter l'écran TV ; il ne faut pas y mettre de données personnelles réelles avant d'ajouter des contrôles de confidentialité. Le projet est scolaire aujourd'hui ; un déploiement dans le club devra faire l'objet d'une préparation séparée.
6. Les résultats de tests utilisateurs sont encore limités à une observation documentée.

## 8. Améliorations futures

- Compléter les wireframes du formulaire et du détail.
- Faire tester le parcours par au moins deux personnes et noter durée, erreurs et aides nécessaires.
- Effectuer un test clavier complet et un test avec lecteur d'écran.
- Archiver des captures de preuve responsive (téléphone, tablette, ordinateur) et vérifier aussi l'agrandissement du texte.
- Séparer les données publiques de l'écran TV des données privées des membres avant tout usage réel.
- Valider l'intégration Concept2 avec un compte de test et des identifiants autorisés.

