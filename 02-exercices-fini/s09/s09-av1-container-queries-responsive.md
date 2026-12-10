

M291 · Fiche d’atelier · S09-AV1 — Composants Rétro-compatibles avec les Container Queries CSS (`@container`) (Parcours Avancé)
F I C H E   ·   S 0 9   A V 1   C O N T A I N E R   Q U E R I E S   R E S P O N S I V E
S09-AV1 — Composants Rétro-compatibles
avec les Container Queries CSS (@container)
(Parcours Avancé)
Module ICT 291 · Développer des interfaces utilisateurs (UI)
Semaine cible : Semaine 9
Durée estimée : 30 minutes
Profil cible : Apprentis rapides, CSS de pointe
Livrable attendu : `exercices/s09/container-queries.css`
## 1. Contexte & Scène Vécue
Les media queries classiques (@media) s'adaptent à la largeur globale de la fenêtre du navigateur, et
non à l'espace disponible dans le conteneur parent. Une carte placée dans une petite colonne latérale
s'affiche comme si elle était en plein écran si l'écran est large.
- Intention Pédagogique & Objectif d'Excellence
Transformer vos cartes de lieu en composants autonomes réagissant à leur conteneur parent grâce à
container-type: inline-size et @container.
- Geste Concret Pas à Pas
## 1
Déclarer le conteneur parent comme contexte de conteneur (container-type: inline-
size).\n2. Rédiger la règle @container (min-width: 400px) pour basculer la carte d'une
disposition verticale vers une disposition horizontale.\n3. Tester la carte dans une
colonne étroite puis dans une zone large.
- Vérification & Contre-Épreuve Objective
## 1
Vérifiez que votre livrable `exercices/s09/container-queries.css` est exempt de toute
erreur bloquante.
## 2
Effectuez un commit explicite : Ajoute l'atelier d'approfondissement s09-av1-
container-queries-responsive.
page 1