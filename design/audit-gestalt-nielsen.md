# Audit Gestalt et Nielsen (S04-AV2)

Page auditée : `02-exercices-fini/s04/e2-1-roast/depart/captures/03-silence.html` (formulaire « Créer un compte »).

## Anomalie 1 : libellé détaché du champ

- **Constat :** le texte « Email » et le `<input>` sont dans le même `<p>`, sans `<label for>`. Rien ne les relie pour un lecteur d'écran, et un clic sur « Email » ne place pas le curseur dans le champ.
- **Loi de Gestalt (proximité) :** le texte est proche du champ, l'œil les groupe, mais la structure HTML ne dit pas la même chose. Sur un écran large, avec le champ plus loin, le libellé se rattacherait au champ précédent.
- **Nielsen n° 5, prévention des erreurs :** sans libellé associé, la personne ne sait pas toujours quel champ elle remplit (e-mail ou mot de passe) quand le navigateur ou la saisie automatique intervient.
- **Correction :** `<label for="email">Email</label><input id="email" type="email">`, avec `--space-1` (8 px) entre libellé et champ.

## Anomalie 2 : bouton sans retour

- **Constat :** le bouton `ok` est gris `#ddd` sur `#ddd` (1:1) et son clic ne fait rien.
- **Loi de Gestalt (similarité) :** le bouton ressemble à un fond, pas à une action : aucune forme ni couleur ne le distingue d'un texte désactivé.
- **Nielsen n° 1, visibilité de l'état du système :** après le clic, aucun message ne dit si le compte est créé ou refusé.
- **Correction :** bouton `#0f172a` / texte `#fff` (17,85:1), libellé « Créer mon compte », et un `<p role="status">` qui annonce « Compte créé » ou l'erreur.
