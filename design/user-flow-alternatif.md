# User flow alternatif : cas limites d'AvironLog (S05-AV1)

Flux nominal : ouvrir l'app → se connecter → « Ajouter une séance » → remplir → enregistrer → voir la séance dans la liste.

## 1. Recherche sans résultat
- **Déclencheur :** la personne tape « zzz » dans la recherche de séances.
- **Réaction de l'interface :** la liste se vide et le message « Aucune séance ne correspond à votre recherche. » apparaît (zone `aria-live`), avec le bouton « Effacer la recherche ».
- **Rattrapage :** « Effacer la recherche » remet toutes les séances ; la personne n'est jamais devant une page blanche.

## 2. Coupure réseau ou fichier introuvable (404)
- **Déclencheur :** `fetch("data.json")` échoue (réseau coupé, mauvais nom, fichier absent).
- **Réaction de l'interface :** pendant l'attente : « Chargement des séances… ». En cas d'échec (`.catch`, ou `reponse.ok` faux) : « Impossible de charger les séances. Rechargez la page dans un moment. » et le code est écrit dans la console pour le développeur.
- **Rattrapage :** bouton « Réessayer » qui relance la requête sans recharger toute la page.

## 3. Erreur de formulaire sans rechargement
- **Déclencheur :** envoi du formulaire « Ajouter une séance » avec une durée vide ou une distance négative.
- **Réaction de l'interface :** `event.preventDefault()` empêche le rechargement ; les erreurs s'écrivent dans `#erreurs`, précédées du mot « Erreur » (pas seulement de la couleur), et le focus va sur le premier champ fautif. Les valeurs déjà saisies restent affichées.
- **Rattrapage :** la personne corrige le champ ; le message disparaît dès que la saisie est valide.
