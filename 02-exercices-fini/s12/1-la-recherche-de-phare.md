

M291 · Fiche d’atelier · Semaine 12 · Exercice 1 — La recherche de Phare
## F I C H E   ·   S 1 2   1   L A   R E C H E R C H E   D E   P H A R E
Semaine 12 · Exercice 1 — La recherche de
## Phare
Module ICT 291 · Développer des interfaces utilisateurs (UI)
Durée : 35 minutes · seul · parcours essentiel et avancé
Où sont les fichiers : dans le pack, dossier 02-exercices/s12/1-la-recherche-de-phare/depart/
## Mandat
Phare affiche 30 lieux calmes. Personne ne les lit tous : on cherche « Malley » parce qu'on y habite, et
on veut seulement ce qui est ouvert. Votre mission : ajouter à Phare un champ qui resserre la liste à
chaque lettre tapée, un message quand rien ne correspond, et un bouton « Ouvert maintenant ».
## Pourquoi
C'est la même recherche que celle de votre projet, sur une page qui marche déjà. Vous la construisez
ici une fois, dans l'ordre, puis vous la recopiez chez vous à l'exercice 3. La note 3 demande une
recherche ou un filtre qui fonctionne : vous aurez les deux.
Ce que vous saurez faire
•Poser un écouteur sur un champ, et voir dans la console qu'il réagit à chaque lettre.
•Filtrer une liste de fiches en mémoire, sans recharger la page.
•Montrer un message quand la liste est vide.
•Combiner deux conditions : le texte tapé et « ouvert ».
Les mots
•Événement : quelque chose qui arrive dans la page. Un clic, une lettre tapée, un formulaire
envoyé.
•Écouteur : la ligne addEventListener qui dit « quand cet événement arrive sur cet élément, lance
cette fonction ».
•input : l'événement « le contenu du champ vient de changer ». Il arrive à chaque lettre tapée ou
effacée.
•click : l'événement « on vient de cliquer sur cet élément ». Il arrive aussi quand on appuie sur
Entrée ou Espace sur un bouton.
•Filtrer : garder seulement les fiches qui répondent à une condition. En JavaScript : filter.
page 1

M291 · Fiche d’atelier · Semaine 12 · Exercice 1 — La recherche de Phare
•Console : l'onglet des outils du navigateur (touche F12) où s'affichent les messages de
console.log et les erreurs. Vous l'avez ouverte en semaine 3.
Fichiers fournis
Dans le dossier depart/ de cet exercice :
•index.html : la page Phare, avec un commentaire qui marque où ajouter la recherche.
•style.css : les styles, déjà prêts. Vous n'y touchez pas.
•lieux.js : les 30 fiches de Phare, rangées dans la variable tousLesLieux.
•app.js : la fonction afficherLieux(liste), qui montre une carte par fiche de la liste qu'on lui
donne. C'est ici que vous écrivez.
La page s'ouvre par un double-clic : pas besoin de Live Server dans cet exercice.
## Étapes
## 1. Ouvrir Phare
Dans le Finder ou l'Explorateur, copiez le dossier depart/ sur votre bureau et renommez-le s12-
recherche. Glissez ce dossier sur l'icône de VS Code. Puis double-cliquez sur index.html : la page
s'ouvre dans le navigateur.
C'est réussi si : vous voyez le titre « Phare » et des cartes. La première est « Café de la Gare », la
dernière « Local des scouts de Montoie ».
- Lire ce qui existe
Dans VS Code, ouvrez app.js. Lisez la fonction afficherLieux sans rien changer. Repérez la ligne
qui efface les cartes, la boucle qui fabrique une carte par fiche, et la dernière ligne,
afficherLieux(tousLesLieux);, qui montre les 30 fiches au chargement.
C'est réussi si : vous pouvez dire à votre voisin, en une phrase, ce que fait afficherLieux quand on
lui donne une liste de 3 fiches. (Elle efface tout, puis montre 3 cartes.)
- Ajouter le champ
Dans index.html, remplacez la ligne <!-- Exercice 1 : la recherche viendra ici --> par :
<label for="recherche">Chercher un lieu ou un quartier</label>
<input type="search" id="recherche">
Enregistrez (Cmd+S ou Ctrl+S), puis rechargez la page dans le navigateur (Cmd+R ou F5).
C'est réussi si : le champ apparaît au-dessus des cartes, avec son texte. Un clic sur le texte «
Chercher un lieu... » place le curseur dans le champ. Taper ne change encore rien : c'est normal.
page 2

M291 · Fiche d’atelier · Semaine 12 · Exercice 1 — La recherche de Phare
- Poser l'écouteur
Dans app.js, sous la ligne // ----- Votre code de la semaine 12 commence ici -----, ajoutez :
const champRecherche = document.getElementById("recherche");
champRecherche.addEventListener("input", function () {
console.log(champRecherche.value);
## });
Enregistrez, rechargez la page, puis ouvrez la console : touche F12 (sur Mac : Cmd+Option+I), onglet
Console. Cliquez dans le champ et tapez gare.
C'est réussi si : la console affiche quatre lignes, g, ga, gar, gare. Une ligne par lettre : l'écouteur
répond à chaque changement, sans attendre Entrée.
- Filtrer à chaque lettre
Dans app.js, juste au-dessus de champRecherche.addEventListener, ajoutez cette fonction :
function appliquerFiltres() {
const texte = champRecherche.value.trim().toLowerCase();
const resultats = tousLesLieux.filter(function (lieu) {
return lieu.nom.toLowerCase().includes(texte)
|| lieu.quartier.toLowerCase().includes(texte);
## });
afficherLieux(resultats);
## }
Puis, dans l'écouteur, remplacez la ligne console.log(champRecherche.value); par
appliquerFiltres();. Enregistrez, rechargez.
Lisez la fonction ligne par ligne : trim() enlève les espaces au début et à la fin, toLowerCase() met
tout en minuscules, filter garde les fiches pour lesquelles la condition est vraie, includes vérifie si
le texte se trouve dans le nom, || veut dire « ou ».
C'est réussi si : en tapant gare, il reste 3 cartes (Café de la Gare, Salle d'attente de la gare, Coin
lecture de la Poste, dans le quartier Sous-Gare). GARE en majuscules donne les mêmes 3 cartes. En
effaçant le champ, les 30 cartes reviennent.
- Dire quand il n'y a rien
Dans index.html, juste sous la ligne <input type="search" id="recherche">, ajoutez :
<p id="aucun-resultat" hidden>Aucun lieu ne correspond à votre recherche.</p>
L'attribut hidden cache le paragraphe. Dans app.js, à la fin de la fonction appliquerFiltres, juste
sous afficherLieux(resultats);, ajoutez :
page 3

M291 · Fiche d’atelier · Semaine 12 · Exercice 1 — La recherche de Phare
document.getElementById("aucun-resultat").hidden = resultats.length > 0;
En français : « cache le message s'il y a au moins un résultat ». Enregistrez, rechargez.
C'est réussi si : en tapant xyz, les cartes disparaissent et la phrase « Aucun lieu ne correspond à votre
recherche. » apparaît. En effaçant, la phrase disparaît et les 30 cartes reviennent.
- Le bouton « Ouvert maintenant »
Dans index.html, juste sous la ligne <input type="search" id="recherche">, au-dessus du
paragraphe aucun-resultat, ajoutez :
<button type="button" id="filtre-ouvert" aria-pressed="false">Ouvert maintenant</button>
Dans app.js, sous la ligne const champRecherche = ..., ajoutez :
const boutonOuvert = document.getElementById("filtre-ouvert");
let seulementOuverts = false;
boutonOuvert.addEventListener("click", function () {
seulementOuverts = !seulementOuverts;
boutonOuvert.setAttribute("aria-pressed", seulementOuverts);
appliquerFiltres();
## });
!seulementOuverts veut dire « le contraire » : false devient true, et l'inverse. aria-pressed dit aux
lecteurs d'écran si le bouton est enfoncé, et style.css le colore en bleu quand il l'est. Enregistrez,
rechargez, cliquez deux fois sur le bouton.
C'est réussi si : le bouton passe au bleu, puis redevient blanc. Les cartes, elles, ne changent pas
encore : la fonction ne connaît pas cette condition.
- Combiner les deux conditions
Dans app.js, dans appliquerFiltres, remplacez tout le bloc const resultats = ... }); par :
const resultats = tousLesLieux.filter(function (lieu) {
const texteOk = lieu.nom.toLowerCase().includes(texte)
|| lieu.quartier.toLowerCase().includes(texte);
const ouvertOk = seulementOuverts === false || lieu.ouvert === true;
return texteOk && ouvertOk;
## });
&& veut dire « et » : une fiche reste si le texte correspond et si elle passe le filtre « ouvert ». Quand le
bouton n'est pas enfoncé, ouvertOk est toujours vrai. Enregistrez, rechargez.
C'est réussi si : un clic sur « Ouvert maintenant » ne garde que les cartes marquées « Ouvert » (19
sur 30). Tapez ensuite malley : il en reste 2. Un second clic sur le bouton fait revenir la troisième, «
Salle informatique du Centre de formation », marquée « Fermé ».
page 4

M291 · Fiche d’atelier · Semaine 12 · Exercice 1 — La recherche de Phare
Réussi si
•Chaque lettre tapée resserre la liste, sans appuyer sur Entrée et sans recharger la page.
•gare et GARE donnent les mêmes 3 cartes. Un champ vide montre les 30.
•xyz affiche « Aucun lieu ne correspond à votre recherche. ».
•« Ouvert maintenant » garde 19 cartes. Avec malley, il en reste 2.
•La console n'affiche aucune erreur en rouge.
Si ça bloque
Ce que vous voyezCe qui se passeCe que vous faites
Console : Cannot read
properties of null (reading
'addEventListener')
getElementById n'a pas trouvé
l'élément : l'id du HTML et celui du
JavaScript ne sont pas écrits pareil.
Comparez lettre par lettre
id="recherche" et
getElementById("recherche").
Même chose pour filtre-ouvert.
Rien ne s'affiche dans la console à
l'étape 4
La page n'a pas été rechargée après
l'enregistrement, ou le fichier n'est pas
enregistré (un rond blanc sur l'onglet
dans VS Code).
Cmd+S, puis Cmd+R dans le
navigateur.
ecole ne trouve pas « École »toLowerCase ne retire pas les
accents : « é » n'est pas « e ».
C'est normal à ce niveau. Tapez
école, ou faites le premier point de «
Pour les rapides ».
Console : appliquerFiltres is
not defined
Le nom de la fonction et celui de l'appel
ne sont pas écrits pareil.
Vérifiez les majuscules :
appliquerFiltres, avec un F
majuscule, aux deux endroits.
Les cartes ne reviennent pas quand on
efface
La ligne
afficherLieux(resultats);
manque, ou elle est hors de la fonction.
Elle doit être dans
appliquerFiltres, avant l'accolade
} qui ferme la fonction.
Avec l’IA
Une IA à qui vous demandez « ajoute une recherche » réécrit souvent toute la page : un fetch à
chaque lettre, une bibliothèque externe, ou un code qui cache les cartes une par une au lieu d'utiliser
afficherLieux. Rien de cela n'est nécessaire ici : les 30 fiches sont déjà en mémoire, et la fonction
d'affichage existe. Si vous lui demandez de l'aide, collez votre app.js et demandez-lui d'expliquer une
ligne, pas de la réécrire. Le prompt demander-explication-code.pdf de votre pack sert à cela.
Pour les rapides
Parcours avancé : mêmes étapes, puis un ou plusieurs de ces points. Ils ne sont pas notés en plus.
•Chercher sans les accents. Pour que ecole trouve « École », ajoutez au-dessus de
appliquerFiltres une fonction qui retire les accents, et utilisez-la à la place de toLowerCase(),
sur le texte tapé comme sur le nom et le quartier :
function simplifier(texte) {
page 5

M291 · Fiche d’atelier · Semaine 12 · Exercice 1 — La recherche de Phare
return texte.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
## }
normalize("NFD") sépare chaque lettre de son accent, puis replace efface les accents. Vérifiez :
ecole trouve « Salle 204 », dans le quartier École.
•Un compteur. Sous le bouton, ajoutez <p id="compteur" aria-live="polite"></p>. À la fin de
appliquerFiltres, écrivez dedans "Lieux affichés : " + resultats.length + " sur " +
tousLesLieux.length. aria-live="polite" fait lire le nouveau nombre par un lecteur d'écran,
sans couper ce qu'il était en train de dire.
•Un bouton « Effacer ». Un bouton qui vide le champ (champRecherche.value = ""), remet le
filtre « ouvert » à false, met à jour aria-pressed, puis appelle appliquerFiltres().
•Une question à se poser. Avec 30 fiches, filtrer à chaque lettre prend moins d'une milliseconde.
Avec 30 000, ce serait différent : attendre que la personne ait fini de taper s'appelle le debounce,
et c'est l'exercice 3 de la semaine 13.
page 6