

M291 · Fiche d’atelier · Semaine 12 · Exercice 2 — Proposer un lieu
## F I C H E   ·   S 1 2   2   P R O P O S E R   U N   L I E U
Semaine 12 · Exercice 2 — Proposer un lieu
Module ICT 291 · Développer des interfaces utilisateurs (UI)
Durée : 40 minutes · seul · parcours essentiel et avancé
Où sont les fichiers : dans le pack, dossier 02-exercices/s12/2-proposer-un-lieu/depart/
## Mandat
Les visiteurs de Phare connaissent des lieux calmes que la liste n'a pas. Votre mission : ajouter un
formulaire « Proposer un lieu » qui ne recharge pas la page, qui dit en clair ce qui manque, et qui
ajoute la nouvelle carte en tête de liste.
## Pourquoi
Un formulaire qui se vide en rechargeant la page fait tout recommencer à la personne. La note 3
demande un formulaire validé, avec ses erreurs dans une zone #erreurs et sans alert. Vous le
construisez ici sur Phare, puis dans votre projet à l'exercice 3.
Ce que vous saurez faire
•Voir ce que fait le navigateur quand on envoie un formulaire, puis l'en empêcher.
•Lire les valeurs des champs avec FormData.
•Écrire deux règles et afficher leurs erreurs dans la page.
•Ajouter une fiche à la liste et l'afficher.
Les mots
•Formulaire : la balise <form> et les champs qu'elle contient. Le bouton type="submit" l'envoie.
•submit : l'événement « le formulaire est envoyé ». Il arrive sur le <form>, que l'on clique sur le
bouton ou que l'on appuie sur Entrée dans un champ.
•Comportement par défaut : ce que le navigateur fait tout seul. Pour un formulaire : recharger la
page en mettant les valeurs dans l'adresse.
•preventDefault() : l'instruction qui dit au navigateur « ne fais pas ton comportement par défaut
## ».
•FormData : l'outil qui lit d'un coup toutes les valeurs d'un formulaire. Il retrouve chaque champ par
son attribut name.
•Validation : vérifier une valeur avant de l'accepter. Ici, par des règles que vous écrivez.
page 1

M291 · Fiche d’atelier · Semaine 12 · Exercice 2 — Proposer un lieu
•#erreurs : le paragraphe id="erreurs" où s'affichent les erreurs, dans la page, à côté du
formulaire.
•Console : l'onglet des outils du navigateur (touche F12) où s'affichent les messages de
console.log et les erreurs.
Fichiers fournis
Dans le dossier depart/ de cet exercice, la même page Phare qu'à l'exercice 1, sans la recherche :
•index.html : avec un commentaire qui marque où ajouter le formulaire.
•style.css : les styles, déjà prêts, y compris ceux du formulaire et de #erreurs.
•lieux.js : les 30 fiches, dans la variable tousLesLieux.
•app.js : la fonction afficherLieux(liste). C'est ici que vous écrivez.
La page s'ouvre par un double-clic.
## Étapes
## 1. Ouvrir Phare
Dans le Finder ou l'Explorateur, copiez le dossier depart/ sur votre bureau et renommez-le s12-
formulaire. Glissez-le sur l'icône de VS Code, puis double-cliquez sur index.html.
C'est réussi si : la page Phare s'ouvre, la première carte est « Café de la Gare ».
- Ajouter le formulaire et l'envoyer
Dans index.html, remplacez la ligne <!-- Exercice 2 : le formulaire viendra ici --> par :
<form id="proposer">
<h2>Proposer un lieu</h2>
<label for="champ-nom">Nom du lieu</label>
<input type="text" id="champ-nom" name="nom">
<label for="champ-quartier">Quartier</label>
<input type="text" id="champ-quartier" name="quartier">
<p id="erreurs" aria-live="polite"></p>
<button type="submit">Proposer</button>
## </form>
Enregistrez, rechargez. Tapez Test dans « Nom du lieu », puis cliquez sur « Proposer ». Regardez la
fin de l'adresse, en haut du navigateur.
C'est réussi si : la page se recharge, le champ est de nouveau vide, et l'adresse se termine par ?
nom=Test&quartier=. C'est le comportement par défaut : le navigateur a envoyé le formulaire en
mettant chaque name et sa valeur dans l'adresse.
page 2

M291 · Fiche d’atelier · Semaine 12 · Exercice 2 — Proposer un lieu
- Garder la page
Dans app.js, sous la ligne // ----- Votre code de la semaine 12 commence ici -----, ajoutez :
const formulaire = document.getElementById("proposer");
formulaire.addEventListener("submit", function (event) {
event.preventDefault();
console.log("Envoi reçu, la page reste");
## });
event est l'événement lui-même : le navigateur le donne à la fonction. Enregistrez, rechargez, ouvrez
la console (F12, onglet Console). Tapez Test, puis appuyez sur Entrée dans le champ.
C'est réussi si : Test reste dans le champ, l'adresse ne change pas, et la console affiche « Envoi reçu,
la page reste ». Entrée envoie le formulaire, comme le bouton.
- Lire les valeurs
Dans app.js, remplacez la ligne console.log("Envoi reçu, la page reste"); par :
const donnees = new FormData(formulaire);
const nom = donnees.get("nom").trim();
const quartier = donnees.get("quartier").trim();
console.log(nom, quartier);
donnees.get("nom") cherche le champ dont le name est nom. trim() enlève les espaces au début et à
la fin. Enregistrez, rechargez. Tapez Pavillon du lac et Vidy, puis « Proposer ».
C'est réussi si : la console affiche Pavillon du lac Vidy.
- Première règle, et son message
Dans app.js, remplacez la ligne console.log(nom, quartier); par :
const erreurs = [];
if (nom.length < 2) {
erreurs.push("Le nom doit avoir au moins 2 caractères.");
## }
const zoneErreurs = document.getElementById("erreurs");
if (erreurs.length > 0) {
zoneErreurs.textContent = "Erreur : " + erreurs.join(" ");
return;
## }
zoneErreurs.textContent = "";
erreurs est une liste, vide au départ. Chaque règle qui n'est pas respectée y ajoute une phrase avec
push. S'il y a au moins une phrase, on l'écrit dans #erreurs, et return arrête la fonction : rien n'est
ajouté. Enregistrez, rechargez. Tapez seulement A dans le nom, puis « Proposer ».
page 3

M291 · Fiche d’atelier · Semaine 12 · Exercice 2 — Proposer un lieu
C'est réussi si : sous les champs, en rouge, s'affiche « Erreur : Le nom doit avoir au moins 2
caractères. ». Le mot « Erreur » est écrit : la couleur seule ne suffit pas, comme en semaine 8.
- Deuxième règle
Dans app.js, juste sous l'accolade } qui ferme le premier if, ajoutez :
if (quartier === "") {
erreurs.push("Indiquez le quartier.");
## }
Enregistrez, rechargez. Laissez les deux champs vides, puis « Proposer ».
C'est réussi si : #erreurs affiche les deux phrases à la suite : « Erreur : Le nom doit avoir au moins 2
caractères. Indiquez le quartier. ». Un nom de 2 caractères ou plus, avec un quartier, fait disparaître le
message.
- Ajouter la carte
Dans app.js, juste sous la ligne zoneErreurs.textContent = "";, ajoutez :
tousLesLieux.unshift({
id: tousLesLieux.length + 1,
nom: nom,
quartier: quartier,
ouvert: true,
bruit: 3,
resume: "Proposé par un visiteur, à vérifier.",
horaire: "À confirmer"
## });
afficherLieux(tousLesLieux);
formulaire.reset();
unshift ajoute la fiche au début de la liste, avec les mêmes étiquettes que les 30 autres.
afficherLieux remontre toute la liste. reset() vide les champs. Enregistrez, rechargez. Proposez
Pavillon du lac, quartier Vidy.
C'est réussi si : une carte « Pavillon du lac » apparaît en premier, les champs sont vides, et #erreurs
aussi. Rechargez la page : la carte a disparu. C'est normal, voir « Si ça bloque ».
Réussi si
•Envoyer le formulaire ne recharge pas la page et ne change pas l'adresse.
•Les deux champs vides affichent deux phrases dans #erreurs, précédées du mot « Erreur ».
•Aucune fenêtre alert ne s'ouvre.
•Une proposition correcte apparaît en première carte, et les champs se vident.
•La console n'affiche aucune erreur en rouge.
page 4

M291 · Fiche d’atelier · Semaine 12 · Exercice 2 — Proposer un lieu
Si ça bloque
Ce que vous voyezCe qui se passeCe que vous faites
La page se recharge encore à l'étape 3L'écouteur n'a pas été posé : souvent
l'id du formulaire et celui de
getElementById ne sont pas pareils.
La console montre alors une erreur en
rouge dès l'ouverture de la page.
Comparez id="proposer" et
getElementById("proposer").
Console : Cannot read
properties of null (reading
## 'trim')
donnees.get("nom") n'a rien
trouvé : il manque name="nom" sur le
champ, ou il est écrit autrement.
Ajoutez name="nom" et
name="quartier", écrits comme
dans donnees.get. L'id ne suffit pas
: FormData lit le name.
Une bulle du navigateur s'affiche, «
Veuillez renseigner ce champ »
Un attribut required a été ajouté,
souvent par une IA. Le navigateur
bloque l'envoi avant votre code, et vos
messages ne s'affichent jamais.
Pour cet exercice, enlevez required :
ce sont vos règles qui décident, et elles
parlent dans #erreurs.
La carte ajoutée disparaît au
rechargement
Le navigateur garde la fiche en
mémoire, pas dans lieux.js ni dans
data.json. Il n'y a pas de serveur
pour l'enregistrer.
Rien à corriger. Dans votre projet,
écrivez-le dans le README (exercice
## 3).
Le message reste affiché après une
proposition correcte
La ligne
zoneErreurs.textContent =
""; manque.
Ajoutez-la juste avant
tousLesLieux.unshift.
Avec l’IA
Demandez à une IA « un formulaire avec validation » : elle ajoute souvent required sur chaque
champ, un alert("Formulaire envoyé !"), ou une bibliothèque de validation à installer. Rien de cela
ne répond à la note 3 : les erreurs doivent s'afficher dans #erreurs, en phrases que la personne
comprend. Si vous utilisez l'IA, demandez-lui une règle précise (« le nom a au moins 2 caractères »),
et vérifiez qu'elle ne touche ni au HTML ni à afficherLieux.
Pour les rapides
Parcours avancé : mêmes étapes, puis un ou plusieurs de ces points. Ils ne sont pas notés en plus.
•Le curseur sur le champ fautif. Quand le nom est trop court, ajoutez
document.getElementById("champ-nom").focus(); juste avant return. La personne au clavier
n'a pas à chercher où corriger.
•Un troisième champ. Ajoutez un champ « Bruit, de 1 à 5 » (name="bruit", type="number",
min="1", max="5"). Lisez-le avec Number(donnees.get("bruit")), ajoutez une règle « entre 1 et
5 », et mettez la valeur dans la fiche à la place de 3.
•Pas de doublon. Ajoutez une règle qui refuse un nom déjà présent :
tousLesLieux.some(function (lieu) { return lieu.nom.toLowerCase() ===
nom.toLowerCase(); }) vaut true si une fiche porte déjà ce nom.
page 5

M291 · Fiche d’atelier · Semaine 12 · Exercice 2 — Proposer un lieu
•Une expérience. Proposez le nom <b>Gras</b>. La carte affiche les balises telles quelles, sans
mettre en gras : afficherLieux utilise textContent, qui écrit du texte et ne lit jamais de HTML. Le
support approfondi explique pourquoi c'est une bonne chose.
page 6