

M291 · Fiche d’atelier · Semaine 13 · Exercice 2 — Dans votre projet
## F I C H E   ·   S 1 3   2   D A N S   V O T R E   P R O J E T
Semaine 13 · Exercice 2 — Dans votre
projet
Module ICT 291 · Développer des interfaces utilisateurs (UI)
Durée : période 2, 45 minutes · seul, avec votre brief · parcours essentiel et avancé
Où sont les fichiers : dans votre dépôt m291-prenom. Pas de dossier de départ : vous reprenez votre code de la
semaine 12 et vos règles de l'exercice 1.
## Mandat
Votre application affiche ses cartes, cherche et accepte un formulaire. Elle ne bouge pas encore, ou
elle bouge sans raison. Votre mission : choisir trois mouvements qui aident la personne, les écrire, les
couper quand l'appareil demande moins de mouvement, et les noter dans votre README. Un commit,
visible sur GitHub.
## Pourquoi
Le cahier des charges de la note 3 demande au moins trois micro-interactions, et la grille du projet les
compte. À l'entretien, la fiche d'architecture a une partie « 3 micro-interactions » : vous y direz ce que
chacune apprend à la personne. Ce que vous écrivez aujourd'hui sera noté, pas refait.
Ce que vous saurez faire
•Choisir trois mouvements utiles dans votre propre application, et dire ce que chacun apprend à la
personne.
•Adapter les règles de l'exercice 1 à vos noms de classes et à votre palette.
•Couper vos mouvements avec prefers-reduced-motion, et le vérifier.
•Enregistrer une version nommée sur GitHub.
Les mots
•Micro-interaction : un petit mouvement qui répond à ce que la personne fait. Vous en avez écrit
deux à l'exercice 1.
•prefers-reduced-motion : la question que la page pose au système : « la personne a-t-elle
demandé de réduire les animations ? ». Vous l'avez testée à l'exercice 1.
•Classe : le nom donné à un élément avec class="..." dans le HTML, et repris en CSS avec un
point : class="carte" devient .carte.
•Live Server : l'extension de VS Code qui ouvre votre page à une adresse http://127.0.0.1,
nécessaire pour fetch (semaine 11).
page 1

M291 · Fiche d’atelier · Semaine 13 · Exercice 2 — Dans votre projet
•Commit : une version nommée de votre projet, comme « Nommer la version actuelle » dans
l'historique de Google Docs. Synchroniser : l'envoyer sur GitHub.
•README : le fichier README.md à la racine du dépôt, que GitHub affiche sous la liste des fichiers.
Fichiers fournis
Aucun nouveau fichier. Gardez ouverts, à côté de votre projet :
•votre style.css de l'exercice 1 (dossier s13-mouvement) ;
•votre brief, section « Contenu de chaque écran ».
## Étapes
- Ouvrir votre projet
Dans VS Code, ouvrez le dossier de votre dépôt m291-prenom. Clic droit sur index.html, puis Open
with Live Server.
C'est réussi si : vos cartes s'affichent, la recherche et le formulaire de la semaine 12 marchent, et
l'adresse commence par http://127.0.0.1.
- Noter vos trois mouvements avant de les écrire
Dans README.md, ajoutez à la fin :
## ## Micro-interactions
- Les boutons changent de couleur en douceur au survol et au clic. Ils disent : « ceci se
clique, je vous ai entendu ».
- Les cartes apparaissent en fondu, au chargement et à chaque recherche. Elles disent : « la
liste a changé ».
- ... (votre troisième, choisi à l'étape 5). Il dit : « ... ».
C'est réussi si : chaque ligne nomme un élément de votre page et ce que son mouvement dit à la
personne. Si vous ne trouvez pas quoi écrire après « Il dit », ce mouvement n'est pas utile :
choisissez-en un autre.
- Les boutons
Dans votre fichier CSS (souvent css/style.css), tout à la fin, ajoutez :
button {
transition: background-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
## }
button:hover {
box-shadow: 0 0 0 4px #bfd0f7;
## }
page 2

M291 · Fiche d’atelier · Semaine 13 · Exercice 2 — Dans votre projet
Remplacez #bfd0f7 par une couleur claire de votre palette, proche de celle de vos boutons.
Enregistrez : Live Server recharge la page tout seul.
C'est réussi si : un halo apparaît en douceur autour de vos boutons au survol, et un bouton qui change
de couleur au clic (le bouton de recherche, un filtre) glisse d'une couleur à l'autre.
- Les cartes en fondu
Dans votre fichier CSS, sous la règle button:hover, ajoutez :
@keyframes apparaitre {
from {
opacity: 0;
transform: translateY(6px);
## }
to {
opacity: 1;
transform: none;
## }
## }
## .carte {
animation: apparaitre 0.25s ease-out;
## }
Si vos cartes ont une autre classe, par exemple class="fiche", écrivez .fiche au lieu de .carte.
Vous la trouvez dans votre JavaScript, dans le texte qui fabrique une carte. Enregistrez.
C'est réussi si : au chargement, vos cartes apparaissent en fondu. Tapez un mot dans votre recherche
: les cartes restantes réapparaissent en fondu.
- Votre troisième mouvement
Dans votre fichier CSS, sous la règle de l'étape 4, ajoutez une de ces règles, celle qui correspond à
votre page :
Votre page a...La règleCe que le mouvement dit
la zone #erreurs du formulaire
## (semaine 12)
## #erreurs:not(:empty)
{ animation: apparaitre
0.25s ease-out; }
« Regardez ici : il y a quelque chose à
corriger. »
le message #aucun-resultat de la
recherche
#aucun-resultat { animation:
apparaitre 0.25s ease-out; }
« La recherche a répondu, même si elle
n'a rien trouvé. »
des liens de navigation
nav a { transition: color
0.2s ease; } puis nav a:hover
{ color: ...; }, avec une couleur de
votre palette
« Ce lien vous emmène ailleurs. »
:not(:empty) veut dire « quand la zone n'est pas vide » : le fondu se joue quand la première erreur
s'affiche. Puis, dans README.md, complétez la troisième ligne de l'étape 2. Enregistrez les deux
fichiers.
page 3

M291 · Fiche d’atelier · Semaine 13 · Exercice 2 — Dans votre projet
C'est réussi si : vous voyez le troisième mouvement en le provoquant. Par exemple, envoyez le
formulaire vide : l'erreur apparaît en fondu. La troisième ligne du README est complète.
- Couper les mouvements à la demande
Dans votre fichier CSS, tout à la fin, ajoutez le bloc de l'exercice 1, avec vos trois éléments :
@media (prefers-reduced-motion: reduce) {
button {
transition: none;
## }
## .carte {
animation: none;
## }
## #erreurs:not(:empty) {
animation: none;
## }
## }
Remplacez .carte et #erreurs:not(:empty) par les sélecteurs de vos étapes 4 et 5. Pour des liens,
écrivez nav a { transition: none; }. Le bloc doit rester sous les règles qu'il coupe. Enregistrez.
C'est réussi si : rien ne change à l'écran pour l'instant. L'étape 7 le vérifie.
- Vérifier avec l'émulation
Dans Chrome ou Edge, ouvrez les outils de développement (F12), puis Cmd+Shift+P sur Mac ou
Ctrl+Shift+P sur Windows. Tapez rendering, choisissez Show Rendering, puis réglez « Emulate
CSS media feature prefers-reduced-motion » sur prefers-reduced-motion: reduce. Rechargez,
outils ouverts, puis provoquez vos trois mouvements.
C'est réussi si : aucun des trois ne bouge, et tout le reste marche : cartes, recherche, formulaire.
Remettez ensuite « No emulation ».
- Commit et synchronisation
Dans VS Code, cliquez sur l'icône Contrôle de code source dans la barre de gauche. Message :
Ajoute trois micro-interactions et respecte prefers-reduced-motion. Cliquez sur « Valider »,
puis sur « Synchroniser les modifications ».
C'est réussi si : sur la page GitHub de votre dépôt, ce message apparaît à côté de votre fichier CSS et
de README.md, et la partie « Micro-interactions » se lit sous la liste des fichiers. Une ou deux minutes
plus tard, votre adresse GitHub Pages montre le fondu des cartes.
Réussi si
•Trois mouvements sont dans votre page, et chacun a sa ligne « Il dit » dans le README.
page 4

M291 · Fiche d’atelier · Semaine 13 · Exercice 2 — Dans votre projet
•Aucun mouvement ne se répète sans fin, et aucun ne se trouve sur un élément qui ne se clique
pas, sauf l'apparition d'un contenu.
•Avec prefers-reduced-motion: reduce, les trois sont coupés, et l'application marche toujours.
•Le commit est visible sur GitHub, et GitHub Pages montre les mouvements.
Si ça bloque
Ce que vous voyezCe qui se passeCe que vous faites
Les cartes ne font pas de fonduLa classe dans le CSS n'est pas celle
de vos cartes.
Clic droit sur une carte, Inspecter : la
classe s'affiche dans le HTML,
class="...". Recopiez-la avec un point
devant.
Le fondu des erreurs se joue au
chargement, sans erreur
Votre <p id="erreurs"> contient
un espace ou un retour à la ligne : il
n'est pas vide pour le CSS.
Écrivez <p id="erreurs"></p>,
sans rien entre les deux balises.
Avec l'émulation, un élément bouge
encore
Son sélecteur dans le bloc @media
n'est pas écrit comme celui de la règle,
ou le bloc est au-dessus.
Recopiez le sélecteur exact, et gardez
le bloc @media tout à la fin du fichier.
Live Server ne recharge pasLe fichier n'est pas enregistré (un rond
blanc sur l'onglet).
Cmd+S ou Ctrl+S.
« Synchroniser » ne s'affiche pasLe commit n'a pas été validé, ou il n'y a
rien de nouveau.
Vérifiez que le message est écrit, puis
cliquez sur « Valider » d'abord.
Avec l’IA
Vous pouvez demander à une IA des idées de mouvements pour votre page. Donnez-lui le contexte
et une contrainte claire :
## NOTE
Voici le brief de mon application (collé ci-dessous) et mon fichier CSS. Propose-moi trois micro-interactions
en CSS seul, sans bibliothèque. Pour chacune, dis en une phrase ce qu'elle apprend à la personne. Ajoute
un bloc @media (prefers-reduced-motion: reduce) qui les coupe. N'anime que opacity, transform,
les couleurs ou l'ombre.
Puis faites le test « enlevez le mouvement » sur chaque proposition, et gardez celles qui passent.
Notez le prompt et ce que vous avez corrigé dans votre journal IA.
Pour les rapides
Parcours avancé : mêmes étapes, puis un ou plusieurs de ces points. Ils ne sont pas notés en plus.
•Pas de survol sur un écran tactile. Sur un téléphone, il n'y a pas de souris : un :hover peut
rester collé après un toucher. Entourez votre règle button:hover { ... } d'un bloc @media
(hover: hover) { ... } : elle ne vaut plus que pour les appareils qui savent survoler. Vérifiez en
mode téléphone des outils de développement (Cmd+Shift+M ou Ctrl+Shift+M) : le halo n'apparaît
plus au toucher.
page 5

M291 · Fiche d’atelier · Semaine 13 · Exercice 2 — Dans votre projet
•Le test avec quelqu'un. Montrez votre page à votre voisin, sans rien dire. Demandez-lui ce que
dit chacun des trois mouvements. S'il ne trouve pas, réécrivez la ligne du README, ou changez
de mouvement.
•Préparer l'entretien. Dans la fiche d'architecture de la note 3, partie « 3 micro-interactions »,
recopiez vos trois lignes du README. Ajoutez, pour une d'elles, la phrase que vous direz si on
vous demande pourquoi le bloc prefers-reduced-motion existe.
page 6