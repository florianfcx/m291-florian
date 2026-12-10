

M291 · Fiche d’atelier · S03-AV1 — Débogage Avancé : Portée des Variables (Scope), Écouteurs en Boucle & Var vs Let (Parcours Avancé)
## F I C H E   ·   S 0 3   A V 1   D E B O G A G E   C L O S U R E   S C O P E
S03-AV1 — Débogage Avancé : Portée des
Variables (Scope), Écouteurs en Boucle &
Var vs Let (Parcours Avancé)
Module ICT 291 · Développer des interfaces utilisateurs (UI)
Semaine cible : Semaine 3
Durée estimée : 30 minutes
Profil cible : Apprentis rapides, logique de code
Livrable attendu : `exercices/s03/debogage-scope.html et rapport d'analyse`
## 1. Contexte & Scène Vécue
Un script généré par une IA pour animer 4 boutons d'un filtre d'interface affiche toujours « Bouton 4
cliqué », quel que soit le bouton sur lequel l'utilisateur appuie.
- Intention Pédagogique & Objectif d'Excellence
Identifier le piège de la portée de variable lié à var dans une boucle for, corriger le script avec let ou
forEach, et expliquer le mécanisme de closure.
- Geste Concret Pas à Pas
## 1
Inspecter le fichier d'erreur fourni avec la boucle var i = 0.\n2. Tester dans la console
du navigateur et reproduire l'anomalie.\n3. Proposer la correction moderne avec let et
une alternative fonctionnelle élégante avec forEach et event.currentTarget.
- Vérification & Contre-Épreuve Objective
## 1
Vérifiez que votre livrable `exercices/s03/debogage-scope.html et rapport d'analyse` est
exempt de toute erreur bloquante.
## 2
Effectuez un commit explicite : Ajoute l'atelier d'approfondissement s03-av1-
debogage-closure-scope.
page 1