# Tests

## 1. Mon plan de test

À faire sur l'adresse du site, en navigation privée. Les résultats attendus sont écrits avant le test ; la colonne « Résultat obtenu » se remplit en regardant l'écran (pas « ça marche »).

| N° | Ce qu'on teste | Étapes | Résultat attendu | Résultat obtenu | OK ? |
| --- | --- | --- | --- | --- | --- |
| 1 | Cas normal : ajouter une séance valide | Se connecter, « Nouvel entraînement », Indoor, date du jour, 30 min 0 s, 7 000 m, cadence 22, « Enregistrer la séance » | La coche verte s'affiche et la séance apparaît en haut de la liste | | |
| 2 | Cas vide : formulaire vide | « Nouvel entraînement », ne rien remplir, « Enregistrer la séance » | Un message dans la zone `#erreurs` (pas de fenêtre `alert`), la séance n'est pas créée | | |
| 3 | Cas vide : filtre sans résultat | Liste des entraînements, choisir un filtre qui ne correspond à aucune séance | Le message « Aucune séance ne correspond à ce filtre. » s'affiche à la place de la liste | | |
| 4 | Limite : distance à 99 m, puis 100 m | Formulaire valide, distance 99, « Enregistrer la séance » ; puis 100 | 99 est refusé avec « entre 100 et 60 000 m » ; 100 est accepté | | |
| 5 | Limite : cadence à 61, puis 60 | Formulaire valide, cadence 61, « Enregistrer la séance » ; puis 60 | 61 est refusé avec « entre 10 et 60 » ; 60 est accepté | | |
| 6 | Saisie bizarre : nom de connexion avec espaces seuls | Écran de connexion, taper 3 espaces dans le nom, Se connecter | Un message d'erreur dans `#erreurs` (2 caractères minimum), pas de connexion | | |

## 2. Test croisé reçu

- **Camarade :**
- **Date :**
- **Tâche :** ajouter une séance d'entraînement depuis son téléphone
- **Observations :**
- **Réussite :** réussie / réussie avec aide / abandonnée, et en combien de minutes

## 3. Ce que j'ai corrigé

| Problème | Gravité | Commit |
| --- | --- | --- |
| | | |
| | | |

## 4. Nouveau test

| N° | Avant | Après | OK ? |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |
| 6 | | | |
