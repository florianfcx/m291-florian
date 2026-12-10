

M291 · Fiche d’atelier · S03-AV2 — Refactorisation de Code Spaghetti vers une Architecture Vanilla Propre (Parcours Avancé)
F I C H E   ·   S 0 3   A V 2   R E F A C T O R I S A T I O N   V A N I L L A   M O D U L A I R E
S03-AV2 — Refactorisation de Code
Spaghetti vers une Architecture Vanilla
Propre (Parcours Avancé)
Module ICT 291 · Développer des interfaces utilisateurs (UI)
Semaine cible : Semaine 3
Durée estimée : 30 minutes
Profil cible : Apprentis rapides, propreté architecturale
Livrable attendu : `exercices/s03/refactorisation-app.js`
## 1. Contexte & Scène Vécue
Une application web mélange les manipulations de DOM, la logique de calcul de prix et les
déclarations d'écouteurs d'événements dans un fichier monolithique de 200 lignes sans aucune
séparation des responsabilités.
- Intention Pédagogique & Objectif d'Excellence
Restructurer le script selon le patron MVC simplifié adapté au vanilla JavaScript : État (State), Rendu
(Render), Événements (Handlers).
- Geste Concret Pas à Pas
## 1
Isoler l'état des données dans un objet JavaScript propre (state).\n2. Créer une
fonction de rendu pure render() qui met à jour l'interface à partir de l'état.\n3. Déléguer
la gestion des clics à des fonctions dédiées bien nommées.
- Vérification & Contre-Épreuve Objective
## 1
Vérifiez que votre livrable `exercices/s03/refactorisation-app.js` est exempt de toute
erreur bloquante.
## 2
Effectuez un commit explicite : Ajoute l'atelier d'approfondissement s03-av2-
refactorisation-vanilla-modulaire.
page 1