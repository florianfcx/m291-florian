

M291 · Fiche d’atelier · e1-11 — Audit d'Historique Git & Qualité d'Interface (Parcours Avancé)
## F I C H E   ·   E 1   1 1   A U D I T   H I S T O R I Q U E   S T R U C T U R E
e1-11 — Audit d'Historique Git & Qualité
d'Interface (Parcours Avancé)
Module ICT 291 · Développer des interfaces utilisateurs (UI)
Durée estimée : 30–45 minutes (environ une période)
Profil cible : Apprentis rapides, profils avancés ou passionnés de qualité logicielle
Environnement : Visual Studio Code, Git & Navigateur web
## 1. Contexte & Scène Vécue
Une association culturelle basée à Yverdon-les-Bains fait appel à votre studio multimédia pour auditer
le dépôt web de son festival de théâtre. Le projet a été initié par un bénévole qui a utilisé plusieurs
assistants d'IA sans méthode.
Le bilan est préoccupant : l'historique des commits ne contient que des mentions énigmatiques
(update, fix, test 12), le code HTML comprend une succession anarchique de <div> sans repères
sémantiques, et un formulaire d'inscription en ligne perd la saisie utilisateur dès qu'une erreur survient.
Votre mission d'auditrice ou d'auditeur senior consiste à formuler un diagnostic technique impartial et
à proposer un plan de remédiation rigoureux.
- Intention Pédagogique & Objectifs de Maîtrise
•Audit d'historique : Évaluer la lisibilité et la traçabilité d'une série de versions selon la règle des
3 V (Verbe, Visible, Vrai).
•Audit d'accessibilité structurelle : Repérer les ruptures sémantiques dans un document HTML
et proposer l'arborescence W3C conforme (header, nav, main, section, footer).
•Analyse critique des propositions d'IA : Détecter le code mort et les dépendances inutiles
générées lors de prompts trop vagues.
- Geste Concret Pas à Pas
Étape 1 : Récupération du cas d'étude
Dans votre dépôt personnel, créez un dossier exercices-avances/e1-11-audit/ et créez un fichier
de rapport rapport-audit.md.
Étape 2 : L'épreuve d'audit en trois volets
Analysez le cas présenté ci-dessous et complétez votre rapport :
#### Volet A : Audit de l'historique Git (Traçabilité)
page 1

M291 · Fiche d’atelier · e1-11 — Audit d'Historique Git & Qualité d'Interface (Parcours Avancé)
Voici la liste des 5 derniers commits trouvés sur le dépôt :
## 1
commit a1b2c3d : modif css
## 2
commit d4e5f6a : ça marche enfin
## 3
commit 7b8c9d0 : ajout bouton
## 4
commit 1f2e3d4 : wiiip
## 5
commit 5a6b7c8 : version finale vendredi
Votre consigne : Réécrivez chacun de ces 5 messages de commit selon le standard professionnel ICT
291 (Règle des 3 V).
#### Volet B : Refactorisation sémantique (Accessibilité W3C)
Voici l'extrait HTML soumis :
<div class="site-box">
<div class="top-bar">
<div class="logo">Festival Yverdon</div>
<div class="menu-links">
<div class="link" onclick="location.href='index.html'">Accueil</div>
<div class="link" onclick="location.href='programme.html'">Programme</div>
## </div>
## </div>
<div class="main-stuff">
<div class="big-text">Programme 2026</div>
<div class="box-card">
<div class="card-title">Roméo et Juliette</div>
<div class="card-desc">Représentation exceptionnelle au Château.</div>
## </div>
## </div>
## </div>
Votre consigne : Réécrivez cet extrait en utilisant exclusivement les balises HTML5 sémantiques
appropriées (<header>, <nav>, <h1>, <h2>, <article>, <main>, <a>), en éliminant les gestionnaires de
clics JavaScript superflus sur des éléments non cliquables.
#### Volet C : Diagnostic du formulaire
Expliquez en 3 phrases pourquoi l'usage d'un <button type="submit"> dans un formulaire sans
gestionnaire d'événement recharge la page et comment l'instruction event.preventDefault() permet
de préserver l'état de l'interface.
- Vérification & Contre-Épreuve Objective
## 1
Vérifiez que votre code HTML refactorisé passe avec succès la validation W3C (zéro
page 2

M291 · Fiche d’atelier · e1-11 — Audit d'Historique Git & Qualité d'Interface (Parcours Avancé)
avertissement).
## 2
Validez et synchronisez votre rapport d'audit :
Ajoute le rapport d'audit technique et la refactorisation sémantique e1-11.
page 3