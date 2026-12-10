# 🎯 Le Jeu du Prompt Calibré — AvironLog (ICT 291)
## **e1-5** — Génération d'un Composant UI avec les 4 Piliers

**Module :** ICT 291 · Développer des interfaces utilisateurs (UI)  
**Semaine :** 2  
**Durée :** 25 minutes  
**Outil recommandé :** Claude (Web Free tier)  
**Design système :** Apple  
**Persona pour l'exercice :** Arthur (compétitif, veut du code propre)

---

## 🎯 Objectif

Générer un composant UI accessible (HTML/CSS vanilla) du **premier coup** en maîtrisant les 4 piliers de prompt.

**SMART :**
- **Spécifique :** Je produis un code HTML/CSS vanilla, zéro framework, accessible WCAG AA.
- **Mesurable :** Code en un seul bloc par l'IA, sémantique respectée, pas de dépendances.
- **Atteignable :** Utilisation du patron 4 piliers avec des données réelles.
- **Réaliste :** Méthode professionnelle, applicable à toute une interface.
- **Temporel :** 25 minutes chrono.

---

## 1. Les 4 Piliers de Prompt (Structure à suivre)

### **Pilier 1 : Rôle & Contexte**
Définissez précisément l'expertise technique attendue.

```markdown
Tu agis en tant qu'intégrateur web senior spécialisé en HTML5 accessible et CSS moderne.
Tu conçois un composant UI réutilisable pour une application de club d'aviron (AvironLog).
Tu n'utilises AUCUNE librairie externe, AUCUN framework, zéro dépendance npm.
```

**Explication :**
- "Intégrateur web senior" → L'IA va produire du code propre, sémantique, optimisé.
- "HTML5 accessible et CSS moderne" → L'IA utilisera des balises sémantiques, CSS Variables, flex/grid.
- "Zéro librairie/framework" → L'IA va éviter React, Vue, Bootstrap, Tailwind, etc.

---

### **Pilier 2 : Contenu (Fournissez des DONNÉES RÉELLES)**
Ne laissez PAS l'IA improviser le contenu. Donnez-lui des textes factuels.

**Pour un composant "Session d'entraînement" :**

```markdown
Voici les données exactes à afficher dans le composant :

- **Titre :** "Session Intense - Sprint 2026"
- **Description :** "Entraînement indoor haute intensité pour développer la force et l'endurance. Niveau avancé."
- **Type :** "Indoor"
- **Date :** "15 Décembre 2026"
- **Horaire :** "18h30 - 20h00"
- **Durée :** 90 minutes
- **Distance objectif :** 5000 mètres
- **Split temps cible :** 1:50 / 2:00 / 2:10
- **Temps d'eau :** "18m30s"
- **Strokes par minute :** 32 SPM (Stroke Rate)
- **Météo :** "Chauffage à 24°C, ventilateur à 45%"
- **Comportement :** "Roule 3000 en 8:30, 2000 en 5:45, 1000 en 3:15"
- **Note Arthur :** "Première série difficile mais propre transition. Augmenter SPM la troisième"
- **Entraîneur :** "Marc Dubois, coach certifié Aviron Suisse"
- **Places restantes :** "12 places sur 30 disponibles"

**Note importante :** N'inventez rien. Utilisez exactement ces textes. Si une donnée n'est pas fournie, utilisez "TBD" (To Be Determined).
```

**Explication :**
- Les données sont réalistes pour un club d'aviron (temps d'eau, split, strokes, comportement)
- Chaque champ a une valeur précise
- La note personnelle montre l'engagement de l'utilisateur

---

### **Pilier 3 : Contraintes d'exclusion**
Définez clairement ce qui est **BANNI** pour forcer l'IA à rester dans les limites.

```markdown
Contraintes techniques strictes :

- Utilise exclusivement du HTML5 sémantique (<article>, <header>, <time>, <address>, <ul>, <li>).
- Utilise du CSS moderne avec CSS Variables, Flexbox ou Grid.
- Palette de couleurs accessible (respecte le ratio de contraste minimum 4.5:1 pour le texte).
- Fournis le code séparé en deux blocs distincts (HTML puis CSS).
- Accompagne le code d'une phrase expliquant pourquoi un choix particulier a été fait.
- Zéro framework (React, Vue, Angular, etc.).
- Zéro bibliothèque externe (jQuery, Bootstrap, Tailwind, etc.).
- Zéro dépendance JavaScript (pas de script externe).
- Zéro usage de la balise <table>.
- Images et icônes sont intégrées avec des balises SVG en ligne (pas de liens externes).

Contraintes d'accessibilité WCAG AA :
- Structure sémantique hiérarchisée (h1 unique, h2 pour les sections).
- Contraste texte minimum 4.5:1 sur fond normal.
- Taille des cibles tactiles ≥ 44 × 44 pixels.
- Langue HTML5 indiquée (lang="fr").
```

**Explication :**
- Les contraintes techniques empêchent l'IA d'utiliser des solutions faciles mais inappropriées
- Les contraintes d'accessibilité garantissent que le résultat est utilisable par tous
- La exigence de SVG inline empêche les images brisées

---

### **Pilier 4 : Format de restitution**
Définissez exactement COMMENT vous voulez le code organisé.

```markdown
Format de restitution attendu :

- Restitue UNIQUEMENT deux blocs de code séparés par une ligne de séparation.
- Bloc 1 (HTML) : Commence par `<!DOCTYPE html>` et inclut le code complet en un seul fichier.
- Bloc 2 (CSS) : Commence par les CSS variables de base et inclut tous les styles.
- Sépare les deux blocs avec cette ligne : `--- F I N   D U   B L O C   H T M L   ---`.
- Ajoute ensuite une phrase d'accompagnement : "Le code respecte la règle des 4 piliers : HTML sémantique (<article> pour le contenu), CSS moderne avec variables, palette orange bleue (Apple style)."
- Finis par cette signature : `--- S E R R I E   L A   L I G N E   ---`.

N'inclus PAS :
- Bloc de commentaires "Voici le code généré..."
- Code HTML dans le bloc CSS ou inversement
- Explications avant ou après les blocs de code
```

---

## 📝 Prompts Complètes (à copier-coller dans l'IA)

### **Prompt 1 : Composant "Session d'entraînement" (Design A - Apple)**

```
Tu agis en tant qu'intégrateur web senior.

Rédige le code d'un composant responsive pour afficher une session d'entraînement d'aviron.

CONTE NU (données réelles) :
- Titre : "Session Intense - Sprint 2026"
- Description : "Entraînement indoor haute intensité pour développer la force et l'endurance. Niveau avancé."
- Type : "Indoor"
- Date : "15 Décembre 2026"
- Horaire : "18h30 - 20h00"
- Durée : 90 minutes
- Distance objectif : 5000 mètres
- Split temps cible : "1:50 / 2:00 / 2:10"
- Temps d'eau : "18m30s"
- Strokes par minute (SPM) : 32
- Météo : "Chauffage à 24°C, ventilateur à 45%"
- Note utilisateur : "Première série difficile mais propre transition. Augmenter SPM la troisième."
- Entraîneur : "Marc Dubois, coach certifié Aviron Suisse"
- Places restantes : "12 places sur 30 disponibles"
- État : "Ouvert à l'inscription"
- Tags : ["Entraînement", "Indoor", "Intense"]

Contraintes Techniques :
- HTML5 sémantique uniquement (<article>, <header>, <time>, <address>, <ul>, <li>)
- CSS moderne avec variables, Flexbox/Grid
- Zéro framework, zéro librairie, zéro JS externe
- SVG inline pour les icônes (pas de liens externes)
- Respect WCAG AA (contraste 4.5:1, cibles ≥ 44px)

Contraintes Design (Apple style) :
- Palette : Orange (#FF9500), Bleu (#0A84FF), Vert (#34C759), Rouge (#FF3B30), Gris (#1C1C1E)
- Coins arrondis : 12px
- Ombres : légères et subtiles (0 2px 8px rgba(0,0,0,0.1))
- Typographie : SF Pro Display, graisses 400/600/700

Format de restitution :
- Un seul bloc HTML complet
- Puis "--- F I N   D U   B L O C   H T M L   ---"
- Puis un bloc CSS
- Puis "--- F I N   D U   B L O C   C S S   ---"
- Puis une phrase d'accompagnement
- PAS de commentaires introductifs, PAS de code de wrapper

Design Apple :
- Fond : #F2F2F7 (gris très clair)
- Carte : blanc avec coins 12px et ombre
- Header : dégradé horizontal Orange → Bleu
- Badge : fond couleur, texte blanc, coins 8px
- Boutons : fond bleu (#0A84FF), texte blanc, coins 12px, hover → #056CDE
- Texte principal : #1D1D1F
- Texte secondaire : #6E6E73
- Icônes SVG : noir (#000000), style Apple (lignes fines, coins arrondis)

Responsive :
- Mobile (< 480px) : carte pleine largeur, boutons en bas
- Desktop (≥ 480px) : carte centrée, width: 360px, max-width: 100%
```

**Explication du prompt :**
- Rôle clair : "intégrateur web senior"
- Données complètes et réelles (pas d'hallucinations)
- Contraintes techniques strictes (zéro framework, zéro JS)
- Contraintes design précises (palette Apple, coins 12px)
- Format de sortie très spécifique (trois blocs séparés)

---

### **Prompt 2 : Comparaison avec ChatGPT**

Copiez le prompt ci-dessus et ajoutez en haut :

```
Tu agis en tant qu'intégrateur web senior spécialisé en HTML5 et CSS.

CONTE NUS : [mêmes données ci-dessus]

Contraintes Techniques : [mêmes contraintes ci-dessus]

Contraintes Design :
- Design moderne mais sobre, inspiré des interfaces mobiles actuelles
- Palette : Orange (#FF9500), Bleu (#0A84FF), Gris (#1C1C1E)
- Boutons : fond bleu, texte blanc, hover → fond gris
- Coins arrondis : 12px

Format : Un seul bloc de code (HTML + CSS dans le même fichier).

Note : Utilise ce composant pour une application de club d'aviron.
```

---

## 🧪 Exercices Pratiques

### **Exercice 1 : Générer avec 2 Outils Différents**

1. **Copiez** le Prompt 1 et envoyez-le à **Claude** (web version)
2. **Copiez** le Prompt 2 et envoyez-le à **ChatGPT** (version gratuite)
3. **Comparez** les deux résultats et notez :
   - Quel outil est parti plus loin dans le sens souhaité ?
   - Quel outil a fait des erreurs (framework, JS, balises génériques) ?
   - Quel outil a mieux respecté l'accessibilité ?
   - Quel outil a mieux suivi les contraintes design ?

### **Exercice 2 : Corriger le résultat le moins bon**

Si l'outil a fait des erreurs, corrigez-les manuellement :
- Remplacez `div` par `<article>` si c'est le conteneur principal
- Remplacez `font-size: 14px` par `font-size: 14px !important` pour contraindre
- Ajoutez `lang="fr"` si absent
- Ajoutez l'attribut `aria-label` si la signification n'est pas évidente

### **Exercice 3 : Documenter l'expérience**

Dans votre fichier de projet, créez un fichier `journal-ia.md` et notez :

```markdown
## Journal de Bord - Échange IA - 2026-12-09

### Outil 1 : Claude
- **Prompt utilisé :** (copiez le début du prompt)
- **Temps de génération :** ~15 secondes
- **Qualité du code :** 🟢 Excellent / 🟡 Bon / 🔴 Insuffisant
- **Fautes majeures :** [liste]
- **Ce qui a bien fonctionné :** [liste]

### Outil 2 : ChatGPT
- **Prompt utilisé :** (copiez le début du prompt)
- **Temps de génération :** ~25 secondes
- **Qualité du code :** 🟢 Excellent / 🟡 Bon / 🔴 Insuffisant
- **Fautes majeures :** [liste]
- **Ce qui a bien fonctionné :** [liste]

### Conclusion
- **Mon outil principal pour cette tâche :** [Claude / ChatGPT]
- **Pourquoi ?** [raison principale]
- **Ce que j'ai appris :** [une ou deux leçons]

### Prompt final "gagnant" (après correction)
```

---

## ✅ Vérification Finale

Avant de committer votre code, vérifiez :

- [ ] Un seul fichier HTML (ou HTML + CSS séparé selon le format demandé)
- [ ] Pas de dépendances externes (sauf `<link>` vers CSS local)
- [ ] Balises sémantiques (au moins 1 balise `<article>`)
- [ ] CSS variables utilisées
- [ ] Contraste texte lisible (vérifiez avec l'outil de développement)
- [ ] Cibles tactiles ≥ 44px (boutons, liens)
- [ ] Responsive (testez en redimensionnant la fenêtre)
- [ ] Lang="fr" dans le `<html>`
- [ ] Pas de `console.log` ou autres traces de debug

---

## 🚀 Prochaines Étapes (après cette fiche)

Dans le suivant atelier (e1-5b), vous appliquerez ce que vous avez appris pour créer
un composant réel de votre future application AvironLog.

---

**Fin de la fiche d'atelier e1-5**
**Prochaine fiche :** e1-5b — Autre Outil d'IA (test de comparaison)

---
<EOF>