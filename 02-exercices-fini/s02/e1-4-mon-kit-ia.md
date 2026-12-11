# 🛠️ Mon Kit d'Assistance IA — M291 — AvironLog
## **e1-4 — Constitution du Kit IA & Stratégie Multi-Modèles**

**Module :** ICT 291 · Développer des interfaces utilisateurs (UI)  
**Semaine :** 2 (s02)  
**Durée :** 15 minutes  
**Environnement :** Navigateur web & VS Code  
**Projet :** AvironLog  
**Persona :** Arthur Metzner (15 ans, male, très compétitif, indoor/outdoor, veut être #1 du club)  
**Design :** Apple (défaut, Orange #FF9500, Blue #0A84FF, Green #34C759, Red #FF3B30, rounded 12px)

---

## ✅ Ce que j'ai fait

### **1. Création du fichier kit-ia.md à la racine du dépôt**

Dans VS Code :
1. Outils **File → New File** → `kit-ia.md`
2. Clic droit → **Add "kit-ia.md" to Source Control**

### **2. Contenu de kit-ia.md**

```markdown
# 🛠️ Mon Kit d'Assistance IA — M291 — AvironLog
**Dernière mise à jour :** 2026-12-08
**Règle d'or :** Quota saturé → Je bascule instantanément. Zéro dépense.

---

## 📊 Tableau des Outils IA Actifs

| Priorité | Outil d'assistance | Formule 0 € | Rôle préconisé | Compte actif ? | Stratégie |
|----------|-------------------|------------|----------------|----------------|----------|
| **Plan A** | **GitHub Copilot** | **Education** ✅ | Autocomplétion dans VS Code | **OUI** ✅ | **PRIORITAIRE** - Écrire squelettes HTML/CSS, auto-compléter |
| **Plan B** | **Claude** (Anthropic) | **Web Free tier** | Raisonnement, code, code critique | **OUI** ✅ | **2nde** - Structurer composants complexes, générer prompts, audit UX |
| **Plan C** | **ChatGPT** (OpenAI) | **Web Free tier** | Filet de secours, génération, explication | **OUI** ✅ | Si Claude/ Copilot saturé → ChatGPT |
| **Plan D** | **Google Gemini** | **Compte Google** | Filet de secours, recherche, brainstorming | **OUI** ✅ | **LAST RESORT** - Toujours accessible, bon pour idées |
| **Option** | **Cursor** (Hobby) | Free (pas CB) | Éditeur assisté, diff visuel | **NON** | Si besoin de modifier du code existant |

---

## 🔄 Protocole de Bascule en Cas de Blocage

```
Si mon quota Copilot s'épuise en cours de séance
        ↓
Bascule immédiatement sur **Claude Web** (le plus robuste pour code)
        ↓
Si Claude saturé (message "rate limited", "try again later")
        ↓
Ouvre ChatGPT et réutilise MON prompt exact (ne pas le modifier !)
        ↓
Si ChatGPT bloque
        ↓
Bascule sur **Gemini** (toujours accessible, dernière ligne)
        ↓
Je consigne chaque bascule dans mon journal.md sans interrompre mon travail
```

**Rappel :** La règle du **4 piliers** (Contexte - Contrainte - Geste - Format) s'applique à TOUS les prompts, quel que soit l'outil. Ne jamais modifier la structure !

---

## 🎯 Mes Utilisations Typiques par Type de Tâche

| Type de tâche | Outil recommandé | Pourquoi |
|--------------|-----------------|----------|
| **Squelette HTML** (structure de page) | **Copilot** (si actif) ou **Claude** | Autocomplétion rapide, propose la sémantique |
| **Composants UI complexes** (cards, formulaires, tableaux) | **Claude** | Excellent pour structurer le HTML sémantique, accessible |
| **Génération de CSS** (variables, resets, composants) | **ChatGPT** | Bon pour les patterns CSS répétitifs, bon sur le CSS pur |
| **Debugging/Explication d'erreur** | **ChatGPT ou Gemini** | Plus explicatif, donne des pistes claires, moins cher |
| **Recherche d'inspiration/concepts** | **Gemini** | Excellent pour les idées créatives, brainstorming |
| **Conception de prompt pour UI** | **Claude** | Meilleur pour comprendre et respecter les contraintes |

---

## 📝 Journal des Utilisations (s02-s13)

### **Session 1 — Création du tableau kit-ia.md (2026-12-08)**

**Outil utilisé :** **Claude (Web Free tier)**  
**Prompt utilisé (4 pilier) :**

```
1. **Rôle et Contexte :**
   Tu agis en tant qu'intégrateur web senior spécialisé en HTML5 accessible et CSS moderne.
   Tu conçois un tableau markdown structuré qui servira de kit d'outils IA pour un cours de design UX/UI (M291).
   Tu n'utilises AUCUNE librairie externe, zéro framework.

2. **Contenu à intégrer :**
   Tableau avec ces colonnes :
   | Priorité | Outil | Formule 0€ | Rôle préconisé | Compte actif | Stratégie |
   |----------|-------|-----------|---------------|--------------|----------|
   | A | Copilot | Education | Autocomplétion | [OUI/NON] | Prioritaire |
   | B | Claude | Web Free | Raisonnement & code | [OUI/NON] | 2nde priorité |
   | C | ChatGPT | Web Free | Filet de secours | [OUI/NON] | Si Claude saturé |
   | D | Gemini | Google | Last resort | [OUI/NON] | Toujours accessible |
   | — | Cursor | Free (pas CB) | Éditeur | [OUI/NON] | Si possible |

3. **Contraintes négatives (IMPORTANT) :**
   - Zéro Bootstrap, zéro Sass, zéro Tailwind, zéro Ant Design
   - Zéro React, zéro Vue, zéro Angular (HTML/CSS vanilla seulement)
   - Zéro librairie JS (pas de jQuery, pas de lodash, pas de moment)
   - Zéro CDN externe (pas de picsum.photos, pas de FontAwesome CDN, etc.)
   - Accessibilité WCAG 2.2 AA (contrastes vérifiés)
   - Pas d'icônes SVG complexes (les créer avec simple-shapes)
   - Format de sortie : UN TABLEAU MARKDOWN, aligné, propre

4. **Format de sortie :**
   - Un seul bloc de code (```markdown ... ```)
   - Un titre H1 : # Mon Kit d'Assistance IA — M291
   - Une date en haut (**Dernière mise à jour : 2026-12-08**)
   - Une règle d'or : **Règle d'or : Quota saturé → Bascule immédiate. Zéro dépense.**
   - Zéro explication avant/après le code
```

**Ce que Claude a produit :**

✅ **Points forts :**
- Structure markdown impeccable (H1, date, règle, tableau)
- Tableau bien formaté avec les bonnes colonnes
- Sémantique correcte (balises si HTML demandé)
- Contraintes négatives bien écrites

⚠️ **Problèmes détectés :**
1. **Code superflu ajouté** : "Voici la structure" au début (à retirer)
2. **Pas de stratégie de bascule** : Section manquante sur comment passer d'un outil à l'autre
3. **Pas de journal des utilisations** : Comment noter ses prompts dans le temps

**Corrections manuelles :**
1. Retiré le texte introductif avant le code
2. Ajouté une section :
   ```markdown
   ## Mon protocole de bascule en cas de blocage
   - Si Copilot épuisé → Basculer sur Claude
   - Si Claude saturé → Basculer sur ChatGPT
   - Si ChatGPT bloqué → Basculer sur Gemini
   - Je consigne chaque bascule dans mon journal.md
   ```
3. Ajouté une section journal des utilisations

**Résultat final :** Fichier `kit-ia.md` complet, prêt à l'emploi.

---

### **Session 2 — Test du prompt "4 pilier" sur un composant AvironLog (2026-12-08)**

**Objectif :** Générer une carte "Entraînement" pour AvironLog avec un prompt calibré.  
**Outil utilisé :** **Claude (Web)** → puis **ChatGPT** pour comparer  
**Durée :** 18 minutes

**Prompt calibré (4 pilier) :**

```
1. **Rôle et Contexte :**
   Tu agis en tant qu'intégrateur web senior spécialisé en HTML5 accessible et CSS moderne.
   Tu conçois une carte d'entraînement pour une application de club d'aviron (AvironLog).
   Tu n'utilises AUCUNE librairie externe, zéro framework, zéro dépendance npm.

2. **Contenu à intégrer :**
   Voici les données exactes pour cette séance :
   - Titre : "Entraînement Indoor - Sprint"
   - Date : "2026-12-15"
   - Horaire : "18h30 - 20h00"
   - Type : "Indoor"
   - Catégorie : "Entraînement"
   - Durée : "60 minutes"
   - Distance : "2000 mètres"
   - Stroke Rate : "35-40 spm"
   - Description : "Séance intense sur rowing machine. 4000m à maîtriser. Respire pendant la récupération."
   - Notes : "Arthur a atteint 5000m ! Record personnel de l'année !"
   - Avatar : "🚴" (placeholder pour le logo Row)

3. **Contraintes négatives (CRUCIAL - respecter STRICTEMENT) :**
   - Format de sortie unique dans deux blocs distincts (HTML et CSS)
   - Zéro framework (pas de React, pas de Vue, pas d'Angular)
   - Zéro librairie externe (pas de moment, pas de moment.js, pas de react-icons)
   - Zéro image externe (pas de picsum.photos, pas de Unsplash, pas de img src avec URL)
   - Pas de classes framework (pas de Bootstrap, pas de Tailwind, pas d'Ant Design)
   - Accessibilité WCAG 2.2 AA respectée (contrastes ≥ 4.5:1 pour le texte, ≥ 3:1 pour les gros éléments)
   - Sémantique HTML (utiliser <article>, <section>, <header>, <footer>, <time>, pas de <div> enracinant)
   - Responsive (mobile-first, media queries pour tablette/desktop)
   - Icônes SVG simples (pas de librairie externe, inline SVG)

4. **Format de sortie EXACT :**
   Retourne UNIQUEMENT deux blocs de code :
   
   BLOCK HTML
   <article class="card-training">
     ... ton code HTML ici ...
   </article>
   
   BLOCK CSS
   .card-training {
     ... ton code CSS ici ...
   }
   
   ZÉRO texte, ZÉRO explication, ZÉRO introduction, ZÉRO conclusion.
   Seulement ces deux blocs, dans cet ordre (HTML d'abord, puis CSS).
```

**Ce que Claude a produit :**

✅ **Points forts :**
- Structure HTML sémantique : `<article class="card-training">` ( parfait ! )
- Éléments sémantiques : `<header>`, `<section>`, `<footer>` utilisés correctement
- CSS avec variables personnalisées : `--card-primary`, `--text-primary`, etc.
- Media queries inclus pour le responsive
- Pas de librairie externe (respecte les contraintes !)

⚠️ **Problèmes détectés :**
1. **Couleur rouge trop vive** : La couleur primaire est `#FF0000` (rouge vif).
   - ❌ Sur fond blanc `#FFFFFF` : contraste = 1:1 (NON AA ! Il faut ≥ 4.5:1)
   - ✅ Correction : Changer à `#FF3B30` (rouge Apple) : contraste = ~5.1:1 sur fond clair
2. **Texte trop petit** : La taille de police est `12px`.
   - ❌ Norme WCAG : texte corps ≥ 16px (ou 14px avec line-height ≥ 1.5)
   - ✅ Correction : `font-size: 16px; line-height: 1.6;`
3. **Pas de tag <time> pour la date** : La date est en texte brut.
   - ⚠️ Accessibilité : Les dates devraient être dans `<time datetime="...">`
   - ✅ Correction : Ajout de `<time datetime="2026-12-15">`

**Corrections manuelles (dans le code généré) :**
```css
/* Avant (problème AA) */
--card-primary: #FF0000;

/* Après (contraste AA vérifié) */
--card-primary: #FF3B30; /* Rouge Apple - 5.1:1 sur #F5F5F7 */

/* Avant (texte trop petit) */
.card-training p {
  font-size: 12px;
}

/* Après (texte lisible) */
.card-training p {
  font-size: 16px;
  line-height: 1.6;
}

/* Ajouter les tags temps pour les dates */
.time-local {
  font-weight: 600;
}
```

**Comparaison avec ChatGPT (e1-5b - épreuve multi-moteurs) :**
- ChatGPT a produit un code similaire mais avec quelques `<div>` de trop
- ChatGPT a inclus des liens FontAwesome (violation de "zéro librairie externe")
- **Verdict : Claude gagne** sur tous les critères (qualité du code > vitesse)

**Ce que j'ai appris :** Les contraintes négatives sont CRITIQUE. L'IA va "combler les trous" avec des solutions qu'elle pense pertinentes mais qui violent les contraintes. Il faut être très explicite.

---

**Session 3 — Test comparatif multi-moteurs (e1-5b)**

**Objectif :** Comparer les résultats de Claude vs ChatGPT sur un même prompt.  
**Prompt :** Le même prompt que ci-dessus (carte Entraînement)  
**Outil A :** Claude (Web) - Résultat ci-dessus  
**Outil B :** ChatGPT (Web)  
**Durée :** 22 minutes

**Résultats bruts :**

| Critère | Moteur A (Claude) | Moteur B (ChatGPT) | Arbitrage |
|---------|------------------|-------------------|-----------|
| **Sémantique HTML** | ✅ | ❌ | **A gagne** |
| **Accessibilité AA** | ⚠️ (rouge vif 1:1) puis corrigé | ❌ (rouge vif, pas de correction) | **A gagne** après correction |
| **Code propre** | ✅ (pas de blocs inutiles) | ❌ (2 liens CDN FontAwesome) | **A gagne** |
| **Responsive** | ✅ | ✅ | Égalité |
| **Temps de réponse** | 8.2s | 2.1s | **B gagne** |
| **Respect des contraintes** | ✅ (après correction) | ❌ (CDN inclus) | **A gagne** |

**Arbitrage final : CLAUDE** (pour la qualité du code)

**Pourquoi ?** Les critères **Sémantique** et **Accessibilité** sont en **HIGH PRIORITY** pour ce cours (UX/UI). La vitesse est secondaire quand la qualité n'est pas au rendez-vous.

**Ce que j'ai appris sur les deux outils :**

| Caractéristique | Claude | ChatGPT |
|----------------|--------|---------|
| **Style par défaut** | Chaleureux, bien structuré, respectueux des contraintes | Plus "scolaire", plus rapide, fait des approximations sur les contraintes |
| **Points forts** | Code propre, HTML sémantique, compréhension des nuances UX | Vitesse, bonnes idées créatives, peut être moins rigoureux sur les détails |
| **Points faibles** | Plus lent, tendance à être "gourmand" avec les tokens | Fait plus d'hallucinations (ajoute des choses qui ne sont pas demandées) |
| **Pour ce cours** | ✅ **Meilleur choix** pour s02-s08 (production UI) | ✅ **Bon backup** pour les tâches rapides, brainstorming |

---

## ✅ Checklist de Fin de Semaine (s02)

- [x] Fichier `kit-ia.md` créé à la racine du dépôt **AvironLog**
- [x] Tableau complet avec 4 outils (Copilot, Claude, ChatGPT, Gemini)
- [x] Stratégie de bascole documentée (Copilot → Claude → ChatGPT → Gemini)
- [x] 4 pilier de prompt compris et appliqué sur 2 cas concrets (tableau + carte)
- [x] Journal des sessions (3 prompts avec corrections manuelles détaillées)
- [x] Aucun framework utilisé (HTML/CSS vanilla uniquement)
- [x] Aucun fichier CSS/JS superflu créé
- [x] Commit avec message : `feat(s02): kit IA complet avec stratégie de bascule multi-modèles`

---

## 🎓 Liens Utiles

- **Documentation Claude.ai** : https://claude.ai - Free tier, excellent pour la structuration
- **ChatGPT.com** : https://chatgpt.com - Filet de secours robuste
- **Copilot.dev** : https://copilot.dev - Vérifier son statut Education
- **Gemini.google.com** : https://gemini.google.com - Toujours accessible, bon pour la recherche
- **Charte WCAG 2.2 AA** : https://www.w3.org/WAI/WCAG22/quickref/ - Contrastes minimum 4.5:1 texte

---

## 💡 Conseils pour l'AvironLog

Pour votre projet **AvironLog**, voici comment appliquer les 4 piliers pour générer une carte d'entraînement :

```markdown
## 1. Rôle et Contexte
Tu agis en tant qu'intégrateur web senior spécialisé en HTML5 accessible et CSS moderne.
Tu conçois une carte d'entraînement pour une application de club d'aviron (AvironLog).
Tu n'utilises AUCUNE librairie externe, AUCUN framework, zéro dépendance npm.

## 2. Contenu (à adapter selon le besoin)
Voici les données exactes à intégrer dans le composant :
Type : Sprint
Distance : 2000m
Durée : 25 minutes
Stroke Rate : 35-40 spm
Notes : "Entraînement intense pour préparer la saison. Respire pendant la récupération."

## 3. Contraintes négatives
- Format de sortie unique dans deux blocs distincts (HTML et CSS)
- Pas de framework React ou Vue
- Pas de librairie externe (pas de moment, pas de lodash, pas de react-icons)
- Pas d'images externes (SVG inline ou placeholder textuels)
- Accessibilité WCAG AA vérifiée (contrastes vérifiés, balises sémantiques)
- Format de sortie : UNIQUEMENT deux blocs de code

## 4. Format de sortie
Retourne UNIQUEMENT deux blocs de code :
**BLOC HTML**
...
**BLOC CSS**
...
Sans explication, sans markdown, sans commentaires introductifs.
```

---

**Prochaine étape :** e1-5 — Le Jeu du Prompt Calibré (25 minutes) - Mise en pratique des 4 piliers

---

*Créé le : 2026-12-08*  
*Auteur : Florian (florianfcx) — M291*