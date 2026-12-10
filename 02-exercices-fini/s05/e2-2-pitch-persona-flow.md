# 🎭 Modèle Pitch-Persona-Flow — AvironLog (ICT 291)
## **e2-2** — Le Triplet UX : Pitch + Persona + Flow

**Module :** ICT 291 · Développer des interfaces utilisateurs (UI)  
**Semaine :** 5  
**Durée :** 30-40 minutes  
**Objectif :** Créer les 3 composants UX de base (pitch, persona, flow) pour un projet d'application

---

## 🎯 Contexte Général

**Document unique** qui combine les 3 éléments :
1. **Pitch** : Pourquoi cette app, pour qui, quel bénéfice
2. **Persona** : Qui est l'utilisateur, ses besoins, ses frustrations
3. **Flow** : Comment l'utilisateur navigue, avec quelles données

**Usage :**
- Présentation au client
- Validation pré-conception
- Référence pour les semaines suivantes (s06-s09)

---

## 📝 Structure du Document

```markdown
# [Nom de l'Application] - Triplet UX
**Semaine :** 5  
**Date :** JJ/MM/AAAA  
**Version :** 0.1 (v1 après s09)

---

## 🎯 1. Pitch

[Collez ici la version longue du pitch (3-5 phrases)]

**Objectif :** Résumer l'orientation de l'application en 3-5 lignes.  
**À retenir :** Qui, Quoi, Pourquoi, Différenciateur.

---

## 🎭 2. Persona : [Nom du Persona]

[Collez ici la version complète du persona (à partir de e2-2-modele-persona.md)]

**Objectif :** Documenter un utilisateur fictif avec des données comportementales précises.  
**À retenir :**
- Profil démographique léger (âge, rôle, appareil)
- Modèle mental (besoins, frustrations, attentes)
- Comportements d'usage (appareil, tactile, navigation)
- Tolérance à l'échec (temps d'attente, types d'erreurs)
- Préférences (couleurs, animations, accessibilité)

---

## 🗺️ 3. User Flow

[Collez ici la version du flow principal (à partir de e2-2-modele-user-flow.md)]

**Objectif :** Cartographier tous les chemins possibles, depuis l'entrée jusqu'au succès.  
**À retenir :**
- Écran de départ (qui, depuis où)
- États possibles (initial, chargement, idéal, vide, erreur)
- Transitions (clik, input, timeout)
- Branches (conditions : si X alors Y)

---

## 📊 Synthèse Croisée (Important !)

### Cohérence entre les 3 éléments

| Éléments | Pitch | Persona | Flow | Consistent ? |
|----------|-------|---------|------|--------------|
| **Qui** | [Persona from pitch] | [Nom du persona] | [Qui commence le flow] | ✅ / ❌ |
| **But** | [Objectif from pitch] | [Objectif principal] | [État final] | ✅ / ❌ |
| **Diff** | [Différenciateur from pitch] | [Frustrations] | [Problèmes anticipés] | ✅ / ❌ |

**Verdict :**
- **Consistant :** ✅ Les 3 éléments racontent la même histoire
- **Inconsistent :** ❌ Il faut aligner l'élément le plus faible

**Alignements recommandés :**
1. [Si persona objectif != pitch objectif, corriger l'un ou l'autre]
2. [Si flow état final != pitch objectif, ajouter l'écran manquant]
3. [Si pitch différenciateur != persona frustration, reviser le pitch]

---

## 🎯 Points Clés pour le Designer

### À partir du Pitch
- **Ce qui compte (top 3) :**
  1. [Fonctionnalité critique #1]
  2. [Fonctionnalité critique #2]
  3. [Fonctionnalité critique #3]

### À partir du Persona
- **Ce qu'il veut voir (priorisé) :**
  1. [Écran EcranX avec élément Y]
  2. [Bouton ActionZ visible]
- **Ce qui le bloque (frustrations) :**
  1. [Flux X trop long]
  2. [Erreur Y sans feedback]
  3. [Données Z trop complexes]
- **Son appareil :** [iPhone, 15 pouces, 3 doigts, pouce bas, etc.]
- **Son contexte :** [Mains mouillées, une seule main, lumière tamisée]
- **Sa tolérance :** [Max 2s de chargement, max 3 clics, etc.]

### À partir du Flow
- **Écrans critiques :**
  - [Écran A] : Point d'entrée principal
  - [Écran B] : Où l'utilisateur se trouve souvent
  - [Écran C] : Écran de conversion (ex : inscription)
- **Transitions critiques :**
  - [Écran X → Écran Y] : Point de friction important
  - [Écran Z → Écran Erreur] : Point de retour
- **États critiques :**
  - Écran principal : 70% idéal, 20% chargement, 5% vide, 5% erreur

---

## 📋 Checklist de Validation (Globale)

Votre Triplet est validé si :

**Pitch :**
- [ ] 3-5 phrases max
- [ ] Commence par "Pour [QUI]"
- [ ] Dit "Qui fait [ACTION]"
- [ ] Finit par "Grâce à [AVANTAGE]"
- [ ] Pas de subjectif ("cool", "unique")
- [ ] Correspond au persona (même identité, même objectif)

**Persona :**
- [ ] Profil démographique léger (3 max)
- [ ] Modèle mental : croyances, attentes, frustrations (top 3 de chaque)
- [ ] Comportements d'usage : appareil, tactile, navigation, temps
- [ ] Tolérance : temps max, types d'erreurs
- [ ] Besoins d'interface : top 3 pour le designer
- [ ] Pas de "tout le monde" ou "utilisateur type"
- [ ] Correspond au pitch (même identité, même objectif principal)

**Flow :**
- [ ] Commence au début du parcours (login, landing)
- [ ] Arbre complet (pas de chemin mort)
- [ ] Tous les états gérés (initial, chargement, idéal, vide, erreur)
- [ ] Transitions avec conditions (si X alors Y)
- [ ] Feedback par transition (pas de "passer silence")
- [ ] Temps de transition réaliste (<30s)
- [ ] Correspond au persona (appareil, navigation, temps)
- [ ] Correspond au pitch (même objectif final)

**Coherence Globale :**
- [ ] Pitch persona flow = même histoire
- [ ] Personna objectif = Flow état final
- [ ] Pitch différenciateur = Flow point fort (pas seulement features)

---

## 📖 Exemple de Format de Delivery

```
# Triplet UX - AvironLog

## 0. Pitch (3-5 lignes)

[VERSION COMPLETE DU PITCH ICI - 3 à 5 phrases]

**Pour mémoire :**
- Qui : [Qui précis]
- But : [Quoi concret]
- Différenciateur : [Pourquoi vous]

---

## 1. Persona

## 💻 Informations techniques
- Âge : 15
- Rôle : [Utilisateur / Admin / Spectateur]
- Appareil : iPhone 15
- Niveau : [Débutant / Intermédiaire / Avancé]
- Fréquence : 3-4x/semaine

## 🎯 Objectifs principaux
1. **[OBJECTIF 1]** : [Description]
   - Pourquoi c'est important : [Bénéfice]
   
2. **[OBJECTIF 2]** : [...]
   - Pourquoi : [...]
   
3. **[OBJECTIF 3]** : [...]
   - Pourquoi : [...]

## 🧠 Modèle mental
- **Ce que je pense savoir (croyances) :**
  - "[Croyance 1]"
  - "[Croyance 2]"
  - "[Croyance 3]"

- **Mes attentes (top 3) :**
  - "Que [attentes]"
  - "Que [attentes]"
  - "Que [attentes]"

- **Mes frustrations (top 3) :**
  - "[Frustration 1]"
  - "[Frustration 2]"
  - "[Frustration 3]"

## 📱 Comportements d'usage
- **Appareil :** [iPhone 15 Pro, etc.]
- **Tactile :** [Tap, swipe, long press]
- **Main :** [Une main / Deux mains]
- **Zone pouce :** [Bas / Centre / Haut]

## ⚠️ Tolérance à l'échec
- **Chargement :** Max ___ secondes
- **Erreurs :** [Type d'erreurs + comportement attendu]

## 🎨 Préférences (par défaut)
- **Thème :** [Sombre / Clair / Système]
- **Animations :** [Activées / Désactivées]
- **Contraste :** [Standard / Élevé]

## 🧭 Besoins d'interface (pour le designer)
- **Écran principal :**
  - "Doit afficher [élément] en haut"
  - "Doit avoir le bouton [action] visible"
  
- **Écrans critiques :**
  - "[Écran X] : doit contenir Y, Z"
  - "[Écran Y] : doit permettre de faire X"
  
- **Actions prioritaires :**
  - "[Action 1] : accessible en X clics max"
  - "[Action 2] : doit être visible"

---

## 2. User Flow

## Contexte du parcours
- **Départ :** [Où commence l'utilisateur]
- **Objectif :** [Qu'est-ce qu'il veut accomplir]
- **Durée estimée :** ___ secondes

## Arbre du Flow (visuel ou texte)

```
[Écran de départ]
│
├─ Si [condition A]
│  └── Écran [X]
│      ├── ...
│      └── ...
│
└─ Si [condition B]
   └── Écran [Y]
       ├── ...
       └── ...
```

## Détail des Écrans

| Écran | État | Entrées | Transitions | Actions | Temps |
|-------|------|---------|-------------|---------|-------|
| Écran 1 | [state] | [inputs] | [transitions] | [feedback] | ___s |
| Écran 2 | [state] | [inputs] | [transitions] | [feedback] | ___s |
| ... | ... | ... | ... | ... | ... |

## États Possibles

| Écran | Initial | Chargement | Idéal | Vide | Erreur | Succès |
|-------|--------|------------|-------|------|--------|--------|
| Écran 1 | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |
| Écran 2 | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |

---

## 3. Coherence & Alignements

### Comparaison Pitch-Persona-Flow

| Dimension | Pitch | Persona | Flow | Alignement |
|-----------|-------|---------|------|------------|
| Identité | [Qui dit le pitch] | [Nom du persona] | [Qui commence] | ✅ / ❌ |
| Objectif | [Quoi du pitch] | [Objectif principal] | [État final] | ✅ / ❌ |
| Friction | [Diff du pitch] | [Frustrations] | [Points de blocage] | ✅ / ❌ |

### Divergences trouvées :
1. [Pitch dit X, persona veut Y → corriger lequel ?]
2. [Flow ne permet pas Z qui est du persona → ajouter ?]
3. [Flow commence par W mais persona est déjà sur V → aligner ?]

### Recommandations d'alignement :
1. **Persona** : [Pourquoi le flow commence par [X] quand l'utilisateur est déjà sur [Y]]
   - **Correction :** [Modifier le flow pour commencer sur [Y], ou modifier le persona]
   
2. **Flow** : [Pourquoi l'écran [A] ne contient pas [B] qui est prioritaire dans le persona]
   - **Correction :** [Ajouter l'écran B après A, ou modifier l'ordre]

3. **Pitch** : [Pourquoi le différentiel n'est pas le même que la frustration du persona]
   - **Correction :** [Reréfléchir la phrasing du pitch pour correspondre aux frustrations]

---

## 4. Priorités de Conception (Pour les semaines suivantes)

**À faire en priorité (top 5) :**

1. **Écran [X]** - [Raison, lié au pitch/persona/flow]
   - [Pourquoi c'est prioritaire]
   
2. **Fonctionnalité [Y]** - [Raison]
   
3. **État [Z] (chargement/erreur/vid<NAME>)** - [Raison, basé sur la tolérance du persona]
   
4. **Transition [A→B]** - [Pourquoi cette transition est critique]
   
5. **Donnée [C] (requise vs optionnelle)** - [Impact sur le flow]

**À postériori (après validation) :**
- [ ] Écran [X] (plus secondaire)
- [ ] Fonctionnalité [Y]
- [ ] Intégration [Z]
```

---

## 🚀 Pour Votre Projet AvironLog

### Pitch (3-5 phrases)

```
[COLLEZ VOTRE PITCH COMPLET ICI - 3 à 5 phrases]
```

### Persona

```
[COLLEZ VOTRE PERSONA COMPLET ICI - e2-2-modele-persona.md]
```

### User Flow

```
[COLLEZ VOTRE USER FLOW COMPLET ICI - e2-2-modele-user-flow.md]
```

### Synthèse (faire vous-même, sur papier ou dans un autre document)

**1. Alignements :**
- Le pitch dit "Pour [Arthur] qui veut [X], l'app permet [Y] grâce à [Z]".
- Le persona définit Arthur comme [âge, rôle, appareil, etc.], avec objectif principal [X].
- Le flow commence par [Landing/Login] et se termine par [Dashboard avec X].
- **Verdict :** ✅ Les 3 sont alignés sur [lequel] comme persona principal.

**2. Incohérences :**
- [Listez chaque incohérence, si il y en a]
  - Ex: "Le pitch mentionne [fonction A] mais le persona n'a pas ce besoin"
  - Ex: "Le flow n'aurait pas d'écran [B] que le persona dit être critique"

**3. Recommandations :**
- [Correction 1]
- [Correction 2]
- ...

**4. Points critiques pour le designer (flow) :**
- [Les écrans qui ont 4+ états]
- [Les transitions avec timeout]
- [Les états d'erreur]
- [Les points de friction]

**5. Pour les wireframes (e2-4, e2-5, e2-6) :**
- [Les écrans prioritaires à wireframer en premier]
- [Les interactions critiques à anticiper]
```

---

## ✅ Checklist Finale

Votre Triplet est PRÊT si :

**Pitch (3-5 phrases) :**
- [ ] Qui, Quoi, Pourquoi, Différenciateur
- [ ] Pas de subjectif
- [ ] Correspond aux 4 points du persona (identité, but, diffé, contexte)

**Persona (profond, pas stéréotype) :**
- [ ] Démographie légère (3 max)
- [ ] Modèle mental : croyances + attentes + frustrations (top 3 chacun)
- [ ] Comportements d'usage : appareil, tactile, navigation, temps
- [ ] Tolérance : temps, erreurs, chargement
- [ ] Besoins d'interface : top 3
- [ ] Correspond au pitch

**Flow (arbre complet) :**
- [ ] Commun en début (login/landing)
- [ ] Commun en fin (dashboard/success)
- [ ] Tous les états gérés (initial, chargement, idéal, vide, erreur)
- [ ] Transitions avec conditions
- [ ] Temps réalistes (<30s par écran en général)
- [ ] Correspond aux comportements du persona (appareil, navigation)

**Alignement Global :**
- [ ] Le pitch définit qui est persona du flow
- [ ] L'objectif du pitch = l'objectif du flow
- [ ] Les priorités du persona sont dans le flow
- [ ] Pas d'éléments "orphelins" (fonctions qui ne servent à personne)

---

## 📚 Liens de Référence

- **Pitch** : https://en.wikipedia.org/wiki/Elevator_pitch
- **Persona** : https://www.nngroup.com/articles/persona-vs-profile/
- **Flow** : https://www.usability.gov/website-usability/user-research/user-flows.html

---

**Fini ! Votre Triplet UX est prêt pour la suite.**

**Note :** Ce document doit être votre BIBLE jusqu'à s09. Tout le reste (wireframes, designs, codage) doit être un reflet de ce document.

**Date de création :** ________________  
**Signé :** _________________________
<EOF>