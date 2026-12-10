

M291 · Fiche d’atelier · e1-3 — Activation & Déploiement sur GitHub Pages
## F I C H E   ·   E 1   3   M I S E   E N   L I G N E
e1-3 — Activation & Déploiement sur
GitHub Pages
Module ICT 291 · Développer des interfaces utilisateurs (UI)
Durée estimée : 15 minutes (environ un tiers de période)
Environnement : Paramètres du dépôt sur github.com
Prérequis : Fichier index.html déployé à la racine lors de l'atelier e1-2b
## 1. Contexte & Scène Vécue
Dans la pratique professionnelle, une interface web conçue en local n'a de valeur que lorsqu'elle est
accessible en ligne pour les commanditaires et les utilisateurs finaux. GitHub Pages offre un service
d'hébergement statique ultra-performant, distribué mondialement sur un réseau de diffusion de
contenu (CDN). En quelques clics, votre code source se métamorphose en une véritable adresse web
publique consultable depuis n'importe quel smartphone ou tablette.
## 2. Intention Pédagogique & Modèle Opérationnel
•Comprendre le rôle d'un serveur web distribuant des fichiers statiques.
•Établir le lien pérenne entre votre branche principale main et l'URL publique de production.
•Documenter l'adresse de production directement dans votre README.md pour permettre un audit
instantané.
- Geste Concret Pas à Pas
Étape 1 : Configuration du service d'hébergement
## 1
Sur la page d'accueil de votre dépôt GitHub, cliquez sur l'onglet Settings (icône d'engrenage
dans le menu supérieur).
## 2
Dans la colonne de navigation latérale gauche, cliquez sur la rubrique Pages (sous la section
Code and automation).
## 3
Dans la zone Build and deployment :
- Vérifiez que la source indique Deploy from a branch.
- Sous l'intitulé Branch, sélectionnez la branche principale main dans le premier menu déroulant.
- Laissez le dossier réglé sur / (root).
page 1

M291 · Fiche d’atelier · e1-3 — Activation & Déploiement sur GitHub Pages
## 4
Cliquez sur le bouton Save.
Étape 2 : Déploiement et patience technique
## 1
Patientez entre 1 et 3 minutes : le robot de publication de GitHub compile et déploie vos
fichiers.
## 2
Rafraîchissez la page des paramètres GitHub Pages jusqu'à ce qu'un encadré coloré
apparaisse en haut d'écran indiquant :
Your site is live at https://<votre-pseudo>.github.io/m291-prenom/.
## 3
Cliquez sur le lien pour ouvrir votre site en direct sur le web mondial.
Étape 3 : Référencement de l'URL dans le README
## 1
Copiez l'URL publique complète de votre site web.
## 2
Dans VS Code, ouvrez votre fichier README.md.
## 3
Ajoutez une section de lien explicite :
## ## Déploiement Web
- Site en ligne : [Consulter mon profil public](https://<votre-pseudo>.github.io/m291-prenom/)
## 4
Enregistrez, effectuez le commit dans Source Control avec le message :
Publie la première version du site sur GitHub Pages et référence l'URL dans le README.
## 5
Cliquez sur Sync Changes.
- Vérification & Contre-Épreuve Objective
## 1
Ouvrez votre smartphone ou une fenêtre de navigation privée sur votre ordinateur.
## 2
Saisissez l'adresse URL directe de votre site GitHub Pages.
## 3
Constatez l'affichage irréprochable de votre page sans aucune authentification requise. Votre
premier jalon web mondial est posé !
page 2