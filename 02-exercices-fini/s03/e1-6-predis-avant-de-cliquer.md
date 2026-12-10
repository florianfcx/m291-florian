

M291 · Fiche d’atelier · e1-6 — Prédiction d'Exécution & Raisonnement Logique
## F I C H E   ·   E 1   6   P R E D I S   A V A N T   D E   C L I Q U E R
e1-6 — Prédiction d'Exécution &
## Raisonnement Logique
Module ICT 291 · Développer des interfaces utilisateurs (UI)
Durée estimée : 30 minutes (environ deux tiers de période)
Fichier de départ : six-extraits.html (à copier dans votre dépôt)
Règle d'or déontologique : Interdiction formelle de solliciter une IA avant d'avoir consigné vos
prédictions par écrit.
## 1. Contexte & Scène Vécue
Dans le cadre d'un audit de recette au sein d'un pôle multimédia, un développeur senior ne clique
jamais au hasard sur une interface en espérant qu'elle fonctionne par magie. Il lit le script, trace
mentalement le parcours des données, anticipe l'état des variables, et vérifie ensuite si le
comportement réel confirme ses hypothèses.
Aujourd'hui, vous développez votre capacité d'anticipation sur six micro-scripts progressifs : vous
lisez, vous formulez votre prédiction écrite, puis vous confrontez votre analyse à l'exécution.
- Intention Pédagogique & Démarche d'Analyse
•Renforcer le modèle mental de l'exécution séquentielle : une instruction après l'autre, de haut en
bas.
•Distinguer ce qui relève du calcul interne en mémoire de ce qui s'affiche concrètement dans
l'arbre visuel du DOM.
•Apprendre à formuler des hypothèses falsifiables : se tromper est une étape naturelle
d'apprentissage si l'on est capable d'expliquer pourquoi la machine a réagi différemment de notre
intuition.
- Geste Concret Pas à Pas
Étape 1 : Préparation de votre carnet de prédiction
## 1
Dans votre dépôt m291-prenom, créez un fichier Markdown nommé predictions-e1-6.md.
## 2
Ouvrez le fichier six-extraits.html dans votre navigateur web.
Étape 2 : Le protocole en 3 temps pour chaque extrait
Pour chacun des 6 extraits présentés :
page 1

M291 · Fiche d’atelier · e1-6 — Prédiction d'Exécution & Raisonnement Logique
## 1
Lire : Examinez attentivement le bloc de code affiché dans le cadre gris sans cliquer sur le
bouton d'action.
## 2
Écrire : Dans votre fichier predictions-e1-6.md, notez sous le numéro d'extrait :
« Prédiction : Je prévois que l'écran affichera [...] et que la console contiendra [...] ».
## 3
Lancer & Comparer : Cliquez sur le bouton Lancer. Confrontez immédiatement le résultat
réel à votre prédiction écrite.
## 4
Analyser les écarts : Si le résultat diffère de votre attente, rédigez une phrase d'explication
lucide (ex: « J'avais confondu une addition numérique avec la mise bout à bout de deux
chaînes de texte »).
La grille des 6 extraits étudiés :
N°Thématique cibléeModèle mental mis à l'épreuve
Extrait 1Projection visuelleInjection directe d'un texte dans le
conteneur du DOM.
Extrait 2Arithmétique d'étatManipulation et addition de deux
variables numériques distinctes.
Extrait 3Longueur de collectionÉvaluation de la propriété .length sur
un tableau d'éléments.
Extrait 4Branchement conditionnelExécution d'un embranchement
alternatif if / else.
Extrait 5Boucle de répétitionAccumulation de valeurs au cours d'une
itération contrôlée.
Extrait 6Écouteur d'interactionDéclenchement différé d'une fonction
lors d'un clic de souris.
- Vérification & Contre-Épreuve Objective
## 1
Ouvrez la console du navigateur (F12) pour constater l'absence d'erreurs d'exécution.
## 2
Validez et synchronisez votre carnet de bord :
Valide les prédictions d'exécution des six extraits JavaScript dans predictions-e1-
## 6.md.
## 3
Vous disposez d'au moins 4 prédictions exactes ou de l'analyse raisonnée de vos divergences
d'interprétation.
page 2