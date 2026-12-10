

M291 · Fiche d’atelier · Semaine 13 · Exercice 3 — Les suggestions au clavier
## F I C H E   ·   S 1 3   3   L E S   S U G G E S T I O N S   A U   C L A V I E R
Semaine 13 · Exercice 3 — Les suggestions
au clavier
Module ICT 291 · Développer des interfaces utilisateurs (UI)
Durée : 40 minutes · seul · parcours avancé, pour qui a fini l'exercice 2
Où sont les fichiers : dans le pack, dossier 02-exercices/s13/3-les-suggestions-au-clavier/depart/
## Mandat
La recherche de Phare répond à chaque lettre. Deux choses manquent encore. Elle relance tout à
chaque touche, même quand la personne tape vite. Et elle ne propose rien : il faut taper le nom en
entier. Votre mission : attendre que la personne ait fini de taper avant de chercher, puis afficher sous
le champ une liste de cinq suggestions au plus, qu'on parcourt avec les flèches, qu'on choisit avec
Entrée et qu'on ferme avec Échap.
## Pourquoi
Avec 30 fiches, chercher à chaque lettre ne coûte rien. Avec 30 000 fiches, ou une recherche qui
interroge un serveur, chaque lettre devient une demande de trop. Attendre la fin de la frappe se fait en
quatre lignes, et c'est cette semaine qu'on l'apprend. La liste de suggestions, elle, doit se piloter au
clavier et être annoncée par un lecteur d'écran : c'est ce qui la distingue d'une liste qui marche
seulement à la souris.
Ce que vous saurez faire
•Compter dans la console combien de fois une fonction est lancée.
•Lancer une fonction plus tard avec setTimeout, et annuler ce lancement avec clearTimeout.
•Construire une liste de suggestions accessible avec les attributs ARIA d'une combobox.
•Réagir aux touches flèche bas, flèche haut, Entrée et Échap.
Les mots
•setTimeout(fonction, délai) : demande au navigateur de lancer une fonction plus tard, après
un délai en millisecondes (200 millisecondes = un cinquième de seconde). Il renvoie un numéro,
qui permet d'annuler la demande.
•clearTimeout(numéro) : annule une demande faite avec setTimeout, si elle n'a pas encore eu
lieu.
page 1

M291 · Fiche d’atelier · Semaine 13 · Exercice 3 — Les suggestions au clavier
•Debounce (anti-rebond) : attendre que la personne arrête de taper pendant un court instant avant
de lancer la recherche. Chaque nouvelle lettre annule l'attente précédente et en recommence
une.
•Combobox : un champ de texte accompagné d'une liste de choix qui s'ouvre sous lui. Le mot
vient des règles ARIA, les attributs qui décrivent une interface aux lecteurs d'écran.
•keydown : l'événement « une touche vient d'être enfoncée ». event.key dit laquelle : "ArrowDown",
"ArrowUp", "Enter", "Escape".
•Suggestion active : celle que les flèches ont choisie. Le curseur reste dans le champ : on peut
toujours taper.
Fichiers fournis
Dans le dossier depart/ de cet exercice :
•index.html : la page Phare de la fin de la semaine 12, avec la recherche et le bouton « Ouvert
maintenant ».
•style.css : les styles, déjà prêts, y compris ceux de la liste de suggestions. Vous n'y touchez
pas.
•lieux.js : les 30 fiches de Phare, dans la variable tousLesLieux. Chaque fiche a un numéro, id.
•app.js : l'affichage des cartes et la recherche de la semaine 12. À la fin, une ligne marque où
vous écrivez.
La page s'ouvre par un double-clic : pas besoin de Live Server dans cet exercice.
## Étapes
## 1. Ouvrir Phare
Dans le Finder ou l'Explorateur, copiez le dossier depart/ sur votre bureau et renommez-le s13-
suggestions. Glissez ce dossier sur l'icône de VS Code. Puis double-cliquez sur index.html : la page
s'ouvre dans le navigateur.
C'est réussi si : vous voyez Phare, le champ « Chercher un lieu ou un quartier » et le bouton « Ouvert
maintenant ». Taper gare laisse 3 cartes.
- Compter les recherches
Dans app.js, juste sous la ligne function appliquerFiltres() {, ajoutez :
console.log("Recherche lancée :", champRecherche.value);
page 2

M291 · Fiche d’atelier · Semaine 13 · Exercice 3 — Les suggestions au clavier
Enregistrez, rechargez la page, puis ouvrez la console : touche F12 (sur Mac : Cmd+Option+I), onglet
Console. Cliquez dans le champ et tapez hall, aussi vite que vous pouvez.
C'est réussi si : la console affiche quatre lignes, de Recherche lancée : h à Recherche lancée :
hall. Quatre recherches pour un seul mot : trois sont inutiles.
- Attendre la fin de la frappe
Dans app.js, remplacez le bloc de la semaine 12, juste au-dessus de la ligne // ----- Exercice
## 3 : ...,
champRecherche.addEventListener("input", function () {
appliquerFiltres();
## });
par :
let minuteur;
champRecherche.addEventListener("input", function () {
clearTimeout(minuteur);
minuteur = setTimeout(appliquerFiltres, 200);
## });
Lisez dans l'ordre. À chaque lettre, clearTimeout(minuteur) annule la recherche prévue à la lettre
d'avant. Puis setTimeout en prévoit une nouvelle dans 200 millisecondes, et garde son numéro dans
minuteur. Seule la dernière lettre attend jusqu'au bout. appliquerFiltres est écrit sans
parenthèses : on donne la fonction à setTimeout, qui la lancera lui-même. Enregistrez, rechargez,
effacez la console (l'icône    en haut à gauche), tapez hall vite.
C'est réussi si : la console n'affiche qu'une ligne, Recherche lancée : hall, et il reste 3 cartes. Videz
le champ, puis tapez hall lentement, une lettre par seconde : quatre lignes reviennent. L'attente ne
coupe que ce qui va trop vite.
- Ajouter la liste dans la page
Dans index.html, remplacez la ligne <input type="search" id="recherche"> par :
<input type="search" id="recherche" role="combobox" aria-expanded="false" aria-
controls="suggestions" aria-autocomplete="list" autocomplete="off">
<ul id="suggestions" role="listbox" aria-label="Suggestions" hidden></ul>
page 3

M291 · Fiche d’atelier · Semaine 13 · Exercice 3 — Les suggestions au clavier
Chaque attribut dit quelque chose à un lecteur d'écran. role="combobox" : ce champ propose une
liste. aria-controls="suggestions" : la liste, c'est l'élément id="suggestions". aria-expanded : la
liste est ouverte (true) ou fermée (false). aria-autocomplete="list" : les propositions arrivent dans
une liste. autocomplete="off" empêche le navigateur d'ouvrir sa propre liste, avec ce que vous avez
déjà tapé, par-dessus la vôtre. Côté liste, role="listbox" dit « liste de choix », et hidden la cache
pour l'instant. Enregistrez, rechargez.
C'est réussi si : la page a le même aspect qu'avant, et la recherche marche toujours. La liste est là,
vide et cachée.
- Écrire les fonctions de la liste
Dans app.js, tout à la fin, sous la ligne // ----- Exercice 3 : votre code de la semaine 13
commence ici -----, ajoutez :
const listeSuggestions = document.getElementById("suggestions");
let indexActif = -1;
function afficherSuggestions() {
const texte = champRecherche.value.trim().toLowerCase();
listeSuggestions.textContent = "";
indexActif = -1;
champRecherche.removeAttribute("aria-activedescendant");
if (texte === "") {
fermerSuggestions();
return;
## }
const trouves = tousLesLieux.filter(function (lieu) {
return lieu.nom.toLowerCase().includes(texte);
## }).slice(0, 5);
for (const lieu of trouves) {
const option = document.createElement("li");
option.id = "suggestion-" + lieu.id;
option.setAttribute("role", "option");
option.setAttribute("aria-selected", "false");
option.textContent = lieu.nom;
listeSuggestions.append(option);
## }
const ouverte = trouves.length > 0;
listeSuggestions.hidden = !ouverte;
champRecherche.setAttribute("aria-expanded", ouverte);
## }
function fermerSuggestions() {
listeSuggestions.hidden = true;
champRecherche.setAttribute("aria-expanded", "false");
champRecherche.removeAttribute("aria-activedescendant");
indexActif = -1;
## }
page 4

M291 · Fiche d’atelier · Semaine 13 · Exercice 3 — Les suggestions au clavier
afficherSuggestions vide la liste, puis cherche le texte dans le nom des lieux seulement : on
suggère des lieux, pas des quartiers. slice(0, 5) garde les cinq premiers. Chaque suggestion
devient un <li role="option"> avec un id unique, suggestion- suivi du numéro de la fiche. La liste
ne s'ouvre que s'il y a au moins une suggestion. fermerSuggestions cache la liste et remet tout à
zéro. indexActif vaut -1 : aucune suggestion n'est encore active. Enregistrez, rechargez.
C'est réussi si : rien ne change encore à l'écran, et la console n'affiche aucune erreur rouge. Les
fonctions existent, mais personne ne les appelle.
- Appeler la liste après l'attente
Dans app.js, dans l'écouteur input de l'étape 3, remplacez la ligne minuteur =
setTimeout(appliquerFiltres, 200); par :
minuteur = setTimeout(function () {
appliquerFiltres();
afficherSuggestions();
## }, 200);
Après l'attente, on lance maintenant deux fonctions : les cartes, puis les suggestions. Enregistrez,
rechargez.
C'est réussi si : en tapant hall, une liste de 3 noms apparaît sous le champ : Hall du centre sportif,
Hall du cinéma Capitole, Hall de la patinoire. sal donne 5 suggestions, alors qu'il reste 8 cartes. gare
donne 2 suggestions et 3 cartes : la troisième carte vient du quartier Sous-Gare. xyz, ou un champ
vide, ferme la liste.
- Parcourir avec les flèches
Dans app.js, tout à la fin, ajoutez :
function marquerActive() {
const options = listeSuggestions.querySelectorAll("li");
for (const option of options) {
option.setAttribute("aria-selected", "false");
## }
const active = options[indexActif];
active.setAttribute("aria-selected", "true");
champRecherche.setAttribute("aria-activedescendant", active.id);
## }
champRecherche.addEventListener("keydown", function (event) {
if (listeSuggestions.hidden) {
return;
## }
const nombre = listeSuggestions.children.length;
if (event.key === "ArrowDown") {
event.preventDefault();
page 5

M291 · Fiche d’atelier · Semaine 13 · Exercice 3 — Les suggestions au clavier
indexActif = Math.min(indexActif + 1, nombre - 1);
marquerActive();
## }
if (event.key === "ArrowUp") {
event.preventDefault();
indexActif = Math.max(indexActif - 1, 0);
marquerActive();
## }
## });
Quand la liste est fermée, l'écouteur ne fait rien (return). Sinon, flèche bas avance d'une suggestion,
sans dépasser la dernière (Math.min), et flèche haut recule, sans passer avant la première
(Math.max). marquerActive met aria-selected="true" sur la suggestion active, que style.css
colore en bleu. aria-activedescendant donne son id au champ : le lecteur d'écran la lit, alors que le
curseur reste dans le champ. event.preventDefault() empêche la flèche haut de ramener le curseur
au début du texte. Enregistrez, rechargez.
C'est réussi si : vous tapez hall, puis flèche bas. « Hall du centre sportif » passe au bleu. Deux fois
de plus : « Hall de la patinoire », et une quatrième fois ne va pas plus loin. Flèche haut revient à « Hall
du cinéma Capitole ». Vous pouvez encore taper une lettre dans le champ.
- Choisir avec Entrée
Dans app.js, juste au-dessus de champRecherche.addEventListener("keydown", ..., ajoutez :
function choisir(nom) {
champRecherche.value = nom;
appliquerFiltres();
fermerSuggestions();
## }
Puis, dans l'écouteur keydown, juste sous le bloc if (event.key === "ArrowUp") { ... }, ajoutez :
if (event.key === "Enter" && indexActif >= 0) {
event.preventDefault();
choisir(listeSuggestions.children[indexActif].textContent);
## }
choisir écrit le nom dans le champ, filtre les cartes et ferme la liste. Entrée ne choisit que si une
suggestion est active (indexActif >= 0). Enregistrez, rechargez.
C'est réussi si : hall, flèche bas deux fois, Entrée. Le champ contient « Hall du cinéma Capitole », la
liste est fermée, et il reste une seule carte.
- Fermer avec Échap
Dans app.js, dans l'écouteur keydown, juste sous le bloc if (event.key === "Enter" ... ) { ... },
ajoutez :
page 6

M291 · Fiche d’atelier · Semaine 13 · Exercice 3 — Les suggestions au clavier
if (event.key === "Escape") {
event.preventDefault();
fermerSuggestions();
## }
Enregistrez, rechargez.
C'est réussi si : hall, puis Échap. La liste se ferme, le champ garde hall, et les 3 cartes restent. Un
second Échap vide le champ et ramène les 30 cartes : ce n'est pas votre code, c'est le navigateur, qui
le fait pour tout champ type="search".
- Choisir à la souris ou au doigt
Dans app.js, tout à la fin, ajoutez :
listeSuggestions.addEventListener("click", function (event) {
const option = event.target.closest("li");
if (option) {
choisir(option.textContent);
## }
## });
Un seul écouteur, posé sur la liste, suffit pour toutes les suggestions, même celles fabriquées plus
tard. event.target est l'élément touché, et closest("li") remonte jusqu'à la suggestion qui le
contient. Si on touche le bord de la liste, hors d'une suggestion, option est vide et rien ne se passe.
Enregistrez, rechargez.
C'est réussi si : hall, puis un clic sur « Hall de la patinoire ». Le champ le contient, la liste est fermée,
une seule carte reste.
## 11. Ranger
Dans app.js, supprimez la ligne console.log("Recherche lancée :", champRecherche.value); de
l'étape 2. Enregistrez, rechargez.
C'est réussi si : la console reste vide quand vous tapez, et tout ce qui précède marche encore.
Réussi si
•Taper hall vite ne lance qu'une recherche.
•hall ouvre 3 suggestions, sal en ouvre 5 au plus, xyz ou un champ vide ferme la liste.
•Flèche bas et flèche haut déplacent la suggestion active, en bleu, sans sortir du champ.
•Entrée choisit la suggestion active, Échap ferme la liste sans effacer le texte, un clic choisit aussi.
•La console n'affiche aucune erreur en rouge.
page 7

M291 · Fiche d’atelier · Semaine 13 · Exercice 3 — Les suggestions au clavier
Si ça bloque
Ce que vous voyezCe qui se passeCe que vous faites
Console : Cannot read
properties of null (reading
'addEventListener')
getElementById("suggestions"
) n'a pas trouvé la liste : l'étape 4
manque, ou l'id est écrit autrement.
Comparez id="suggestions" et
getElementById("suggestions"
) lettre par lettre.
Les cartes ne filtrent plus du toutÀ l'étape 3, appliquerFiltres a
reçu des parenthèses :
setTimeout(appliquerFiltres(
), 200) lance la fonction tout de
suite, une fois, et donne son résultat à
setTimeout.
## Écrivez
setTimeout(appliquerFiltres,
200), sans parenthèses après le nom.
La liste ne s'ouvre jamaisafficherSuggestions() n'est pas
appelée dans le setTimeout (étape
6), ou une majuscule diffère.
Cherchez afficherSuggestions
avec Cmd+F ou Ctrl+F : le nom doit
apparaître deux fois, écrit pareil.
Console : Cannot read
properties of undefined
(reading 'setAttribute')
marquerActive cherche une
suggestion qui n'existe pas :
indexActif est hors de la liste.
Vérifiez Math.min(indexActif +
1, nombre - 1) et
Math.max(indexActif - 1, 0)
à l'étape 7.
Le navigateur ouvre sa propre liste par-
dessus
autocomplete="off" manque sur
le champ.
Relisez la ligne <input ...> de l'étape
## 4.
Échap vide le champ dès le premier
appui
Le bloc Escape est hors de l'écouteur
keydown, ou
event.preventDefault()
manque.
Le bloc doit être avant l'accolade });
qui ferme l'écouteur.
Avec l’IA
Une IA à qui vous demandez « fais une autocomplétion » propose souvent une bibliothèque externe,
une liste sans aucun attribut ARIA, ou un fetch à chaque lettre. Elle oublie aussi souvent
clearTimeout, et toutes les recherches finissent par partir, juste plus tard. Si vous lui demandez de
l'aide, collez une fonction et demandez-lui de l'expliquer ligne par ligne. Le prompt demander-
explication-code.pdf de votre pack sert à cela.
Pour les rapides
Ces points ne sont pas notés en plus.
•Fermer quand on clique ailleurs. Ajoutez un écouteur click sur document : si
event.target.closest("#suggestions") est vide et que event.target n'est pas
champRecherche, appelez fermerSuggestions().
•Annoncer le nombre de suggestions. Sous la liste, ajoutez <p id="nombre-suggestions"
aria-live="polite"></p>. À la fin de afficherSuggestions, écrivez dedans trouves.length +
" suggestion(s)". Vous connaissez aria-live depuis la semaine 12.
•Une question à se poser. Remplacez 200 par 1000, puis par 20. Qu'est-ce qui gêne dans
chaque cas ? Notez le délai qui vous paraît juste pour la personne qui tape.
page 8