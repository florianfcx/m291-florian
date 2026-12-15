# User flow alternatif : cas limites d'AvironLog (S05-AV1)

Flux nominal : ouvrir l'app → se connecter → « Ajouter une séance » → remplir → enregistrer → voir la séance dans la liste.

## 1. Filtre sans résultat
- **Déclencheur :** la personne choisit un filtre (catégorie ou type) qui ne correspond à aucune séance.
- **Réaction de l'interface :** la liste est remplacée par le message « Aucune séance ne correspond à ce filtre. ».
- **Rattrapage :** elle repasse le filtre sur « Toutes » ; la personne n'est jamais devant une page blanche.

## 2. Coupure réseau ou fichier introuvable (404)
- **Déclencheur :** `fetch("data.json")` échoue (réseau coupé, mauvais nom, fichier absent).
- **Réaction de l'interface :** pendant l'attente : « Chargement… » avec des squelettes. En cas d'échec : une carte « Impossible de charger les séances » avec le détail de l'erreur.
- **Rattrapage :** le bouton « Réessayer » relance le chargement.

## 3. Erreur de formulaire sans rechargement
- **Déclencheur :** envoi du formulaire « Ajouter une séance » avec une durée vide ou une distance négative.
- **Réaction de l'interface :** `event.preventDefault()` empêche le rechargement ; les erreurs s'écrivent dans `#erreurs`, avec le nombre de points à corriger et un lien vers chaque champ (le statut n'est pas donné par la couleur seule).
- **Rattrapage :** la personne corrige les champs listés puis renvoie le formulaire.
