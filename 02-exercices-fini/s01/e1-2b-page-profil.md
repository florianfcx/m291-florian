

M291 · Fiche d’atelier · e1-2b — Création de la Page de Profil Personnelle (HTML)
## F I C H E   ·   E 1   2 B   P A G E   P R O F I L
e1-2b — Création de la Page de Profil
Personnelle (HTML)
Module ICT 291 · Développer des interfaces utilisateurs (UI)
Durée estimée : 20 minutes (environ une demi-période)
Environnement : Visual Studio Code & Navigateur web local
Prérequis : Dépôt cloné localement lors de l'atelier e1-2a
## 1. Contexte & Scène Vécue
Dans toute vitrine d'agence de design interactif, chaque collaborateur·trice dispose d'une page de
présentation individuelle mettant en valeur ses compétences, ses projets de référence et ses centres
d'intérêt. Vous concevez aujourd'hui votre première interface HTML qui constituera la racine publique
de votre espace personnel d'apprentissage.
## 2. Intention Pédagogique & Règles Sémantiques
Une interface web de qualité repose sur une arborescence sémantique rigoureuse conforme aux
standards du W3C.
•Règle d'emplacement impérative : Le fichier principal doit se nommer exactement index.html,
tout en minuscules, et résider impérativement à la racine de votre dépôt (jamais dans un sous-
dossier), condition essentielle pour son hébergement ultérieur.
•Règle d'accessibilité : Chaque image doit posséder un texte alternatif pertinent (alt), et chaque
titre doit respecter une hiérarchie sans rupture (h1 suivi de h2).
- Geste Concret Pas à Pas
Étape 1 : Création du squelette HTML5
## 1
Dans l'explorateur de VS Code, cliquez sur l'icône Nouveau fichier à la racine du projet et
nommez-le index.html.
## 2
Saisissez la structure HTML5 minimale suivante en adaptant les textes à votre profil :
<!DOCTYPE html>
<html lang="fr">
## <head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Profil Médiamatique — ICT 291</title>
page 1

M291 · Fiche d’atelier · e1-2b — Création de la Page de Profil Personnelle (HTML)
## <style>
## :root {
--font-main: system-ui, -apple-system, sans-serif;
## --color-bg: #f8fafc;
## --color-card: #ffffff;
## --color-text: #1e293b;
## --color-title: #0f172a;
## --color-primary: #3730a3;
## --color-primary-bg: #e0e7ff;
## --color-border: #e2e8f0;
## --radius-card: 0.75rem;
## }
body {
font-family: var(--font-main);
line-height: 1.6;
max-width: 800px;
margin: 0 auto;
padding: 2rem 1rem;
color: var(--color-text);
background-color: var(--color-bg);
## }
header { border-bottom: 2px solid var(--color-border); padding-bottom: 1.5rem; margin-bottom:
## 2rem; }
h1 { color: var(--color-title); margin-bottom: 0.5rem; }
.badge { display: inline-block; background: var(--color-primary-bg); color: var(--color-
primary); padding: 0.25rem 0.75rem; border-radius: 9999px; font-size: 0.875rem; font-weight:
## 600; }
.card { background: var(--color-card); padding: 1.5rem; border-radius: var(--radius-card); box-
shadow: 0 1px 3px rgba(0,0,0,0.1); margin-bottom: 1.5rem; }
## </style>
## </head>
## <body>
## <header>
<span class="badge">ICT 291 · Interfaces Utilisateurs</span>
<h1>Atelier Numérique de [Votre Prénom]</h1>
<p>Apprenti·e médiamaticien·ne en 3e année · Suisse romande</p>
## </header>
## <main>
<section class="card">
<h2>Compétences & Aspirations</h2>
<p>Bienvenue sur mon espace de développement d'interfaces. Au cours de ce semestre, j'explore
l'intégration web moderne, le prototypage ergonomique et le dialogue critique avec
l'intelligence artificielle générative.</p>
## </section>
## </main>
## </body>
## </html>
Étape 2 : Prévisualisation locale
## 1
Ouvrez votre explorateur de fichiers système (Finder sur macOS ou Explorateur de fichiers
sur Windows).
## 2
Double-cliquez sur index.html pour l'ouvrir dans votre navigateur habituel.
page 2

M291 · Fiche d’atelier · e1-2b — Création de la Page de Profil Personnelle (HTML)
## 3
Vérifiez l'esthétique du rendu, les contrastes typographiques et la lisibilité d'ensemble.
Étape 3 : Archivage et synchronisation
## 1
Dans le panneau Source Control de VS Code, préparez le nouveau fichier index.html via le
bouton +.
## 2
Formulez votre commit professionnel :
Ajoute le squelette HTML sémantique de la page de profil personnel.
## 3
Cliquez sur Commit puis sur Sync Changes.
- Vérification & Contre-Épreuve Objective
## 1
Rendez-vous sur github.com dans votre navigateur et inspectez l'arborescence de votre
dépôt.
## 2
Constatez la présence du fichier index.html directement sous la racine.
## 3
Cliquez sur le fichier pour vérifier l'intégrité du code source balisé. Votre base d'hébergement
web est fin prête !
page 3