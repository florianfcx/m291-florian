

M291 · Fiche d’atelier · Semaine 13 · Exercice 1 — Le mouvement utile
## F I C H E   ·   S 1 3   1   L E   M O U V E M E N T   U T I L E
Semaine 13 · Exercice 1 — Le mouvement
utile
Module ICT 291 · Développer des interfaces utilisateurs (UI)
Durée : 30 minutes · seul · parcours essentiel et avancé
Où sont les fichiers : dans le pack, dossier 02-exercices/s13/1-le-mouvement-utile/depart/
## Mandat
La semaine dernière, un collègue pressé a ajouté du mouvement à Phare « pour que ça bouge » : le
titre clignote sans arrêt, et les cartes pivotent et grossissent quand la souris passe dessus. Votre
mission : enlever les mouvements qui ne disent rien, en ajouter deux qui aident la personne, et
respecter celles et ceux qui ont demandé moins de mouvement à leur appareil.
## Pourquoi
Le cahier des charges du projet demande au moins trois micro-interactions. Ici, sur une page qui
marche déjà, vous apprenez à trier : garder un mouvement seulement s'il informe. À l'exercice 2, vous
faites le même travail dans votre projet.
Ce que vous saurez faire
•Dire, pour chaque mouvement d'une page, ce qu'il apprend à la personne, ou constater qu'il
n'apprend rien.
•Écrire une transition sur un bouton.
•Écrire une petite animation d'apparition avec @keyframes.
•Couper ces mouvements quand l'appareil demande moins de mouvement, et le vérifier.
Les mots
•Micro-interaction : un petit mouvement qui répond à ce que la personne fait. Un bouton qui
change de couleur au clic, une carte qui apparaît en fondu.
•Transition : le passage en douceur d'un état à un autre, par exemple d'un bouton blanc à un
bouton bleu. Le navigateur calcule tout seul les étapes du milieu.
•Animation et @keyframes : un mouvement dont vous écrivez vous-même les étapes clés, le début
(from) et la fin (to). Une animation peut démarrer sans clic, à l'apparition d'un élément.
•Survol (hover) : l'état d'un élément quand la souris passe dessus. Sur un écran tactile, il n'existe
pas.
page 1

M291 · Fiche d’atelier · Semaine 13 · Exercice 1 — Le mouvement utile
•prefers-reduced-motion : une question que la page pose au système : « la personne a-t-elle
demandé de réduire les animations ? » Certaines personnes ont des vertiges, des nausées ou
des maux de tête devant un mouvement à l'écran, et activent ce réglage.
•Outils de développement : les outils du navigateur qui s'ouvrent avec la touche F12 (sur Mac :
Cmd+Option+I). Vous y avez ouvert la console en semaine 3.
Fichiers fournis
Dans le dossier depart/ de cet exercice :
•index.html : la page Phare de la fin de la semaine 12, avec la recherche et le bouton « Ouvert
maintenant ».
•style.css : les styles de Phare. À la fin, le bloc du collègue pressé, puis une ligne qui marque où
vous écrivez. C'est le seul fichier que vous modifiez.
•lieux.js : les 30 fiches de Phare, dans la variable tousLesLieux.
•app.js : l'affichage des cartes (afficherLieux) et la recherche de la semaine 12. Vous n'y
touchez pas.
La page s'ouvre par un double-clic : pas besoin de Live Server dans cet exercice.
## Étapes
## 1. Ouvrir Phare
Dans le Finder ou l'Explorateur, copiez le dossier depart/ sur votre bureau et renommez-le s13-
mouvement. Glissez ce dossier sur l'icône de VS Code. Puis double-cliquez sur index.html : la page
s'ouvre dans le navigateur.
C'est réussi si : le titre « Phare » clignote sans s'arrêter, et une carte survolée par la souris pivote et
grossit lentement. C'est voulu : c'est le travail du collègue.
- Passer le test « enlevez le mouvement »
Dans le navigateur, survolez une carte, puis regardez le titre pendant dix secondes. Pour chacun des
deux mouvements, posez-vous la question : si je l'enlève, la personne comprend-elle moins bien la
page ? Dans VS Code, ouvrez style.css et écrivez votre réponse en commentaire juste au-dessus
de chaque règle du collègue, par exemple / N'apprend rien : ... /.
C'est réussi si : vous avez écrit deux commentaires. Les deux réponses sont « non ». La carte ne se
clique pas : en bougeant au survol, elle promet un clic qui n'existe pas. Le titre clignote sans rien dire,
et plus de cinq secondes : les règles d'accessibilité WCAG (critère 2.2.2, niveau A) demandent alors
un moyen de l'arrêter, que la page n'a pas.
page 2

M291 · Fiche d’atelier · Semaine 13 · Exercice 1 — Le mouvement utile
- Retirer le clignotement
Dans style.css, supprimez la règle header h1 { animation: ... } et tout le bloc @keyframes
clignote { ... }, avec vos commentaires. Enregistrez (Cmd+S ou Ctrl+S), puis rechargez la page
(Cmd+R ou F5).
C'est réussi si : le titre « Phare » reste immobile.
- Retirer le mouvement des cartes
Dans style.css, supprimez les deux règles .carte { transition: all 0.8s; } et .carte:hover {
... }, avec votre commentaire. Enregistrez, rechargez.
C'est réussi si : survoler une carte ne change plus rien. Le bloc du collègue est vide : il ne reste que
son titre en commentaire.
- Une transition sur les boutons
Dans style.css, sous la ligne / ----- Exercice 1 : vos mouvements utiles viennent sous
cette ligne ----- /, ajoutez :
button {
transition: background-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
## }
On lit : quand la couleur de fond, la couleur du texte ou l'ombre du bouton change, passer de
l'ancienne à la nouvelle en 0,2 seconde (0.2s), en douceur (ease). On nomme chaque propriété :
transition: all, comme chez le collègue, ferait aussi glisser des changements que vous n'avez pas
prévus. Enregistrez, rechargez.
C'est réussi si : un clic sur « Ouvert maintenant » fait passer le bouton au bleu en un court glissement,
et non d'un coup. Un second clic le ramène au blanc de la même façon.
- Le survol du bouton
Dans style.css, sous la règle de l'étape 5, ajoutez :
button:hover {
box-shadow: 0 0 0 4px #bfd0f7;
## }
box-shadow dessine ici un halo bleu clair de 4 pixels autour du bouton. Enregistrez, rechargez.
C'est réussi si : quand la souris passe sur « Ouvert maintenant », un halo bleu clair apparaît en
douceur, qu'il soit blanc ou bleu. Le mouvement dit « ceci se clique ». Les cartes, qui ne se cliquent
pas, n'en ont pas.
- Les cartes arrivent en fondu
Dans style.css, sous la règle de l'étape 6, ajoutez :
page 3

M291 · Fiche d’atelier · Semaine 13 · Exercice 1 — Le mouvement utile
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
@keyframes apparaitre décrit le mouvement : au début, la carte est transparente (opacity: 0) et 6
pixels plus bas (translateY(6px)) ; à la fin, elle est opaque et à sa place. La règle .carte le lance
une fois, en 0,25 seconde, à chaque carte qui apparaît. Enregistrez, rechargez.
C'est réussi si : au chargement, les cartes apparaissent en fondu, en montant à peine. Tapez gare
dans la recherche : à chaque lettre, les cartes restantes réapparaissent en fondu. Le mouvement dit «
la liste a changé ». À la fin, il reste 3 cartes.
- Respecter le réglage de l'appareil
Dans style.css, tout à la fin du fichier, ajoutez :
@media (prefers-reduced-motion: reduce) {
button {
transition: none;
## }
## .carte {
animation: none;
## }
## }
On lit : si l'appareil demande de réduire les animations, pas de transition sur les boutons, pas
d'animation sur les cartes. Ce bloc doit rester sous vos règles des étapes 5 à 7 : à force égale, en
CSS, c'est la dernière règle qui gagne. Enregistrez, rechargez.
C'est réussi si : rien ne change à l'écran. C'est normal : votre appareil ne demande pas encore moins
de mouvement. L'étape 9 le lui fait demander.
- Tester sans changer les réglages de l'ordinateur
Dans Chrome ou Edge, ouvrez les outils de développement (F12), puis le menu de commandes :
Cmd+Shift+P sur Mac, Ctrl+Shift+P sur Windows. Tapez rendering et choisissez Show Rendering.
Dans le panneau qui s'ouvre, trouvez « Emulate CSS media feature prefers-reduced-motion » et
choisissez prefers-reduced-motion: reduce. Rechargez la page, outils ouverts.
page 4

M291 · Fiche d’atelier · Semaine 13 · Exercice 1 — Le mouvement utile
C'est réussi si : les cartes apparaissent d'un coup, sans fondu. Le bouton « Ouvert maintenant »
change de couleur d'un coup lui aussi. Remettez ensuite le réglage sur « No emulation » : le fondu
revient.
Réussi si
•Le titre ne clignote plus, et les cartes ne bougent plus au survol.
•Le bouton change de couleur en douceur au clic, et montre un halo au survol.
•Les cartes apparaissent en fondu au chargement et à chaque recherche. gare donne toujours 3
cartes.
•Avec prefers-reduced-motion: reduce, plus aucun mouvement : les cartes et le bouton
changent d'un coup.
•La console n'affiche aucune erreur en rouge.
Si ça bloque
Ce que vous voyezCe qui se passeCe que vous faites
Rien ne change après l'enregistrementLa page n'a pas été rechargée, ou le
fichier n'est pas enregistré (un rond
blanc sur l'onglet dans VS Code).
Cmd+S, puis Cmd+R dans le
navigateur.
Le fondu ne se voit pas@keyframes apparaitre et
animation: apparaitre ne sont
pas écrits pareil, ou une accolade }
manque.
Comparez les deux noms lettre par
lettre. VS Code souligne en rouge une
accolade qui manque.
Avec l'émulation, les cartes bougent
encore
Le bloc @media (prefers-
reduced-motion: reduce) est
au-dessus de la règle .carte
{ animation: ... } : la règle du
dessous gagne.
Déplacez le bloc @media tout à la fin
du fichier.
« Show Rendering » ne s'affiche pasLe menu de commandes s'ouvre
seulement quand le focus est dans les
outils de développement.
Cliquez une fois dans les outils, puis
refaites Cmd+Shift+P ou Ctrl+Shift+P.
Vous travaillez avec Firefox ou SafariCes navigateurs n'ont pas ce menu.Utilisez le réglage du système. Sur
## Mac : Réglages Système > Accessibilité
> Affichage > Réduire les animations
(depuis macOS Tahoe : Accessibilité >
## Mouvement). Sur Windows 11 :
## Paramètres > Accessibilité > Effets
visuels > Effets d'animation, à
désactiver. Pensez à le remettre
ensuite.
page 5

M291 · Fiche d’atelier · Semaine 13 · Exercice 1 — Le mouvement utile
Avec l’IA
Demandez à une IA « ajoute des animations à ma page » : elle propose souvent une bibliothèque
externe, transition: all partout, des mouvements au survol sur des éléments qui ne se cliquent
pas, et rarement le bloc prefers-reduced-motion. Si vous lui demandez de l'aide, collez une règle et
demandez-lui ce que dit ce mouvement à la personne. Puis faites vous-même le test « enlevez le
mouvement ». Le prompt demander-explication-code.pdf de votre pack sert à cela.
Pour les rapides
Parcours avancé : mêmes étapes, puis un ou plusieurs de ces points. Ils ne sont pas notés en plus.
•Une cascade. Pour que les cartes arrivent l'une après l'autre, dans app.js, dans la fonction
afficherLieux, juste au-dessus de conteneur.append(carte);, ajoutez :
carte.style.animationDelay = Math.min(conteneur.children.length, 10) * 30 + "ms";
conteneur.children.length compte les cartes déjà posées : 0 pour la première, 1 pour la deuxième,
et ainsi de suite. Chaque carte attend 30 millisecondes de plus que la précédente, et Math.min(...,
10) plafonne l'attente à 300 millisecondes. Sans ce plafond, la trentième carte attendrait presque une
seconde. Vérifiez avec l'émulation : en mode reduce, toutes les cartes arrivent d'un coup, car il n'y a
plus d'animation à retarder.
•Une transition de page entière. Les navigateurs récents savent animer le passage d'une liste à
l'autre (View Transitions). Dans app.js, dans appliquerFiltres, remplacez la ligne
afficherLieux(resultats); par :
if (document.startViewTransition) {
document.startViewTransition(function () {
afficherLieux(resultats);
## });
} else {
afficherLieux(resultats);
## }
Le if vérifie que le navigateur connaît cette fonction : sinon, la liste change sans animation, mais elle
change. Dans le bloc @media (prefers-reduced-motion: reduce) de style.css, ajoutez la règle
## ::view-transition-group(), ::view-transition-old(), ::view-transition-new(*)
{ animation: none; }. Comparez avec et sans : laquelle aide le plus à suivre la recherche ?
•Une question à se poser. Pourquoi l'animation des cartes utilise-t-elle opacity et transform, et
pas margin-top ? La réponse est dans le support approfondi de la semaine, s13-animations-
avance.pdf, partie « Ce qui coûte peu au navigateur ».
page 6