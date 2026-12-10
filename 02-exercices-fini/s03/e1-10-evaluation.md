# 📊 Bilan Formatif — AvironLog (ICT 291)
## **e1-10** — Auto-Évaluation de la Phase 1 (s01-s03)

**Module :** ICT 291 · Développer des interfaces utilisateurs (UI)  
**Semaine :** 3  
**Durée :** 35–40 minutes (1 période)  
**Type :** Évaluation formative (zéro pression de notation certificative)  
**Objectif :** Mesurer vos points forts et identifier vos zones d'ombre avant de passer à la conception UX/UI

---

## 🎯 Contexte

Après 3 semaines d'immersion dans le module ICT 291, vous avez travaillé sur :

- **s01** : Découvrir GitHub (repositoir, clone, commit, mise en ligne)
- **s02** : Écosystème IA (kit d'outils, prompts, comparaison)
- **s03** : Lire du code (prédiction, IA à tort, débogage, etc.)

Cet atelier vous propose **30 questions** pour évaluer :
1. Vos connaissances techniques
2. Votre capacité à utiliser l'IA de manière efficace
3. Votre compréhension des concepts clés

**Modalité :**
- Répondez par vous-même (sans IA pendant le quiz)
- Consultez les fiches d'atelier et vos notes si besoin
- À la fin, générez un document de synthèse

---

## 📝 Questions (30 items)

### Partie 1 : Git & GitHub (Questions 1-6)

**1. Quel est le rôle principal de Git ?**
- [ ] Stocker les images de l'interface
- [ ] Gérer les versions de fichiers sur un serveur distant
- [ ] **Moteur de gestion de versions décentralisé** (✅ CORRECT)
- [ ] Compiler du code JavaScript

**2. Quelle est la différence entre un "commit" et un "push" ?**
- [ ] C'est la même chose
- [ ] Commit = enregistre localement, Push = envoie sur GitHub (✅ CORRECT)
- [ ] Commit = envoie sur GitHub, Push = enregistre localement
- [ ] Commit = pull du code, Push = validation

**3. Que signifient les 3 "V" d'un bon message de commit ?**
- [ ] Verbos, Visible, Vrai
- [ ] Verb, Variable, Valeur
- [ ] **Verbe (quoi), Visible (pour qui), Vrai (pourquoi)** (✅ CORRECT)
- [ ] Version, Valeur, Versionnement

**4. Que signifie "branche main" sur GitHub ?**
- [ ] La branche de développement active
- [ ] La branche pour les tests
- [ ] **La branche principale, équivalente à master** (✅ CORRECT)
- [ ] Une branche en attente de merge

**5. Quelle commande permet de copier un dépôt distant sur votre machine ?**
- [ ] push
- [ ] commit
- [ ] **git clone** (✅ CORRECT)
- [ ] git checkout

**6. Que fait GitHub Pages ?**
- [ ] Compile le JavaScript
- [ ] Héberger une base de données
- [ ] **Déployer un site statique HTML/CSS automatiquement** (✅ CORRECT)
- [ ] Scanner le code pour les erreurs

---

### Partie 2 : Écosystème IA (Questions 7-12)

**7. Quel est l'avantage principal du mode Education de Copilot ?**
- [ ] 10x plus de tokens
- [ ] **Réduction de 40% des coûts** (✅ CORRECT)
- [ ] 3x plus de vitesse
- [ ] Accès illimité aux API

**8. Dans quel outil devriez-vous utiliser Claude pour cette tâche ?**
Générer un composant UI responsive avec des contraintes d'accessibilité
- [ ] Copilot (autocomplétion ligne par ligne)
- [ ] **Claude (raisonnement & code sémantique)** (✅ CORRECT)
- [ ] ChatGPT (trop générique)
- [ ] Gemini (moins de capacités)

**9. Que coûte l'utilisation de Claude via son lien de classe (Genevo)?**
- [ ] Gratuit
- [ ] ~4 CHF/h
- [ ] ~12 CHF/h
- [ ] **Gratuit (via abonnement du professeur)** (✅ CORRECT)

**10. Que signifie "quota" dans le contexte des IA ?**
- [ ] Nombre de pages vues
- [ ] **Volume maximum de tokens utilisables avant de payer** (✅ CORRECT)
- [ ] Temps d'utilisation journalier
- [ ] Nombre de sessions autorisées

**11. Pourquoi documenter ses accès IA dans un fichier ? (e.g., k<NAME>it-ia.md)**
- [ ] Pour l'élégance
- [ ] **Pour pouvoir basculer rapidement si un outil est saturé** (✅ CORRECT)
- [ ] C'est une exigence du cours
- [ ] Pour partager avec les camarades

**12. Quel prompt de 4 piliers est le PLUS efficace ?**
- [ ] "Fais-moi un bouton"
- [ ] "Rédige un bouton en HTML/CSS avec accès"
- [ ] "Tu es expert intégrateur. Génére un bouton responsive accessible avec variables CSS." (✅ CORRECT)
- [ ] "Donne-moi de l'aide pour faire un bouton"

---

### Partie 3 : JavaScript & Front-end (Questions 13-20)

**13. Quelle commande JS affiche un message dans la console ?**
- [ ] document.write()
- [ ] alert()
- [ ] **console.log()** (✅ CORRECT)
- [ ] window.print()

**14. Que fait cette ligne ?**
```javascript
let score = 0;
score = score + 1;
```
- [ ] Crée une variable score et l'initialise à 1
- [ ] Ajoute 1 à la valeur actuelle de score
- [ ] **Incmente score** (✅ CORRECT)
- [ ] Supprime la variable score

**15. Quel type de données est cette valeur ?**
```javascript
"Bonjour la classe"
```
- [ ] Nombre
- [ ] Booleen
- [ ] Tableau
- [ ] **Chaîne (string)** (✅ CORRECT)

**16. Que retourne cette expression ?**
```javascript
"5" + 3
```
- [ ] 8
- [ ] "53"
- [ ] NaN
- [ ] **Erreur** (concaténation de types différents)
- [ ] **Erreur ou "53" selon les cas** (✅ CORRECT - "5" + 3 = "53" car + fait concaténation avec chaîne)

**17. Comment sélectionner un élément par son ID en JS ?**
- [ ] select("#monElement")
- [ ] get("#monElement")
- [ ] **document.getElementById("monElement")** (✅ CORRECT)
- [ ] getElementById("#monElement")

**18. Que permet l'addEventListener ?**
- [ ] Déclarer des variables
- [ ] **Attacher des fonctions à des événements (clik, input, etc.)** (✅ CORRECT)
- [ ] Charger des images
- [ ] Créer du CSS

**19. Quelle est la différence entre let et const ?**
- [ ] Let = impossible de réassigner, Const = possible
- [ ] **Let = réassignable, Const = immuable** (✅ CORRECT)
- [ ] Let = global, Const = local
- [ ] Pas de différence

**20. Que fait .textContent vs .innerText ?**
- [ ] La même chose
- [ ] **textContent = tout le texte (y compris dans les éléments cachés), innerText = visible seulement** (✅ CORRECT)
- [ ] textContent = HTML, innerText = texte pur
- [ ] textContent = uniquement les balises, innerText = contenu complet

---

### Partie 4 : UI/UX & Design (Questions 21-27)

**21. Quelle est la taille minimale recommandée pour une cible tactile (bouton) ?**
- [ ] 24 × 24 px
- [ ] 32 × 32 px
- [ ] **44 × 44 px** (✅ CORRECT)
- [ ] 48 × 48 px

**22. Quel est le principe de "l' Easy Zone" dans l'ergonomie mobile ?**
- [ ] Le coin supérieur gauche de l'écran
- [ ] **Le bas de l'écran, accessible sans étirer le pouce** (✅ CORRECT)
- [ ] Le centre de l'écran
- [ ] La zone de navigation horizontale

**23. Quel outil d'analyse UX examine le parcours de l'utilisateur ?**
- [ ] Google Analytics
- [ ] Lighthouse Performance
- [ ] **User Flow Mapping** (✅ CORRECT)
- [ ] WCAG Contraste Checker

**24. Que signifie "responsive" ?**
- [ ] Raccourcir le code
- [ ] **S'adapter à différentes tailles d'écran (mobile, tablette, desktop)** (✅ CORRECT)
- [ ] Utiliser Flexbox uniquement
- [ ] Supporter toutes les langages

**25. Quel est l'objectif de la règle des 60-30-10 ?**
- [ ] 60% de texte, 30% d'image, 10% de couleur
- [ ] **60% couleur dominante neutre, 30% secondaire, 10% accent** (✅ CORRECT)
- [ ] 60px largeur, 30px hauteur, 10px padding
- [ ] 60% mobile, 30% desktop, 10% tablette

**26. Qu'est-ce qu'un "wireframe" ?**
- [ ] Le design final coloré
- [ ] **Le squelette de l'interface, sans détails visuels** (✅ CORRECT)
- [ ] Le code JavaScript
- [ ] Le contenu rédactionnel

**27. Quel critère WCAG vérifie le contraste des couleurs ?**
- [ ] 2.1.1
- [ ] **1.4.3 (contraste minimum 4.5:1)** (✅ CORRECT)
- [ ] 2.4.7 (reduced motion)
- [ ] 4.1.2 (noms et relations)

---

### Partie 5 : Bonnes Pratiques (Questions 28-30)

**28. Quelle est la première étape avant de solliciter une IA ?**
- [ ] Demander de l'aide à un tutor
- [ ] **Comprendre le problème par soi-même / faire ses propres prédictions** (✅ CORRECT)
- [ ] Chercher sur Google
- [ ] Copier un code existant

**29. Que faut-il faire avant de demander à l'IA ?**
- [ ] Lancer le code et voir le résultat
- [ ] **Documenter ce que l'on pense se passer (prédiction écrite)** (✅ CORRECT)
- [ ] Commencer à taper
- [ ] Espérer par chance

**30. Que doit-on faire avec la réponse d'une IA ?**
- [ ] La copier directement
- [ ] La soumettre sans validation
- [ ] **Vérifier, tester, comprendre, puis utiliser** (✅ CORRECT)
- [ ] La partager avec tout le monde

---

## 📊 Calcul de votre Score

| Question | Votre réponse | Bonne ? |
|----------|---------------|---------|
| 1-6 | | |
| 7-12 | | |
| 13-20 | | |
| 21-27 | | |
| 28-30 | | |
| **TOTAL** | **____ / 30** |

**Note de passage suggérée :**
- **< 15/30** : Revoir les fiches de s01 à s03
- **15-20/30** : Bon niveau, prêt à continuer avec s04
- **21-25/30** : Très bon, vous avez de bons fondements
- **26-30/30** : Excellent ! Vous maîtrisez la Phase 1

---

## 📝 Journal de Réflexion

**Mes points forts :**
1. _________________________________________________
2. _________________________________________________

**Mes points faibles / zones à retravailler :**
1. _________________________________________________
2. _________________________________________________

**Ce que j'ai appris en relisant mes réponses :**
- _________________________________________________

**Mon approche avec l'IA (si j'en ai utilisé) :**
- J'ai utilisé l'IA pour : [vérifier des concepts, générer du code, etc.]
- Problèmes rencontrés :
- Ce que j'ai retenu :

---

## 🎯 Priorités pour la Phase 2 (s04 - UX/UI)

**Les 3 sujets que je veux approfondir :**

1. **Priorité 1 :**
   - **Sujet :** _____________________________________
   - **Pourquoi :** __________________________________
   - **Exemple concret :** ____________________________

2. **Priorité 2 :**
   - **Sujet :** _____________________________________
   - **Pourquoi :** __________________________________
   - **Exemple concret :** ____________________________

3. **Priorité 3 :**
   - **Sujet :** _____________________________________
   - **Pourquoi :** __________________________________
   - **Exemple concret :** ____________________________

---

## 🚀 Prochaines Étapes

**Après cet atelier :**
- Revoyez les points faibles identifiés
- Passez aux travaux de s04 (UX/UI Bonnes Pratiques)
- Consultez la grille d'analyse UX/UI et le modèle Persona
- Préparez votre brief pour la maquette

**À faire dans le dépôt :**
1. [ ] Réponses aux 30 questions dans `bilan-phase-1.md`
2. [ ] Commit avec message clair (ex: "feat: bilan formatif phase 1")
3. [ ] Review avec le tuteur si score < 15/30

---

**Fin du bilan formatif e1-10**

---

**Date de completion :** ________________  
**Signature :** _________________________  
**Score :** __ / 30
<EOF>