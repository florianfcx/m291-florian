

M291 · Fiche d’atelier · Semaine 12 · Exercice 3 — Dans votre projet
## F I C H E   ·   S 1 2   3   D A N S   V O T R E   P R O J E T
Semaine 12 · Exercice 3 — Dans votre
projet
Module ICT 291 · Développer des interfaces utilisateurs (UI)
Durée : période 3 · seul, avec votre brief · parcours essentiel et avancé
Où sont les fichiers : dans votre dépôt m291-prenom. Pas de dossier de départ : vous reprenez votre code des
exercices 1 et 2.
## Mandat
Votre application affiche ses cartes depuis data.json (semaine 11). Votre mission : y brancher une
recherche sur vos étiquettes, puis le formulaire que prévoit votre brief, avec deux règles et la zone
#erreurs. Deux commits, visibles sur GitHub.
## Pourquoi
Le sprint 2 (semaine 15) demande une recherche ou un filtre, et un formulaire. La note 3 regarde les
deux, et l'oral vous demandera de montrer le filtre et d'expliquer preventDefault. Ce que vous
branchez aujourd'hui sera noté, pas refait.
Ce que vous saurez faire
•Vérifier que votre code de la semaine 11 garde les fiches dans tousLesLieux et les affiche avec
afficherLieux.
•Adapter la recherche de l'exercice 1 à vos étiquettes.
•Adapter le formulaire de l'exercice 2 au contenu de votre brief.
•Enregistrer deux versions nommées sur GitHub.
Les mots
•Étiquette : le nom d'une case de vos fiches, par exemple "nom" ou "quartier". Vous les avez
listées en semaine 10 dans etiquettes.md.
•tousLesLieux et afficherLieux(liste) : la variable qui garde toutes les fiches, et la fonction qui
affiche une liste de fiches. Ce sont les deux pièces dont la recherche et le formulaire ont besoin.
Si votre projet ne parle pas de lieux, vous pouvez les appeler autrement (toutesLesFiches,
afficherFiches) : gardez juste les mêmes noms partout.
•Live Server : l'extension de VS Code qui ouvre votre page à une adresse http://127.0.0.1,
nécessaire pour fetch (semaine 11).
page 1

M291 · Fiche d’atelier · Semaine 12 · Exercice 3 — Dans votre projet
•Commit : une version nommée de votre projet, comme « Nommer la version actuelle » dans
l'historique de Google Docs. On peut toujours y revenir.
•Synchroniser : envoyer vos commits sur GitHub, pour qu'ils soient sauvegardés en ligne.
•README : le fichier README.md à la racine du dépôt, que GitHub affiche sous la liste des fichiers.
Fichiers fournis
Aucun nouveau fichier. Gardez ouverts, à côté de votre projet :
•votre app.js de l'exercice 1 (dossier s12-recherche) et celui de l'exercice 2 (dossier s12-
formulaire) ;
•votre brief, section « Contenu de chaque écran » ;
•votre etiquettes.md de la semaine 10.
## Étapes
- Ouvrir votre projet
Dans VS Code, ouvrez le dossier de votre dépôt m291-prenom. Clic droit sur index.html, puis Open
with Live Server.
C'est réussi si : vos cartes s'affichent, et l'adresse commence par http://127.0.0.1.
- Vérifier tousLesLieux et afficherLieux
Dans VS Code, ouvrez app.js, à la racine de votre dépôt (semaine 11, exercice 3). Avec Ctrl+F
(Cmd+F), cherchez tousLesLieux, puis afficherLieux.
C'est réussi si : les deux noms existent dans app.js. Dans la console, tousLesLieux.length puis
Entrée répond le nombre de vos fiches, au moins 30.
- Choisir où chercher
Dans votre etiquettes.md, choisissez une ou deux étiquettes de texte que votre persona taperait
pour trouver une fiche : un nom, une ville, un genre. Pas un id, pas un vrai/faux.
C'est réussi si : vous pouvez compléter la phrase « Ma persona cherche par ... » avec vos étiquettes.
page 2

M291 · Fiche d’atelier · Semaine 12 · Exercice 3 — Dans votre projet
- Brancher la recherche
Dans votre index.html, juste au-dessus de <section id="liste-cartes"...>, copiez depuis
l'exercice 1 le <label>, l'<input type="search"> et le paragraphe aucun-resultat. Changez le texte
du label pour votre persona (« Chercher un film ou un genre »). Dans votre app.js, tout en bas,
copiez depuis l'exercice 1 la ligne const champRecherche, la fonction appliquerFiltres et l'écouteur
input. Dans la fonction, remplacez nom et quartier par vos étiquettes de l'étape 3. Si vous n'en avez
qu'une, supprimez la ligne qui commence par ||.
C'est réussi si : chaque lettre tapée resserre vos cartes, un mot absent affiche votre message, et un
champ vide remontre toutes les fiches.
- Premier commit
Dans VS Code, cliquez sur l'icône Contrôle de code source dans la barre de gauche. Message :
Ajoute la recherche sur la liste. Cliquez sur « Valider », puis sur « Synchroniser les
modifications ».
C'est réussi si : sur la page GitHub de votre dépôt, ce message apparaît à côté de index.html et de
votre app.js.
- Le formulaire de votre brief
Dans votre brief, retrouvez ce que la persona ajoute ou envoie : une fiche, un avis, une réservation,
une inscription. Choisissez deux champs, et donnez à chacun un name identique à une de vos
étiquettes. Dans votre index.html, copiez le formulaire de l'exercice 2 sous la recherche. Changez le
titre, les labels, les id (dans le <label for> et dans l'<input>) et les name. Gardez id="erreurs".
C'est réussi si : le formulaire s'affiche avec les textes de votre brief. Un clic sur chaque label place le
curseur dans le bon champ.
- Ses deux règles
Dans votre app.js, tout en bas, copiez l'écouteur submit de l'exercice 2, avec la ligne const
formulaire. Puis :
•dans les donnees.get, mettez vos name de l'étape 6 ;
•remplacez les deux règles par deux règles qui ont du sens pour votre brief, chacune avec une
phrase que votre persona comprend ;
•dans tousLesLieux.unshift({ ... }), écrivez toutes vos étiquettes : les valeurs du formulaire
pour vos deux champs, une valeur par défaut pour les autres.
C'est réussi si : le formulaire vide affiche deux phrases dans #erreurs, précédées de « Erreur ». Un
envoi correct ajoute une carte en tête et vide les champs, sans recharger la page. Si la recherche
contient du texte, effacez-la d'abord pour voir la nouvelle carte.
page 3

M291 · Fiche d’atelier · Semaine 12 · Exercice 3 — Dans votre projet
- Prévenir dans le README, puis deuxième commit
Dans README.md, ajoutez la ligne : Les fiches ajoutées par le formulaire restent affichées
jusqu'au rechargement de la page : il n'y a pas de serveur pour les enregistrer. Puis,
dans Contrôle de code source, message Ajoute le formulaire du brief, erreurs dans
#erreurs, « Valider », « Synchroniser les modifications ».
C'est réussi si : GitHub affiche cette phrase sous la liste des fichiers. Une ou deux minutes plus tard,
votre adresse GitHub Pages montre la recherche et le formulaire, et ils marchent.
Réussi si
•La recherche porte sur vos étiquettes, et un mot absent affiche un message.
•Le formulaire suit votre brief : deux champs, deux règles, les erreurs dans #erreurs, aucun alert.
•Le README dit que les ajouts disparaissent au rechargement.
•Deux commits sont visibles sur GitHub, et GitHub Pages montre les deux.
Si ça bloque
Ce que vous voyezCe qui se passeCe que vous faites
La recherche ne trouve rien, même
avec un mot présent
Une étiquette de appliquerFiltres
n'existe pas dans vos fiches. Par
exemple lieu.quartier alors que la
vôtre est ville.
Ouvrez data.json, copiez l'étiquette
exacte, remplacez-la.
Console : Cannot read
properties of undefined
(reading 'toLowerCase')
Au moins une fiche n'a pas cette
étiquette, ou elle est écrite autrement.
Vérifiez avec l'outil controle-
json.html de la semaine 10 : toutes
les fiches doivent porter les mêmes
étiquettes.
tousLesLieux ou afficherLieux
introuvable dans app.js
L'exercice 3 de la semaine 11 n'est pas
terminé.
Reprenez ses étapes 4 et 5, puis
revenez ici.
tousLesLieux.length répond 0La ligne tousLesLieux =
donnees; manque dans le .then, ou
elle est après un return.
Placez-la juste avant
afficherLieux(tousLesLieux);
## .
Console : Failed to fetchLa page est ouverte par un double-clic
## (file://).
Fermez-la et rouvrez-la avec Open with
## Live Server.
Votre exercice 1 ou 2 n'est pas terminéIl manque le code à copier.Demandez au prof le corrigé de
l'exercice, puis adaptez-le comme aux
étapes 4, 6 et 7.
La nouvelle carte est vide ou affiche
undefined
La fiche ajoutée n'a pas toutes vos
étiquettes.
Reprenez la liste de etiquettes.md,
et ajoutez celles qui manquent avec
une valeur par défaut.
Avec l’IA
Pour adapter la recherche de l'étape 4, vous pouvez demander à l'IA, en collant ensuite tout votre
app.js :
Rends la fonction appliquerFiltres de ce fichier app.js pour qu'elle cherche
page 4

M291 · Fiche d’atelier · Semaine 12 · Exercice 3 — Dans votre projet
dans mes étiquettes (écrivez ici vos une ou deux étiquettes) au lieu de nom
et quartier. Garde les noms tousLesLieux, afficherLieux et champRecherche.
Ne change rien d'autre dans le fichier. Sans bibliothèque.
Rends le fichier app.js complet.
Relisez avant de coller : seules les lignes de appliquerFiltres changent. Pour les règles du
formulaire, c'est votre brief qui décide, pas l'IA.
Pour les rapides
Parcours avancé : mêmes étapes, puis un ou plusieurs de ces points. Ils ne sont pas notés en plus.
•Un filtre en plus. Si vos fiches ont un vrai/faux utile à votre persona, ajoutez un bouton comme «
Ouvert maintenant » à l'exercice 1, étapes 7 et 8.
•Recherche sans accents. Reprenez la fonction simplifier des rapides de l'exercice 1.
•Le test du <b>. Proposez une fiche dont le nom est <b>Gras</b>. Notez ce que montre la carte,
puis expliquez pourquoi avec la section « textContent ou innerHTML » du support approfondi.
•Le curseur sur le champ fautif, comme dans les rapides de l'exercice 2.
page 5