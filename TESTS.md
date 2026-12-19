# Tests

## 1. Mon plan de test

**Résultats préremplis le 19.12.2026 par un navigateur automatisé (Chromium, 390 px, copie locale en mode démo), pas par toi.** À refaire par toi sur l'adresse du site, en navigation privée, puis corrige la colonne « Résultat obtenu » avec ce que tu vois. Les résultats attendus sont écrits avant le test ; la colonne « Résultat obtenu » se remplit en regardant l'écran (pas « ça marche »).

| N° | Ce qu'on teste | Étapes | Résultat attendu | Résultat obtenu | OK ? |
| --- | --- | --- | --- | --- | --- |
| 1 | Cas normal : ajouter une séance valide | Se connecter, « Nouvel entraînement », Indoor, date du jour, 30 min 0 s, 7 000 m, cadence 22, « Enregistrer la séance » | La coche verte s'affiche et la séance apparaît en haut de la liste | « Séance enregistrée ! Endurance · 7 000 m · 2:08.6 /500 m » avec la coche ; la séance est en tête de la liste (30:00) | oui |
| 2 | Cas vide : formulaire vide | « Nouvel entraînement », ne rien remplir, « Enregistrer la séance » | Un message dans la zone `#erreurs` (pas de fenêtre `alert`), la séance n'est pas créée | « 4 points à corriger » dans `#erreurs` : date, durée, distance, cadence ; aucune fenêtre `alert` ; on reste sur le formulaire | oui |
| 3 | Cas vide : filtre sans résultat | Liste des entraînements, choisir un filtre qui ne correspond à aucune séance | Le message « Aucune séance ne correspond à ce filtre. » s'affiche à la place de la liste | Message affiché avec le filtre « Outdoor » sur un carnet qui n'a que de l'indoor | oui |
| 4 | Limite : distance à 99 m, puis 100 m | Formulaire valide, distance 99, « Enregistrer la séance » ; puis 100 | 99 est refusé avec « entre 100 et 60 000 m » ; 100 est accepté | 99 : « La distance doit être comprise entre 100 et 60 000 m. » ; 100 : coche verte, séance créée | oui |
| 5 | Limite : cadence à 61, puis 60 | Formulaire valide, cadence 61, « Enregistrer la séance » ; puis 60 | 61 est refusé avec « entre 10 et 60 » ; 60 est accepté | 61 : « La cadence doit être comprise entre 10 et 60 coups/min. » ; 60 : coche verte, séance créée | oui |
| 6 | Saisie bizarre : nom de connexion avec espaces seuls | Écran de connexion, taper 3 espaces dans le nom, Se connecter | Un message d'erreur dans `#erreurs` (2 caractères minimum), pas de connexion | « Entre ton nom d'utilisateur (2 caractères minimum). » dans `#erreurs` ; on reste sur l'écran de connexion | oui |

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
