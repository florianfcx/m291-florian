# AvironLog — projet de module M291

AvironLog est d'abord un projet scolaire réalisé dans le cadre du module M291. Il explore le fonctionnement d'un carnet d'entraînement pour un club d'aviron : consulter des séances, enregistrer ses entraînements, suivre des records et afficher des statistiques sur un écran de club. Une mise en place réelle dans le club est envisagée à l'avenir, mais nécessitera une étape distincte de sécurisation, de protection des données et de validation avec le club.

- **Persona principal :** Arthur, 15 ans, rameur compétitif.
- **Tâche principale :** enregistrer une séance rapidement depuis son téléphone.
- **Objectif M291 :** utiliser `fetch()`, afficher des données JSON, gérer les états d'interface et valider un formulaire en JavaScript.

**Site publié :** [Ouvrir AvironLog](https://fcretegny.eleves.mediamatique.ch/RowingHQ/)

**Dépôt :** [florianfcx/m291-florian](https://github.com/florianfcx/m291-florian)

## Fonctionnalités

- Consultation de 48 séances fictives chargées depuis `data.json`.
- Connexion et création de profil en mode démo ou avec le serveur Node.
- Ajout, modification et suppression d'entraînements.
- Filtres par catégorie et type, et tris par date, distance, allure ou durée.
- États de chargement, liste vide et erreur de chargement.
- Validation du formulaire avec messages dans `#erreurs`.
- Calcul de l'allure aux 500 mètres.
- Records personnels et records du club.
- Classement sur les 30 derniers jours.
- Écran TV du club avec actualisation périodique.
- Thème clair/sombre et quatre variantes graphiques.
- Import CSV du Logbook Concept2 ; synchronisation OAuth2 prévue côté serveur.

## Technologies

- HTML sémantique.
- CSS natif, media queries et variables CSS.
- JavaScript vanilla, sans framework.
- JSON et API Fetch.
- Node.js 18+ pour le mode serveur, sans dépendance externe.
- Stockage local avec `localStorage` en mode démo.

## Structure du projet

| Fichier / dossier | Rôle |
|---|---|
| `index.html` | Structure de la page et point d'entrée |
| `style.css` | Styles communs, composants et responsive |
| `design-b.css`, `design-c.css`, `design-d.css` | Variantes graphiques |
| `js/app.js` | Navigation, affichage, formulaires, filtres, records et écran TV |
| `js/api.js` | Couche d'accès aux données : serveur ou mode démo |
| `js/theme.js` | Application du thème et du design avant l'affichage |
| `data.json` | 48 entraînements fictifs |
| `server.js` | API Node, authentification et stockage serveur |
| `icones/` | Icônes SVG dessinées pour le projet |
| `design/` | Brief, personas, user flows, wireframes, maquettes et audits |
| `release/` | Notes de la version candidate |
| `02-exercices-fini/` | Exercices du module conservés dans le dépôt |

### Architecture

`index.html` charge `js/theme.js` dans l'en-tête pour appliquer le thème et le design, puis charge `js/api.js` et `js/app.js`).

`js/app.js` appelle la couche `api` au lieu d'accéder directement à la source des données. `js/api.js` choisit entre deux implémentations :

1. **Mode démo :** `fetch("data.json")` charge les séances fictives ; les profils et les nouvelles séances sont conservés dans le stockage local du navigateur.
2. **Mode serveur :** `server.js` fournit les routes `/api/...`, vérifie les mots de passe et conserve les données dans `db.json`.

Le mode serveur est détecté sur le port 8080 ou lorsque l'URL contient `?api`. Sur l'hébergement statique, l'application reste en mode démo.

## Lancer le projet

### Mode démo avec un serveur statique

Depuis le dossier du projet :

```bash
python3 -m http.server 8000
```

Ouvrir ensuite [http://localhost:8000](http://localhost:8000).

Le mot de passe n'est pas vérifié dans ce mode. Les profils et séances ajoutés restent sur l'appareil, dans le navigateur.

### Mode serveur Node.js

Utiliser Node.js 18 ou une version plus récente :

```bash
node server.js
```

Ouvrir [http://localhost:8080](http://localhost:8080). Au premier lancement, le serveur crée `db.json` à partir de `data.json`. Ce fichier est ignoré par Git.

Les comptes fictifs préchargés utilisent le mot de passe de démonstration `aviron2026`. Ne pas réutiliser ces identifiants pour un vrai service.

## Choix graphiques

Le design retenu est **C — Lac** : vert d'eau, titres serif et espaces généreux. Il est appliqué par défaut par `js/theme.js`), sauf si une préférence est déjà enregistrée ou si un paramètre `?design=a|b|c|d` est fourni.

Les variantes disponibles sont :

- A — Apple : interface claire et douce.
- B — Compétition : chiffres monospace et accent orange.
- C — Lac : variante retenue pour le projet.
- D — Régate : couloirs inspirés d'une course d'aviron.

Les maquettes initiales comparent A, C et D. B est une variante supplémentaire implémentée ensuite ; elle ne fait pas partie de cette comparaison initiale. Les justifications se trouvent dans [design/choix.md](design/choix.md).

## Écarts entre wireframes, maquettes et site final

| Écran | Wireframe / maquette | Résultat final et écart |
|---|---|---|
| Connexion | Écran simplifié avec nom d'utilisateur et informations de club | Le site distingue connexion et création de compte. Le mot de passe est requis en mode serveur ; il n'est pas vérifié en mode démo. |
| Accueil | Podium, nouveaux records et entraînements récents | Les trois zones sont présentes. En design D, le podium est remplacé visuellement par la régate. |
| Entraînements | Liste de séances | Le site ajoute des filtres, des tris et la modification d'une séance. |
| Ajout d'une séance | Pas de wireframe dédié dans le dépôt | Un formulaire unique affiche les champs du parcours, du bateau et de la météo uniquement pour une sortie sur l'eau. |
| Détail d'une séance | Pas de wireframe dédié dans le dépôt | Le site affiche les données détaillées, une comparaison et des séances similaires. |
| Records | Records personnels et du club | Les deux groupes sont présents. |
| Profil | Profil et entraînements récents | Le site ajoute les réglages d'apparence, le choix du design, l'import Concept2 et la déconnexion. |
| Écran TV | Records et entraînements récents | Le site ajoute la distance et le classement sur les 30 derniers jours, avec actualisation périodique. |

Les wireframes manquants pour l'ajout et le détail sont une limite documentaire à compléter si une nouvelle itération de design est demandée.

## Micro-interactions

- **Bouton pressé :** réduction visuelle au clic via `:active`.
- **Confirmation :** écran de succès avec coche animée après l'enregistrement.
- **Chargement :** squelettes animés pendant le chargement initial.

Les animations et transitions sont réduites lorsque `prefers-reduced-motion: reduce` est activé. Leur fonctionnement doit encore être confirmé par les scénarios manuels de [TESTS.md](TESTS.md).

## Journal d'utilisation de l'IA

Ce journal résume les demandes utilisées pendant le développement. Les modifications ont été relues et adaptées au projet.

1. **Connexion et profils**
   - Demande : créer une connexion et des profils utilisables avec un serveur.
   - Résultat : ajout d'un serveur Node, de comptes et de mots de passe hachés.
   - Ajustement : conserver le nom d'utilisateur saisi après une erreur.

2. **Variante graphique Régate**
   - Demande : proposer un design moins conventionnel.
   - Résultat : classement en couloirs et barres `<progress>`.
   - Ajustement : faire correspondre la longueur des barres au nombre de séances et adapter le titre aux petits écrans.

3. **Import Concept2**
   - Demande : importer un export CSV et étudier une synchronisation automatique.
   - Résultat : import CSV avec aperçu et détection de doublons ; routes OAuth2 côté serveur.
   - Limite : la synchronisation n'a pas été validée avec un véritable compte et des clés Concept2. Ne pas la présenter comme une intégration opérationnelle vérifiée.

## Limites et confidentialité

AvironLog reste un prototype scolaire. Le fait que les fonctionnalités aient été testées par le développeur ne signifie pas que le service est prêt à accueillir des comptes et données réels.

- Le mode démo ne vérifie pas le mot de passe et conserve les données localement.
- Le serveur expose actuellement la liste des séances par une route publique utilisée par l'écran TV. Elle contient notamment les noms, parcours et notes. Ne pas connecter de vrais membres ni importer leurs séances avant d'avoir séparé les données publiques de l'écran TV des données privées, ajouté des contrôles d'accès appropriés et défini avec le club les règles d'information, de consentement, de conservation et de suppression.
- La synchronisation OAuth2 Concept2 n'a pas été testée avec le service réel.
- Les tests navigateur, clavier, lecteur d'écran et responsive doivent être consignés dans [TESTS.md](TESTS.md).

## Documentation et preuves

- [Brief](design/brief.md)
- [Persona principal](design/persona.md)
- [User flow](design/user-flow.md)
- [Choix du design](design/choix.md)
- [Contrastes et clavier](design/contrastes.md)
- [Recherche UX](UX.md)
- [Plan de tests](TESTS.md)
- [Notes de version](release/RELEASE.md)

Les calculs de contraste consignés dans `design/contrastes.md` utilisent la formule WCAG. WebAIM n'a pas été utilisé. Le développeur confirme avoir testé l'application dans Chrome sur ordinateur, téléphone et tablette ; les scénarios et la portée de ce retour sont consignés dans `TESTS.md`. La synchronisation OAuth2 Concept2 avec un compte réel reste non vérifiée.

## Licence et sources des icônes

Les icônes SVG de `icones/` ont été dessinées pour ce projet, sans bibliothèque d'icônes. Les fichiers sont déclarés CC0 dans le dossier de documentation du projet.
