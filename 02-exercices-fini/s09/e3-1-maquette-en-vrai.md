

M291 · Fiche d’atelier · e3-1 — Intégration de la Maquette en Vrai (HTML5 & CSS Moderne)
## F I C H E   ·   E 3   1   M A Q U E T T E   E N   V R A I
e3-1 — Intégration de la Maquette en Vrai
(HTML5 & CSS Moderne)
Module ICT 291 · Développer des interfaces utilisateurs (UI)
Durée estimée : 90 minutes (deux périodes complètes)
Fichiers de travail : index.html et style.css à la racine de votre dépôt
Prérequis : Maquette validée et wireframes de la Phase 2
## 1. Contexte & Scène Vécue
Le moment charnière du projet est arrivé : votre direction artistique a été choisie, vos wireframes
mobiles sont approuvés et vos persona sont définis. Vous quittez l'environnement de dessin pour
donner vie à votre premier écran de production dans le navigateur web. L'enjeu est de respecter
fidèlement vos choix graphiques sans dériver vers des solutions complexes de bibliothèques externes.
- Intention Pédagogique & Architecture Front-End
•Variables CSS dans :root : Centraliser la palette chromatique 60-30-10, l'échelle typographique
et les espacements de 8 px.
•HTML sémantique : Exploiter la richesse du balisage moderne (<header>, <nav>, <main>,
## <article>, <aside>, <footer>).
•Mobile First : Construire la feuille de style pour smartphone (390 px) et enrichir la mise en page
bureau à l'aide d'une media query (min-width: 768px).
- Geste Concret Pas à Pas
Étape 1 : Structuration des variables dans style.css
Déclarez les design tokens de votre projet dans :root :
## :root {
## --color-bg: #f8fafc;
## --color-surface: #ffffff;
## --color-text: #0f172a;
## --color-text-muted: #64748b;
## --color-primary: #0284c7;
## --color-primary-hover: #0369a1;
--font-sans: system-ui, -apple-system, sans-serif;
## --space-1: 4px;
## --space-2: 8px;
## --space-3: 16px;
## --space-4: 24px;
## --radius-card: 12px;
page 1

M291 · Fiche d’atelier · e3-1 — Intégration de la Maquette en Vrai (HTML5 & CSS Moderne)
## }
Étape 2 : Squelette HTML sémantique dans index.html
Copiez cette structure de départ dans votre fichier index.html, entre les balises <body> :
## <header>
<h1>Mon application</h1>
## <nav>
<!-- La barre de recherche et les filtres viendront en semaine 12 -->
## </nav>
## </header>
## <main>
<section class="cartes-grille">
<article class="carte">
<h3>Titre du lieu</h3>
<p class="commune">Commune</p>
## </article>
<!-- Dupliquez cet article 2 à 3 fois pour tester la grille -->
## </section>
## </main>
## <footer>
<p>© 2026 — Votre prénom</p>
## </footer>
Étape 3 : Mise en page avec CSS Grid et styles de carte
Appliquez CSS Grid pour la disposition des cartes, puis stylisez chaque carte :
body {
background-color: var(--color-bg);
color: var(--color-text);
margin: 0;
font-family: var(--font-sans);
## }
## .cartes-grille {
display: grid;
grid-template-columns: 1fr;
gap: var(--space-3);
padding: var(--space-3);
## }
## .carte {
background: var(--color-surface);
border-radius: var(--radius-card);
padding: var(--space-4);
## }
## .carte .commune {
color: var(--color-text-muted);
## }
page 2

M291 · Fiche d’atelier · e3-1 — Intégration de la Maquette en Vrai (HTML5 & CSS Moderne)
## @media (min-width: 768px) {
## .cartes-grille {
grid-template-columns: repeat(2, 1fr);
## }
## }
Étape 4 : Vérification du rendu
Testez dans votre navigateur local et vérifiez l'absence de débordement horizontal en faisant glisser la
largeur de 360 px à 1200 px dans les DevTools (Cmd/Ctrl + Shift + M).
## 4. Si Ça Bloque
•Vous ne voyez rien dans le navigateur ? Vérifiez que la balise <link rel="stylesheet"
href="style.css"> est bien présente dans le <head> de votre fichier index.html.
•Les cartes s'empilent toutes sur une seule colonne même en grand écran ? Vérifiez que
vous avez bien écrit display: grid (et pas display: flex) sur .cartes-grille, et que votre
media query utilise min-width: 768px (pas max-width).
•L'espacement entre les cartes est nul ? Vérifiez que la propriété gap utilise bien var(--
space-3) et que cette variable est définie dans :root.
•Le texte déborde de l'écran mobile ? Assurez-vous que la balise <meta name="viewport"
content="width=device-width, initial-scale=1"> est présente dans le <head>.
- Vérification & Contre-Épreuve Objective
## 1
Comparez votre rendu avec votre wireframe s06 : la hiérarchie est-elle rigoureusement
respectée ?
## 2
Validez le commit :
Intègre l'écran d'accueil responsive en HTML5 sémantique et variables CSS.
page 3