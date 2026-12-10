# 🗺️ Modèle User Flow — AvironLog (ICT 291)
## **e2-2** — User Flow : Flow Utilisateur Complexe

**Module :** ICT 291 · Développer des interfaces utilisateurs (UI)  
**Semaine :** 5  
**Durée :** 15-20 minutes  
**Objectif :** Cartographier le parcours utilisateur complet avec ses 4 états

---

## 🎯 Qu'est-ce qu'un User Flow ?

**Définition :** Une carte qui montre TOUTES les manières dont un utilisateur peut naviguer dans une application.

**À ne pas confondre :**
- ❌ **User Flow** : Un arbre à états (TOUS les chemins possibles, y compris les erreurs)
- ❌ **User Journey** : Une expérience linéaire (seul chemin idéal)
- ❌ **Wireframe** : Un seul écran statique

**Usage :**
- Avant de dessiner les écrans
- Pour identifier les "trous" (pas de chemin vers une fonction)
- Pour anticiper les erreurs
- Pour documenter la navigation
- Avant de coder (la roadmap)

---

## 📝 Format : Arbre d'États

```
[Écran d'arrivée]
│
├─ Chemin 1 (succès)
│  ├─ Écran 1
│  │  ├─ Écran 1.1
│  │  │  └─ ...
│  │  └─ Écran 1.2
│  └─ ...
│
├─ Chemin 2 (échec / erreur)
│  ├─ Écran d'erreur
│  │  └─ Retour à Écran 1
│  └─ ...
│
└─ Chemin 3 (contingent)
   ├─ Si [condition]
   │  ├─ Écran A
   │  └─ ...
   └─ Si [autre condition]
      └─ Écran B
```

---

## 🗂️ Éléments du Flow

### **1. État (State)**
Chaque noeud dans l'arbre. Exemples :
- **Écran initial** (lorsque l'utilisateur arrive)
- **Écran idéal** (l'utilisateur a fait ce qu'il voulait)
- **Écran de chargement** (l'application est en train de faire quelque chose)
- **Écran d'erreur** (ça a planté)
- **Écran de vide** (l'utilisateur n'a pas de données)
- **Écran de succès** (le formulaire a été soumis)

### **2. Transitions (Flèches)**
Les liens entre les états. Exemples :
- **Click** : l'utilisateur clique sur un bouton
- **Input** : l'utilisateur a tapé quelque chose
- **Timeout** : l'application a attendu X secondes
- **Auto** : sans intervention utilisateur (ex : timeout auto-départ)

### **3. Conditions (Branches)**
Les critères qui dirigent le flow :
- **Si X est présent** → branche A
- **Si X est vide** → branche B
- **Si X > Y** → branche C
- **Si [condition booléenne]** → oui/non

### **4. Actions**
Ce qui se passe en changeant d'état :
- **Navigation** : vers quel écran ?
- **Modification** : changement de données (ex : ajouter une session)
- **Feedback** : quelle notification ? (ex : "Chargement...", "Succès !")
- **Mise à jour** : rafraîchissement d'écran

---

## 📋 Template du Flow

```markdown
# User Flow : [Titre du parcours]

## 🎯 Contexte

**Entrée :**
- Qui : [Persona qui commence]
- État initial : [Quelle est la situation au départ]
- Objectif : [Qu'est-ce que l'utilisateur veut accomplir ?]
- Ce qui peut dévier : [Erreurs, données manquantes, timing, etc.]

**Sortie :**
- Résultat attendu : [État final idéal]
- Cas d'erreur possible : [Quelles erreurs peuvent survenir]
- Durée estimée : [Temps moyen pour arriver à l'objectif]

---

## 🗺️ Carte du Flow

Commencez ici :
> [Écran de départ]

**Étape 1 :** [Nom de l'écran]
- **État :** [initial / chargement / idéal / vide / erreur / succès]
- **Entrées :** [Ce que l'utilisateur amène]
- **Sorties :**
  - Si [condition] → [Écran X]
  - Sinon → [Écran Y]
- **Actions :** [feedback, navigation, modification]
- **Temps moyen :** ___ sec

  ├─ Sous-étape 1.1 : [Nom]
  - **État :** [...]
  - **Transitions :** [...]
  
  └─ Sous-étape 1.2 : [...]
    ...

**Étape 2 :** [Nom]
- **État :** [...]
- **Transitions :** [...]
  - Si [cond] → [Écran]
- **Actions :** [...]

**Étape 3 :** [...]
  ...

## 📊 Arbre Visuel

```
[État de départ]
│
|-- Chemin idéal (succès)
   |-- Écran 1 (chargement en 1.5s)
      |-- Écran 2 (idéal, utilisateur arrive)
         |-- Écran X (action secondaire, 30% du temps)
         └── Écran Y (action principale, 70%)
   
   -- Sous-chemins (déviations possibles)
      |-- Si [donnée X absente] → Écran "complétez X"
      |-- Si [donnée X > Y] → Écran "votre X est trop élevé"
      |-- Si [chargement > 3s] → Écran "trop long"
   
-- Chemin erreur (échec)
   |-- Écran "erreur : [cause]" (à l'étape N)
      |-- Si [cause = données] → Écran "complétez les données"
      |-- Si [cause = connexion] → Écran "réessayez plus tard"
   
   -- Redirection (après retour)
      |-- Retour à Écran 1 avec erreur X
         |-- Écran "essai de réessa"
      └── Retour à [Écran de départ]

-- Chemin contingent (variables selon l'utilisateur)
   |-- Si [utilisateur = admin] → Écran admin
   |-- Si [données X pré-existantes] → Écran "continuer"
   └── Si [nouveau] → Écran "création"
```

---

## 📋 Détail des Écrans

| Écran | Type | Éléments clés | Entrées | Sorties | Feedback | Temps moyen |
|-------|------|---------------|---------|---------|----------|-------------|
| Écran 1 | initial/chargement/idéal | Liste des éléments | X, Y | Écran 2, Écran 3 | Chiffre/Texte | ___ sec |
| Écran 2 | ... | ... | ... | ... | ... | ___ sec |

**Transitions :**
- De Écran 1 vers Écran 2 : [Condition] → [Probabilité : ___%]
- De Écran 1 vers Écran 3 : [Condition] → [Probabilité : ___%]

**Feedback par transition :**
- Écran 1 → Écran 2 : "Chargement en cours..." (300ms), puis "Bienvenue ! Vos données sont prêtes"
- Écran 1 → Écran 3 : "Aucune donnée trouvée. Voulez-vous en créer une ?"

---

## 🔍 Analyse des États

### Écran : [Nom]

| Type d'état | Pourcentage | Pourquoi |
|-------------|------------|----------|
| Initial | ___% | État d'arrivée (première fois) |
| Chargement | ___% | Données en cours de chargement (fetch, API) |
| Idéal | ___% | Tout fonctionne comme prévu |
| Vide | ___% | L'utilisateur n'a pas de données |
| Erreur | ___% | Une erreur s'est produite (timeout, 404, 500) |
| Succès | ___% | L'action a été validée |

**État dominant :** [Le plus fréquent]

**États critiques (à bien gérer) :**
1. [État à bien gérer] : [Raison]
2. [...]
3. [...]

---

## 🎯 Points d'Attention

**Points de blocage (friction) :**
1. [Où l'utilisateur risque de se bloquer]
   - **Pourquoi :** [Raison]
   - **À anticiper :** [Solution]
   - **Probabilité :** [___%]

**Points d'erreur :**
1. [Où l'application peut planter]
   - **Cause :** [Raison]
   - **À anticiper :** [Message d'erreur + bouton retour]

**Transitions critiques :**
1. [Transition importante] : [Pourquoi]
   - **Feedback à fournir :** [Quoi]

**Champs obligatoires (si formulaire) :**
1. [Champ A] - Obligatoire (message d'erreur spécifique)
2. [Champ B] - Recommandé

---

## ✅ Checklist de Validation

Votre user flow est validé si :
- [ ] L'arbre est **complet** (tous les chemins possibles)
- [ ] L'arbre est **réaliste** (seulement les chemins plausibles)
- [ ] Les **4 états sont gérés** (initial, chargement, idéal, erreur)
- [ ] Les **conditions sont testables** (pas de "si ça va")
- [ ] Les **feedbacks sont clairs** (pas de "OK", pas de loading statique)
- [ ] Les **déviations** (si X, sinon Y) sont documentées
- [ ] Le **temps total** est réaliste (< 30s pour une action simple)
- [ ] **Pas de chemin menant à l'impasse** (pas de point sans retour)

**À éviter :**
- ❌ "Si l'utilisateur veut" (trop vague)
- ❌ "Si ça marche" (pas testable)
- ❌ "Si X est vrai" (pas de critère mesurable)

**À privilégier :**
- ✅ "Si X est null ou vide" (testable)
- ✅ "Si X > 5000m" (comparaison)
- ✅ "Si [code erreur] = 404" (mesure)

---

## 💡 Exemple Simplifié

```
[Connexion]
│
├─ Utilisateur connecté (token valide)
   │
   ├─ Données disponibles
   │  └── Écran d'accueil (idéal)
   │      ├── Mon dashboard (stats principales)
   │      │   ├── Si données > 0 → Afficher les cartes
   │      │   │   └── Si chargement OK → Liste des sessions
   │      │   └── Si pas de données → "Créer une session"
   │      └── [Menu principal]
   │
   └─ Données incomplètes
      └── Écran "Votre profil est incomplet"
          ├── Complétez email ou nom
          └── Retour [Connexion]

└─ Utilisateur non connecté
   │
   ├─ Première connexion
   │  ├── Écran "S'inscrire"
   │  │   ├── Si formulaire valide → Écran "Confirmation"
   │  │   │   └── Écran "Votre compte est créé"
   │  │   └── Si erreur (email déjà existant) → Écran "Email déjà pris"
   │  └── Retour [Connexion]
   │
   └─ Connexion échouée
      ├── Écran "Identifiants incorrects"
      │   └── Retenter
      └── Après 3 échecs → Écran "Contactez le support"
```

---

## 📊 Arborescence Hiérarchique

```
root
│
├─ Connexion
│  ├─ [login.html]
│  │   ├─ → [chargement...]
│  │   ├─ → [login.html] (timeout, bouton retenter)
│  │   └─ → [dashboard.html] (succès)
│  │
│  └─ Inscription
│     ├─ [inscription.html]
│     │   ├─ → [chargement...]
│     │   ├─ → [inscription.html] (email déjà existant)
│     │   ├─ → [inscription.html] (email invalide)
│     │   └─ → [confirmation.html]
│     │       └─ → [onboarding.html]
│     │
│  └─ [reset-password.html]
│     └─ → [dashboard.html]
│
└─ [dashboard.html]
   ├─ Menu principal
   │   ├─ [accueil.html] → [chargement...] → [ideal.html] ou [vide.html]
   │   ├─ [sessions.html] → [chargement...] → [ideal.html] ou [vide.html]
   │   ├─ [profil.html] → [chargement...] → [ideal.html] ou [complet.html]
   │   └─ [paramètres.html]
   │
   └─ [logout.html]
       └─ → [ Connexion ]
```

---

## 📝 Pour Votre Projet (AvironLog)

```markdown
# User Flow : Connexion → Dashboard

## 🎯 Contexte

**Entrée :**
- Persona : Arthur ou Utilisateur non connecté
- État initial : L'utilisateur arrive sur l'application (landing page ou appel direct)
- Objectif : Atteindre l'écran de dashboard principal (voir ses données)
- Ce qui peut dévier : 
  - Compteur de tentative (max 3 erreurs)
  - Données non disponibles (timeout, API down)
  - Email non vérifié
  - Necessité de créer un compte

**Sortie :**
- Résultat attendu : Écran "Dashboard" avec données personnelles (dashboard.html)
- Cas d'erreur possible : Écran "Connexion échouée" ou "Compte non trouvé"
- Durée estimée : 5-15 secondes (si tout va bien)

---

## 🗺️ Carte du Flow

Commencez ici :
> [Landing page / Splash screen]

**Étape 1 :** Écran d'identification (login)

**État :** initial (si c'est la première fois), ou chargement si déjà en cours

**Transitions :**
- Si email existe → Écran "Connexion"
- Si email n'existe pas → Écran "Inscription"
- Si email invalide → Écran "Erreur email"

**Actions :**
- Afficher le logo AvironLog
- Afficher les boutons "Connexion" et "Créer un compte"
- Si utilisateur déjà connecté dans localStorage → aller à [Dashboard]
- Feedback : logo animé (3s), texte "Connexion" / "Inscription"

---

**Étape 2 :** Écran "Connexion"

**État :** initial (si nouveau), ou chargement (si email existe)

**Transitions :**
- Si email existe dans la BDD → Écran "Mot de passe"
- Si email n'existe pas → Écran "Inscription" (rediriger)
- Si email existe mais mot de passe faux → Écran "Erreur credentials"

**Actions :**
- Checkbox "Se souvenir de moi"
- Lien "Mot de passe oublié ?"
- Bouton "Se connecter"
- Feedback : loading spinner (1-3s), ou message "Email trouvé" / "Inscrivez-vous"

**Validation :**
- Email : format email (regex), obligatoire
- Mot de passe : min 8 chars, 1 chiffre, obligatoire

**Temps moyen :** 3-5 secondes (si trouvé)

---

**Étape 3 :** Écran "Mot de passe" (si mot de passe oublié)

**État :** initial

**Transitions :**
- Si email envoyé → Écran "Email envoyé"
- Si email non trouvé → Écran "Email non trouvé"

**Actions :**
- Champ email
- Bouton "Renvoyer le lien"
- Feedback : "Vérifiez vos emails" + bouton "Retour"

**Temps moyen :** 3-5 secondes

---

**Étape 4 :** Écran "Inscription"

**État :** initial

**Transitions :**
- Si formulaire complet et valide → Écran "Chargement création"
- Si email déjà existant → Écran "Email déjà pris"

**Actions :**
- Champs : Nom, Email, Mot de passe, Code promo (optionnel)
- Checkbox "Les conditions d'utilisation"
- Bouton "S'inscrire"
- Feedback : 
  - Si fields in valid → messages d'erreur inline
  - Loading skeleton pendant 1-3s
  - Si succès → Écran "Compte créé !", puis rediriger à [Connexion]

**Validation :**
- Nom : 2-20 chars, obligatoire
- Email : format email
- Mot de passe : min 8 chars, 1 majuscule, 1 chiffre, 1 special
- Checkbox "Conditions" : obligatoire

---

**Étape 5 :** Écran "Dashboard" (idéal)

**État :** idéal (si login réussi), ou chargement (fetch en cours), ou vide (aucune session), ou erreur (API down)

**Transitions :**
- Si fetch OK → Écran "Dashboard" avec cartes
- Si fetch timeout → Écran "Erreur réseau"
- Si aucun compte → Écran "Créez votre profil"

**Actions :**
- Charger les données depuis l'API (/api/me)
- Afficher :
  - Card "Bonjour, [Nom]"
  - Card "Statistiques de la semaine" (graph)
  - Card "Sessions récentes" (liste)
  - Bouton "Ajouter une session" (en bas, gros)
- Feedback : loading skeleton, puis animations d'entrée des cartes

**Validation :**
- Données utilisateur (nom, email)
- Sessions existantes (count > 0)
- Permissions (si access needed)

**Temps moyen :** 3-5 secondes (fetch + render)

---

**Étape 6 :** Écran "Session ajoutée"

**État :** succès

**Transitions :**
- Si données validées → Écran "Dashboard" (rechargé)
- Si validation échouée → Écran "Erreur"

**Actions :**
- Afficher message "Session enregistrée avec succès !" + icon check
- Bouton "Continuer"
- Animation : slide in, fade out message
- Notification (toast) en haut : "Enregistré ! Redirection..."

**Validation :**
- Au moins un champ requis (nom session, durée)
- Données cohérentes (durée vs distance)

---

**Étape 7 :** Écran "Erreur" (generic)

**État :** erreur

**Transitions :**
- Si erreur réversible → Bouton "Retenter"
- Si erreur irréversible → Bouton "Retour à l'accueil"

**Actions :**
- Afficher le message d'erreur (claire, pas de code technique)
- Icone d'erreur
- Bouton d'action (retenter, retour, contact)
- Feedback : vibration (mobile), son "erreur" (optionnel)

**Validation :**
- Code d'erreur : 400, 401, 403, 404, 500, etc.
- Cause humaine : "Email invalide", "Connexion échouée", "Fichier non trouvé"

**Temps :** 5-10 secondes (feedback rapide, pas de blocage)

---

## 📊 Arbre Hiérarchique (simplifié)

```
root
│
└─ app.html
   └─ routing.js
      ├─ [Connexion]
      │  ├─ (email existe) → [Mot de passe]
      │  │  ├─ (password OK) → [Login OK → Dashboard]
      │  │  └─ (password faux) → [Erreur credentials → Retenter]
      │  ├─ (email n'existe) → [Inscription]
      │  │  ├─ (formulaire valide) → [Chargement] → [Compte créé → Dashboard]
      │  │  └─ (email déjà pris) → [Email déjà existant → Retour Connexion]
      │  └─ (timeout) → [Retenter / Contact]
      │
      ├─ [Dashboard]
      │  ├─ (fetch OK) → [Dashboard idéal]
      │  │  ├─ (données > 0) → [Liste des sessions + Bouton Ajouter]
      │  │  └─ (données = 0) → [Message "Créez votre première session"]
      │  │
      │  ├─ (fetch échec) → [Erreur réseau]
      │  │  └─ [Retenter]
      │  │     ├─ (OK) → [Dashboard]
      │  │     └─ (timeout x 3) → [Contact support]
      │  │
      │  └─ (aucune session) → [Créer une session]
      │
      ├─ [Ajouter session]
      │  ├─ (données complètes) → [Saisie en cours...]
      │  │  ├─ (succès) → [Session enregistrée → Dashboard]
      │  │  └─ (échec validation) → [Erreurs inline → Retenter]
      │  └─ (données incomplètes) → [Champs obligatoires requis]
      │
      └─ [Profil] (si menu nav)
         ├─ (profile complet) → [Dashboard Profil]
         └─ (complet partiel) → [Complétez votre profil]
```

---

## ✅ Recommandations

**À faire :**
- Priorisez les chemins "courts" (moins de clics)
- Assurez qu'il y a TOUJOURS un chemin de retour (pas d'impasse)
- Gérez les états de chargement ET d'erreur (pas de freeze écran)
- Si formulaire multi-champs, validez au fur et à mesure (pas de surprise à la fin)

**À éviter :**
- Pas de "page de confirmation" si succès direct possible
- Pas de "retour à l'accueil" si redirection à une action de rattrapage possible
- Pas de "loading forever" (timeout à 5s max)

---

**Fini ! Votre user flow est prêt.**

---

**Date de création :** ________________  
**Signé :** _________________________
<EOF>