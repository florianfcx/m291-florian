# Tests

## 1. Mon plan de test

À faire sur l'adresse du site, en navigation privée. Les résultats attendus sont écrits avant le test ; la colonne « Résultat obtenu » se remplit en regardant l'écran (pas « ça marche »).

| N° | Ce qu'on teste | Étapes | Résultat attendu | Résultat obtenu | OK ? |
| --- | --- | --- | --- | --- | --- |
| 1 | Cas normal : ajouter une séance valide | Se connecter, « Nouvel entraînement », Indoor, date du jour, 30 min 0 s, 7 000 m, cadence 22, « Enregistrer la séance » | La coche verte s'affiche et la séance apparaît en haut de la liste | La coche verte s'affiche et la séance apparaît en haut de la liste. | oui |
| 2 | Cas vide : formulaire vide | « Nouvel entraînement », ne rien remplir, « Enregistrer la séance » | Un message dans la zone `#erreurs` (pas de fenêtre `alert`), la séance n'est pas créée | Un message apparaît dans la zone `#erreurs`, sans fenêtre `alert` ; la séance n'est pas créée. | oui |
| 3 | Cas vide : filtre sans résultat | Liste des entraînements, choisir un filtre qui ne correspond à aucune séance | Le message « Aucune séance ne correspond à ce filtre. » s'affiche à la place de la liste | Le message « Aucune séance ne correspond à ce filtre. » remplace la liste. | oui |
| 4 | Limite : distance à 99 m, puis 100 m | Formulaire valide, distance 99, « Enregistrer la séance » ; puis 100 | 99 est refusé avec « entre 100 et 60 000 m » ; 100 est accepté | 99 m est refusé avec « entre 100 et 60 000 m » ; 100 m est accepté. | oui |
| 5 | Limite : cadence à 61, puis 60 | Formulaire valide, cadence 61, « Enregistrer la séance » ; puis 60 | 61 est refusé avec « entre 10 et 60 » ; 60 est accepté | 61 est refusé avec « entre 10 et 60 » ; 60 est accepté. | oui |
| 6 | Saisie bizarre : nom de connexion avec espaces seuls | Écran de connexion, taper 3 espaces dans le nom, Se connecter | Un message d'erreur dans `#erreurs` (2 caractères minimum), pas de connexion | Un message d'erreur apparaît dans `#erreurs` (2 caractères minimum) ; pas de connexion. | oui |

## 2. Test croisé reçu

- **Camarade :** camarade 1 (anonyme, le dépôt est public)
- **Date :** non notée
- **Tâche :** ajouter une séance d'entraînement depuis son téléphone
- **Observations :** aucun blocage, rien de particulier à signaler.
- **Réussite :** réussie, sans aide, en 30 secondes

## 3. Ce que j'ai corrigé

| Problème | Gravité | Commit |
| --- | --- | --- |
| Le contenu débordait sur le côté à 390 px (profil, entraînements, records) | élevée | [6345be3](https://github.com/florianfcx/m291-florian/commit/6345be3) |
| Le bouton « Afficher plus » de l'accueil n'aidait pas à trouver un entraînement ; il ouvre maintenant la page Entraînements | moyenne | [fdc1f1c](https://github.com/florianfcx/m291-florian/commit/fdc1f1c) |

## 4. Nouveau test

| N° | Avant | Après | OK ? |
| --- | --- | --- | --- |
| 1 | OK | OK | oui |
| 2 | OK | OK | oui |
| 3 | OK | OK | oui |
| 4 | OK | OK | oui |
| 5 | OK | OK | oui |
| 6 | OK | OK | oui |
