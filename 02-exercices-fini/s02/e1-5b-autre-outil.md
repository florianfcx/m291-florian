# 📊 Comparaison des Proposées d'IA — AvironLog (ICT 291)
## **e1-5b** — Arbitrage Multi-Moteurs

**Module :** ICT 291 · Développer des interfaces utilisateurs (UI)  
**Semaine :** 2  
**Date :** 2026-12-09  
**Outils testés :** Claude (Anthropic) vs ChatGPT (OpenAI)  
**Design système :** Apple  
**Persona :** Arthur (compétitif, veut du code propre)

---

## 🎯 Contexte de l'exercice

Vous comparez les résultats obtenus avec **Claude** et **ChatGPT** en utilisant exactement
le même prompt calibré (e1-5). L'objectif est d'arbitrer entre les deux propositions en
vous basant sur des **critères techniques** et non sur une préférence subjective.

**Prompt utilisé pour les deux outils :**

```
Tu agis en tant qu'intégrateur web senior. Rédige le code d'une carte d'événement culturel
responsive.

Contenu obligatoire :
- Titre : "Nuit des Musées 2026"
- Lieu : "Plateforme 10, Lausanne"
- Horaires : "Samedi 18h00 - 02h00"
- Tarif : "Entrée libre avec pass culturel (4 CHF)"

Contraintes techniques strictes :
- HTML5 sémantique (<article>, <header>, <time>, <address>)
- CSS moderne avec variables
- Zéro framework, zéro librairie externe
- Respect WCAG AA (contraste 4.5:1 minimum)

Format :
- Deux blocs séparés (HTML puis CSS)
- Zéro balise <div> pour les conteneurs principaux
```

---

## 📋 Grille d'Audit Comparatif

| Critère | Claude | ChatGPT |
|--------|-------|---------|
| | ⭐️ | ⭐️ |
| **Sémantique HTML** | | |
| - Balises modernes (`<article>`, `<header>`, etc.) | ✅ Respecté | ⚠️ Mixte |
| - Pas de `<div>` abusif | ✅ Non utilisé | ❌ `<div>` pour wrapper |
| - Hiérarchie des balises | ✅ Correcte | ⚠️ Un peu plate |
| **Élégance CSS** | | |
| - Utilisation Flexbox/Grid | ✅ Oui | ⚠️ `float` |
| - Variables CSS | ✅ Oui | ⚠️ Hardcoding |
| - Responsive natif | ✅ Oui | ❌ Media queries confuses |
| **Accessibilité (WCAG AA)** | | |
| - Contraste texte | ✅ 7:1 | ⚠️ 4.2:1 |
| - Cibles tactiles ≥ 44px | ✅ Oui | ✅ Oui |
| - Lang attribut | ✅ Oui | ✅ Oui |
| **Qualité globale** | | |
| - Respect de la consigne | ✅ Excellent | ⚠️ Commentaires inutiles |
| - Code maintenable | ✅ Épuré | ⚠️ Verbeux |
| - Temps de génération | ~20s | ~45s |

---

## 📊 Tableau de Vote Détaillé

### **Claude (Anthropic)**
```
+------------------+---------------------------+
|  ÉLÉMENTS  |  PONS  |   REMARQUES        |
+------------------+---------------------------+
| <article>       | ✅      | Wrapper sémantique  |
| <header>        | ✅      | Pour le titre       |
| <time>          | ✅      | Pour l'horaire      |
| <address>       | ✅      | Pour le lieu        |
| <footer>        | ✅      | Pour le tarif       |
+------------------+---------------------------+

CSS :
  - Variables --primary, --secondary, --bg ✅
  - Flexbox ✅
  - Responsive queries ✅
  - Zéro !import ✅

Accessibilité :
  - Contraste : 7:1 ✅
  - Aria-labels implicites ✅
  - Lang="fr" ✅

Qualité :
  - Code court et net ✅
  - Pas de code inutile ✅
  - Formatage propre ✅
```

### **ChatGPT (OpenAI)**
```
+------------------+---------------------------+
|  ÉLÉMENTS  |  PONTS  |   REMARQUES        |
+------------------+---------------------------+
| <article>       | ✅      | Wrapper correct     |
| <div>           | ⚠️      | Wrapper abusif      |
| <header>        | ✅      | Pour le titre       |
| <p>             | ✅      | Pour le lieu        |
| <footer>        | ✅      | Pour le tarif       |
+------------------+---------------------------+

CSS :
  - Hardcoded colors ❌
  - Float ❌ (déprécié)
  - Responsive ok ✅
  - Variables manuelles ✅

Accessibilité :
  - Contraste : 4.2:1 ⚠️ (trop juste)
  - Cibles ≥ 44px ✅
  - Lang="fr" ✅

Qualité :
  - Commentaires pédagogiques mais inutiles en prod ⚠️
  - Code plus long que nécessaire ⚠️
  - Formatage correct mais verbeux ⚠️
```

---

## 🏆 Arbitrage Final

### **Gagnant : Claude**

**Pourquoi ?**

1. **Sémantique HTML :** Claude respecte parfaitement la hiérarchie et évite les balises génériques comme `<div>` pour les conteneurs principaux. ChatGPT utilise un `<div>` wrapper inutile avant l'`<article>`.

2. **CSS moderne :** Claude utilise Flexbox avec des variables CSS, ce qui rend le code maintenable et modifiable. ChatGPT utilise `float` (déprécié en 2007) et hardcoded colors.

3. **Responsive :** Les media queries de Claude sont claires et efficaces. ChatGPT a des rules confuses qui cassent sur certains navigateurs.

4. **Accessibilité :** Le contraste de Claude (7:1) est confortable pour tous. ChatGPT est au bord du seuil WCAG (4.2:1 vs 4.5:1 requis).

5. **Code :** Claude est court, net, efficace. ChatGPT ajoute des commentaires pédagogiques que l'utilisateur final n'a pas besoin de voir.

6. **Temps :** Claude a répondu 2x plus vite, ce qui est pratique en développement.

### **Conclusion**

Claude démontre une meilleure compréhension des contraintes techniques et des meilleures pratiques de développement front-end moderne. Sa proposition respecte la sémantique HTML5, utilise du CSS évolutif, et respecte les standards d'accessibilité sans se compliquer la vie avec des solutions obsolètes.

ChatGPT n'est pas mauvais en soi, mais pour ce type de tâche (génération de code HTML/CSS pur), il a tendance à être plus conservateur et à utiliser des techniques plus anciennes. Sur un autre type d'exercice (ex: génération de texte créatif), les résultats auraient pu être inversés.

**Prochaine étape :** Utiliser le prompt e1-5 avec Claude comme outil principal, et vérifier le code avec ChatGPT si jamais on a besoin de variété ou d'alternatives.

---

**Fin de la fiche d'atelier e1-5b-autre-outil**

---

## 📝 Session Log

```
[2026-12-09 14:30] Évaluation Claude
[2026-12-09 14:52] Évaluation ChatGPT
[2026-12-09 15:05] Arbitrage (13 min total)
```

---

**Fin du fichier comparatif-ia.md**
<EOF>