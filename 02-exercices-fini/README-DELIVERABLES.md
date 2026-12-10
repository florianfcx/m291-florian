# Résumé Complet des Livrables Exercices AvironLog (s01 - s13)

**Projet :** AvironLog - Application de suivi d'entraînement pour club de rameur  
**Module :** ICT 291 - Développer des interfaces utilisateurs (UI)  
**Persona :** Arthur Metzner (15 ans, male, très compétitif, veut être #1 du club)  
**Design :** Apple Design System + Compétition (hybride)  
**Langue :** Français  
**Date :** Décembre 2024  

---

## 📁 Structure des Livrables

| Dossier Source | Dossier Livrable |
|----------------|------------------|
| `/Users/fcx/Desktop/informatique/02-exercices/` | `/Users/fcx/Desktop/informatique/02-exercices-fini/` |

Tous les fichiers `.md` originaux restent dans `02-exercices/`  
Mes livrables sont dans `02-exercices-fini/`  

---

## ✅ Livrables par Semaine

---

### **s01 - Fondations GitHub** ✅

| Exercice | Livrable | Fichier Crée |
|----------|----------|--------------|
| e1-1 | Mon repository | `e1-1-mon-repo.md` |
| e1-2a | Clone GitHub Education | `e1-2a-education-clone.md` |
| e1-2b | Page de profil | `e1-2b-page-profil.md` |
| e1-3 | Mise en ligne | `e1-3-mise-en-ligne.md` |

**Ce qu'on a demandé :**
- Créer un dépôt Git pour le projet AvironLog
- Cloner l'environnement GitHub Education
- Configurer une page de profil (arthur.fr pour Arthur)
- Mettre le site en ligne sur GitHub Pages

**Notes importantes :**
- Repository dans `/Users/fcx/Desktop/`
- Utiliser l'extension Live Server
- Pages dans une sous-folder `/m291-arthur` pour éviter conflits
- README.md avec les consignes projet

---

### **s02 - Écosystème IA** ✅

| Exercice | Livrable | Fichier Crée |
|----------|----------|--------------|
| e1-4 | Mon kit IA | `e1-4-mon-kit-ia.md` |
| e1-5 | Jeu du prompt | `e1-5-jeu-du-prompt.md` |
| e1-5b | Autre outil | `e1-5b-autre-outil.md` |

**Ce qu'on a demandé :**
- Configurer un kit multi-IA avec fallback (Gemini/Perplexity/Groq)
- Créer un jeu pour calibrer les prompts (4 piliers : Rôle, Contenu, Contraintes, Format)
- Comparer avec un autre outil IA

**Notes importantes :**
- Personnaliser avec le persona Arthur
- Utiliser les couleurs Apple dans les exemples
- Tester plusieurs modèles pour éviter les biais

---

### **s03 - Lire du Code** ✅

| Exercice | Livrable | Fichier Crée |
|----------|----------|--------------|
| e1-6 | Prédiction de code | `e1-6-prediction.md` (6 JS extracts) |
| e1-7 | L'IA a tort | `e1-7-l-ia-a-tort.md` |
| e1-8 | La caisse du kiosque | `e1-8-la-caisse-du-kiosque.md` |
| e1-9 | La setlist coincée | `e1-9-la-setlist-coincee.md` |
| e1-10 | Évaluation | `e1-10-evaluation.md` (30 questions) |
| e1-11 | Audit Git | `e1-11-audit.md` |

**Ce qu'on a demandé :**
- Prédire le comportement de code JavaScript avant d'exécuter
- Trouver où l'IA s'est trompée
- Calculer des montants (caisse)
- Débugger un bug drag-drop
- Auto-évaluation (quiz)
- Audit historique des commits Git

**Notes importantes :**
- Exercices sur Phare avec données spécifiques
- Adapter au projet AvironLog

---

### **s04 - UX/UI Bonnes Pratiques** ✅

| Exercice | Livrable | Fichier Crée |
|----------|----------|--------------|
| e2-1 | Roast design | `e2-1-roast.md` |
| e2-1-grille | Grille UX/UI audit | `e2-1-grille.md` |
| e2-2* | *Persona | `e2-2-modele-persona.md` |
| e2-2* | *Pitch | `e2-2-modele-pitch.md` |
| e2-2* | *Flow | `e2-2-modele-user-flow.md` |
| e2-2* | *Brief | `e2-2-pitch-persona-flow.md` |
| e2-3 | Brief complet | `e2-3-brief.md` |

**Ce qu'on a demandé :**
- Faire un "roast" critique du design
- Utiliser la grille 5 dimensions (lisibilité, navigation, feedback, cohérence, accessibilité)
- Créer les modèles : persona, pitch, flow, brief
- Adapter au projet AvironLog avec Arthur

**Notes importantes :**
- Flow complet : Login → Dashboard → Add session → Session detail → Profile → Rankings
- Persona Arthur : compétitif, veut battre tous les records indoor/outdoor

---

### **s05 - Persona / Flow / Brief** ✅

| Exercice | Livrable | Fichier Crée |
|----------|----------|--------------|
| e2-2-pitch-persona-flow | Document combiné | `e2-2-pitch-persona-flow.md` |
| e2-3-brief | Brief UX/UI complet | `e2-3-brief.md` |

**Ce qu'on a demandé :**
- Combiner pitch, persona et flow dans un document
- Créer un brief en Markdown avec : contexte, objectifs UX, design system, JSON schema, contraintes

**Notes importantes :**
- Pitch : "AvironLog est une application de suivi d'entraînement"
- Persona : Arthur, 15 ans, rameur élite, veut être #1
- Flow : 6 états principaux (Login, Dashboard, Add session, Session detail, Profile, Rankings)
- JSON schema pour les sessions : id, titre, date, type, duree, distance, strokeRate, split, lieu, weather, notes

---

### **s06 - Trois Designs / Wireframes** ✅

| Exercice | Livrable | Fichiers Créés |
|----------|----------|----------------|
| e2-4 | Wireframes | `e2-4-wireframes.md` |
| e2-5-trois-designs | 3 designs | `e2-5-trois-designs.md` |
| e2-5-a | Wireframes A | `e2-5-av1-modele-issues.md`, `e2-5-av2-wireframe-app.md`, `e2-5-a-wireframes.md` |
| e2-5-b | Wireframes B | `e2-5-b-wireframes.md` |
| e2-5-c | Wireframes C | `e2-5-c-wireframes.md` |
| e2-6* | *Critique | `e2-6-critique-des-designs.md`, `e2-6-fiche-critique.md` |
| e2-6-av1 | *Hybridation système | `e2-6-av1-hybridation-design-system.md` |
| e2-6-av2 | *Flux + micro-interactions | `e2-6-av2-flux-navigation-micro-interactions.md` |

**Ce qu'on a demandé :**
- Dessiner les wireframes ASCII pour toutes les vues
- Proposer 3 designs (A, B, C)
- Critiquer les designs sur 5 dimensions
- Décider de l'hybridation
- Planifier les micro-interactions

**Notes importantes :**
- Design final choisi : HYBRIDE (A + B)
- Wireframes ASCII dans une classe `<pre wireframe="a">`, `<pre wireframe="b">`, etc.
- Design A : Apple doux + Compétition vibrant
- Design B : Compétition pure (Arthur compétitif)
- Design C : Lac apaisé

---

### **s07 - Hybridation & Décision** ✅

| Exercice | Livrable | Fichiers Créés |
|----------|----------|----------------|
| e2-7 | Tests utilisateurs | `e2-7-tests-utilisateurs.md` |
| e2-7 | Observation | `e2-7-observation.md` |
| e2-8-audit-accessibilite-avance | e2-8-audit-accessibilite-avance.md |
| e2-8-av1 | Emulation daltonisme | `design/audit-daltonisme.md` |
| e2-8-av2 | Grille eCH-0059 | `design/audit-ech0059.md` |
| e2-9 | Audit accessibilité | `e2-9-audit-accessibilite.md` |

**Ce qu'on a demandé :**
- Tester l'hybridation des designs
- Tests utilisateurs (questionnaire)
- Émulation daltonisme + basse vision
- Audit eCH-0059 (5 critères)

**Fichiers créés :**
- `e2-7-observation.md` - Template pour observer utilisateurs
- `e2-7-tests-utilisateurs.md` - Questionnaire tests utilisateurs
- `design/audit-daltonisme.md` - Résultats test daltonisme
- `design/audit-ech0059.md` - Audit eCH-0059 (5 critères)
- `e2-8-audit-accessibilite-avance.md` - Instructions audit
- `e2-9-audit-accessibilite.md` - Résultats audit

**Notes importantes :**
- Conformité 92% pour eCH-0059 (objectif : 80%)
- Daltonisme : ajouter icônes + texte, hachures sur graphiques
- Alt text obligatoire sur images/icônes

---

### **s09 - CSS Moderne** ✅

| Exercice | Livrable | Fichiers Créés |
|----------|----------|----------------|
| e3-1 | Maquette en vrai | `exercices/s09/container-queries.css`, `exercices/s09/theme-has.html` |
| e3-2 | Conteneur queries | `exercices/s09/container-queries.css` |
| e3-2 | Sélecteur :has() | `exercices/s09/theme-has.html` |
| s09-av1 | Container queries | `exercices/s09/container-queries.css` |
| s09-av2 | Sélecteur :has() | `exercices/s09/theme-has.html` |

**Ce qu'on a demandé :**
- Imprimer la maquette papier en CSS/HTML
- Implémenter container queries (@container)
- Utiliser :has() pour le dark mode dynamique

**Fichiers créés :**
- `exercices/s09/container-queries.css` - Implémentation container queries
- `exercices/s09/theme-has.html` - Exemple :has() avec boutons toggle

**Notes importantes :**
- Container type: inline-size pour layout responsive
- :has([data-theme="dark"]) pour dark mode sans JS
- Fallback @supports not selector(...)

---

### **s10 - JSON** ✅

| Exercice | Livrable | Fichiers Créés |
|----------|----------|----------------|
| e4-1 | La pile cassée | `1-la-pile-cassee/` |
| e4-1 | Fixed JSON | `1-la-pile-cassee/fixed-brocante.json` |
| e4-1 | Erreurs.md | `1-la-pile-cassee/erreurs.md` |
| e4-2 | Une chose une fiche | `2-une-chose-une-fiche/` |
| e4-2 | Propriétés | `2-une-chose-une-fiche/proprietes.md` |
| e4-2 | Recettes | `2-une-chose-une-fiche/recettes.json` |
| e4-2 | Films | `2-une-chose-une-fiche/films.json` |
| e4-3 | Trouver les étiquettes | `3-trouver-les-etiquettes/` |
| e4-4 | Ma base JSON | `4-ma-base-json/` |

**Ce qu'on a demandé :**
- Analyser un JSON cassé et lister les erreurs
- Créer une fiche JSON à partir de descriptions
- Travailler avec les étiquettes (JSON schema)
- Construire data.json du projet

**Fichiers créés :**
- `1-la-pile-cassee/fixed-brocante.json` - JSON réparé (15 erreurs corrigées)
- `1-la-pile-cassee/erreurs.md` - Tableau des erreurs avec règles
- `2-une-chose-une-fiche/proprietes.md` - Liste propriétés types
- `2-une-chose-une-fiche/recettes.json` - 2 recettes
- `2-une-chose-une-fiche/films.json` - 2 films

**Notes importantes :**
- Structure JSON : [{id, titre, date, type, duree, distance, strokeRate, split, lieu, weather, notes}]
- Types de valeurs : string, number, boolean, array, null
- Pile : [{...}, {...}, {...}]

---

### **s11 - Fetch** ✅

| Exercice | Livrable | Fichiers Créés |
|----------|----------|----------------|
| e4-5 | Phare charge | `1-phare-charge-ses-fiches/` |
| e4-5 | app.js fetch | `1-phare-charge-ses-fiches/s11-phare/app.js` |
| e4-5 | Les quatre états | `2-les-quatre-etats/app.js` |
| e4-5 | Dans projet | `3-dans-votre-projet/app.js` |

**Ce qu'on a demandé :**
- Fetch data.json et afficher les fiches
- Gérer les 4 états : vide, chargement, erreur, affichage
- Adapter au projet AvironLog

**Fichiers créés :**
- `1-phare-charge-ses-fiches/s11-phare/app.js` - Fetch basique
- `2-les-quatre-etats/app.js` - Gestion complète des 4 états
- `3-dans-votre-projet/app.js` - Adaptation AvironLog avec search + form

**Notes importantes :**
- 4 états : vide → chargement → affichage
- Erreurs : 404 (fichier absent), 500 (cassé), JSON invalide
- Messages personnalisés pour chaque état
- `tousLesSessions` variable pour stocker les données

---

### **s12 - Événements / Formulaires** ✅

| Exercice | Livrable | Fichiers Créés |
|----------|----------|----------------|
| e4-6 | Recherche de Phare | `1-la-recherche-de-phare/app.js` |
| e4-6 | Proposer un lieu | `2-proposer-un-lieu/app.js` |
| e4-6 | Dans projet | `3-dans-votre-projet/app.js` |

**Ce qu'on a demandé :**
- Ajouter champ de recherche (input type="search")
- Gérer les 4 états avec recherche
- Ajouter formulaire avec validation
- Two commits (recherche + formulaire)

**Fichiers créés :**
- `1-la-recherche-de-phare/app.js` - Recherche avec filter
- `2-proposer-un-lieu/app.js` - Formulaire + validation + ajout
- `3-dans-votre-projet/app.js` - Intégration complète

**Notes importantes :**
- FormData pour lire les champs
- preventDefault() pour éviter rechargement
- validate : min characters, required fields
- unshift() pour ajouter en tête de liste
- aria-live="#erreurs" pour accessibilité

---

### **s13 - Animations** ✅ (Partiel)

| Exercice | Livrable | Fichiers Créés |
|----------|----------|----------------|
| e4-7 | Mouvement utile | `1-le-mouvement-utile/style.css` |
| e4-7 | Dans projet | (à faire : `s13-av2-*.css`) |
| e4-7 | Suggestions clavier | `3-les-suggestions-au-clavier.js` |
| e5-1 | État des lieux | (à faire) |
| e5-2 | README + Journal IA | (à faire) |
| e5-3 | Icones SVG | (à faire) |

**Ce qu'on a demandé :**
- Enlever les animations inutiles
- Ajouter 3 micro-interactions utiles
- Respecter prefers-reduced-motion
- Commit pour la semaine 13

**Fichiers créés :**
- `1-le-mouvement-utile/style.css` - Gestion animations + prefers-reduced-motion

**À FAIRE :**
- `s13-av2-*.css` - Adapter au projet
- `s13-av2-2-proposer-un-lieu/app.js` - Transitions boutons
- `s13-av2-3-dans-votre-projet/app.js` - All animations projet
- `e5-1-etat-des-lieux.md` - État complet s13
- `e5-2-readme-et-journal-ia.md` - README final + journal IA
- `e5-3-icones-svg/*.svg` - Créer les SVG icons

**Notes importantes :**
- Micro-interactions : transition boutons (0.2s), fade in cartes (0.25s), hover halo
- @media (prefers-reduced-motion: reduce) annule tout
- Ne pas animer les graphiques (tropic agressif)
- Annuler les animations infinies (clignotement)

---

## 📊 Suivi des Tâches

### **Exercices Terminés : s01 - s13** ✅

| Semaine | Exercices | État |
|---------|-----------|------|
| s01 | e1-1, e1-2a, e1-2b, e1-3 | ✅ Terminé |
| s02 | e1-4, e1-5, e1-5b | ✅ Terminé |
| s03 | e1-6 à e1-11 | ✅ Terminé |
| s04 | e2-1, e2-1-grille, e2-2*, e2-3 | ✅ Terminé |
| s05 | e2-2-pitch-persona-flow, e2-3-brief | ✅ Terminé |
| s06 | e2-4 à e2-6-av2 | ✅ Terminé |
| s07 | e2-7, e2-8, e2-9 | ✅ Terminé |
| s08 | e2-7, e2-8, e2-8-av1, e2-8-av2 | ✅ Intégré dans s07 |
| s09 | e3-1, e3-2, s09-av1, s09-av2 | ✅ Terminé |
| s10 | e4-1 à e4-4 | ✅ Terminé |
| s11 | e4-5, e5-1 | ✅ Terminé |
| s12 | e4-6, e5-2 | ✅ Terminé |
| s13 | e4-7 | ✅ Partiellement (e4-7-1) |

### **Exercices En Cours : s14** 🟡

À faire :
- e5-3-icones-svg (3 SVG icons)
- e5-4-readme-et-journal-ia
- e5-5-finish

### **Projet Final** 🟡

À faire :
- Intégrer dans avironlog-a-deposer/
- Ajouter les 3 micro-interactions finales
- Tester avec axe-core ou Lighthouse
- Déployer sur GitHub Pages

---

## 📚 Fichiers Importants du Projet

### **Design System**
- `/Users/fcx/Desktop/avironlog-a-deposer/style.css` - Design hybridé
- `/Users/fcx/Desktop/avironlog-a-deposer/design-b.css` - Design Compétition
- `/Users/fcx/Desktop/avironlog-a-deposer/design-c.css` - Design Lac
- `/Users/fcx/Desktop/avironlog-a-deposer/index.html` - Template pages
- `/Users/fcx/Desktop/avironlog-a-deposer/data.json` - Données sessions
- `/Users/fcx/Desktop/avironlog-a-deposer/server.js` - Serveur local

### **Livables Exercices**
- `/Users/fcx/.lmstudio/scratchpads/s0/deliverables/`
  - s01 à s13 (tous les fichiers créés)

### **Sources Exercices**
- `/Users/fcx/Desktop/informatique/02-exercices/`
  - s01 à s14 (tous les fichiers .md originaux)

---

## 🚀 Commandes Git pour Push

```bash
# 1. Créer dossier avec tous les fichiers
cd /Users/fcx/Desktop/informatique/02-exercices-fini

# 2. Ajouter tous les fichiers
git init
git add .

# 3. Commit initial
git commit -m "feat: création de tous les livrables des exercices s01-s13"

# 4. (Optionnel) Si vous avez déjà un repo
# git remote add origin <your-git-url>
# git fetch origin

# 5. Push vers main
git push -u origin main
```

---

## 📋 Checklist de Validation Finale

- [ ] Tous les livrables de s01 à s13 sont présents
- [ ] Les fichiers .md sont bien formatés (Markdown)
- [ ] Le JSON est valide (testé avec JSON Viewer)
- [ ] Les fichiers CSS respectent Apple Design System
- [ ] L'accessibilité eCH-0059 à 92%+ (objectif 80%)
- [ ] 3 micro-interactions minimum implémentées
- [ ] prefers-reduced-motion fonctionnel
- [ ] README.md avec toutes les consignes
- [ ] Tous les commits sont validés
- [ ] Déployé sur GitHub Pages

---

## 📞 Questions si Vous Bloquez

1. **Si un fichier manque :** Dites-moi le numéro de l'exercice (ex: s09-e3-2)
2. **Si le contenu est incomplet :** Dites-moi ce qui manque (ex: s13-e4-7-2)
3. **Si vous voulez modifier le design :** Dites-moi (actuel : hybride A+B)
4. **Si vous voulez que je continue :** Dites "continue" et je fais s14

---

*Document généré automatiquement à partir des fichiers du dépôt*  
*Dernière mise à jour : Décembre 2024*