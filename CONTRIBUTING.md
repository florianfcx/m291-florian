# Charte de contribution

Ce dépôt est public : on y travaille proprement.

## Messages de commit : la règle des 3 V

Un message est **V**erbe, **V**isible, **V**rai.

- **Verbe** : il commence par un verbe d'action à l'impératif. Les trois verbes du cours :
  - **Ajoute** : un nouveau fichier ou une nouvelle fonction ;
  - **Corrige** : une faute, un bug ;
  - **Harmonise** : mise en forme, styles, noms, cohérence.
- **Visible** : il dit ce que la personne qui lit l'historique y verra (quoi, où).
- **Vrai** : il décrit ce que le commit change réellement.

Exemples : `Ajoute le formulaire de séance avec zone #erreurs` · `Corrige le contraste du bouton principal` · `Harmonise les espacements sur la grille de 8 px`.
À éviter : `modif css`, `wiiip`, `ça marche enfin`, `version finale`.

## Organisation des dossiers

| Dossier | Contenu |
|---|---|
| `design/` | persona, flux, wireframes, critiques, audits, tokens |
| `depart/` | fichiers fournis par l'enseignant·e, laissés intacts |
| `images/` | captures et illustrations (noms en minuscules, sans espace) |
| `.github/ISSUE_TEMPLATE/` | modèles de tickets (bug, fonctionnalité) |

## Ce qu'on ne pousse jamais

- **Aucune clé d'API, mot de passe, jeton ou secret** (`.env`, `db.json`, identifiants Concept2…). Ils vont dans des variables d'environnement, jamais dans le dépôt.
- **Aucune donnée personnelle réelle** : pas de nom de famille complet, téléphone, adresse. Les membres et séances du projet sont inventés.
- Pas de fichiers inutiles (`.DS_Store`, dossiers de dépendances).

## Étiquettes (labels) des tickets

| Étiquette | Couleur | Usage |
|---|---|---|
| `bug:critique` | rouge | quelque chose est cassé |
| `ui:design` | bleu | question d'interface ou de design |
| `accessibilité` | vert | contraste, clavier, lecteur d'écran |
| `documentation` | jaune | README, journal IA, commentaires |

(À créer dans GitHub : Issues › Labels › New label.)
