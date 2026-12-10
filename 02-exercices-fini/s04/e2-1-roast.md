# 🍳 Le Design Roast — AvironLog (ICT 291)
## **e2-1** — Audit Critique avec la Grille des 5 Dimensions

**Module :** ICT 291 · Développer des interfaces utilisateurs (UI)  
**Semaine :** 4  
**Durée :** 30 minutes (audit) + 3 minutes (préparation pour restitution)  
**Objectif :** Critiquer 4 interfaces défectueuses en se basant sur des critères mesurables

---

## 🎯 Contexte du Roast

Un "Design Roast" est une session de revue critique bienveillnelle où l'on examine des interfaces avec leurs défauts.

**Règle d'or :** ON N'ADMET QUE DES FAITS, PAS DES SENTIMENTS.
- ❌ "C'est moche" → ❌ "Je n'aime pas le bleu" → ❌ "Bof"
- ✅ "Le contraste est en dessous du seuil WCAG AA" → ✅ "Les titres manquent de hiérarchie"

**Vos 4 cas d'épreuve :**

| Cas | Défaut majeur |
|-----|---------------|
| **01-mur-de-texte** | Absence de hiérarchie et densité étouffante |
| **02-labyrinthe** | Navigation trompeuse et impasses visuelles |
| **03-silence** | Absence totale de retour d'état sur les boutons |
| **04-carnaval** | Saturation chromatique et contrastes illisibles |

---

## 📊 La Grille d'Audit (5 Dimensions)

Pour **chacun** des 4 écrans, évaluez les 5 critères suivants (note de 1 à 5, 5 = excellent, 1 = désastreux) :

### **1. Lisibilité**
- **Ce qu'on vérifie :** Hiérarchie des titres, taille du corps de texte, espacement de ligne.
- **Signes d'alerte :**
  - Tous les textes en la même taille
  - Plus de 3 niveaux de titres (H1, H2, H3, H4...)
  - Corps de texte trop petit (< 16px)
  - Pas d'espacement entre les paragraphes
- **Notation :**
  - **5** : H1 > H2 > H3 claire, corps ≥ 16px, interligne 1.5-1.8
  - **4** : Bonne hiérarchie mais un niveau trop proche
  - **3** : Hiérarchie floue
  - **2** : Tout mélangé
  - **1** : Mur de texte sans structure

### **2. Navigation**
- **Ce qu'on vérifie :** L'utilisateur sait-t-il où il est ? Comment naviguer ?
- **Signes d'alerte :**
  - Pas de barre de navigation
  - Pas d'indicateur de page active
  - Liens sans contexte (pas de "Vous êtes ici")
  - Fils d'Ariane inexistants
  - Boutons ambigus ("ICI", "SUITE", "Cliquez")
- **Notation :**
  - **5** : Barre de nav claire, page active indiquée, fil d'Ariane logique
  - **4** : Bien mais un point confus
  - **3** : Comprend globalement mais des incertitudes
  - **2** : Perdu
  - **1** : Impossible de comprendre où on est

### **3. Feedback**
- **Ce qu'on vérifie :** L'interface répond-elle aux actions de l'utilisateur ?
- **Signes d'alerte :**
  - Boutons qui ne changent pas au survol
  - Pas d'état après une soumission (chargement, succès, erreur)
  - Curseurs standards au mauvais endroit
  - Formulaires qui disparaissent après envoi sans confirmation
  - Curseur "pointeur" sur des éléments interactifs
- **Notation :**
  - **5** : Hover, active, disabled, loading, success, error tous présents et distincts
  - **4** : La plupart des états présents
  - **3** : Certains états manquant
  - **2** : On clique dans le vide
  - **1** : Zéro feedback, bouton statique comme du texte

### **4. Cohérence**
- **Ce qu'on vérifie :** Est-ce que les mêmes éléments utilisent les mêmes styles ?
- **Signes d'alerte :**
  - 3 boutons avec 3 styles différents
  - Les titres avec des polices différentes à travers la page
  - Les marges irrégulières (12px ici, 24px là, 8px partout ailleurs)
  - Les icônes avec des tailles différentes pour la même fonction
- **Notation :**
  - **5** : Système de design rigoureux (1 seul style de bouton, espacements multiples de 8)
  - **4** : Quasi-consistant, 2-3 variations justifiables
  - **3** : Incohérences aléatoires
  - **2** : On refait le design à chaque composant
  - **1** : Cauchemar de cohérence

### **5. Accessibilité**
- **Ce qu'on vérifie :** L'interface fonctionne-t-elle avec un handicap ?
- **Signes d'alerte :**
  - Contraste < 4.5:1 sur texte normal (ou 3:1 sur gros texte)
  - Images sans texte alt
  - Liens sans texte (pas de href="#" fonctionnel)
  - Boutons < 44x44px
  - Couleur seule comme indicateur (rouge = erreur)
  - Flash ou GIF animé intense
- **Notation :**
  - **5** : Conforme WCAG AA, bons contrastes, alternatives aux images, cibles ≥ 44px
  - **4** : Un ou deux points mineurs
  - **3** : Problèmes majeurs (contraste ou navigation)
  - **2** : Quasiment inutilisable
  - **1** : Danger pour tous les handicaps (couleur seule, lien vide, contraste nul)

---

## 📝 Exercice : Analyser les 4 Captures

### **Capture 01 : Mur de texte**

**Observations visuelles :**
- Tout le texte dans un seul bloc
- Pas de titres visibles (H1, H2, etc.)
- Pas de séparation claire entre les sections
- Peut-être un fond blanc uniforme avec du texte dense

**Note par dimension :**
| Critère | Note | Justification précise | Recommandation mesurable |
|---------|------|----------------------|-------------------------|
| Lisibilité | | | Ex: "Augmenter H1 à 32px, interligne à 1.5, séparer les paragraphes par <hr>" |
| Navigation | | | |
| Feedback | | | |
| Cohérence | | | |
| Accessibilité | | | |

**Le pire défaut :** [La dimension la plus critique]
**La recommandation prioritaire :** [La correction la plus urgente]

---

### **Capture 02 : Labyrinthe**

**Observations visuelles :**
- Navigation difficile ou absente
- On ne voit pas où on est
- Des boutons qui mènent à des impasses
- Peut-être pas de "vous êtes ici"
- Structure hiérarchique floue (tous les liens au même niveau)

**Note par dimension :**
| Critère | Note | Justification précise | Recommandation mesurable |
|---------|------|----------------------|-------------------------|
| Lisibilité | | | |
| Navigation | | | |
| Feedback | | | |
| Cohérence | | | |
| Accessibilité | | | |

**Le pire défaut :**
**La recommandation prioritaire :**

---

### **Capture 03 : Silence**

**Observations visuelles :**
- Boutons qui ne montrent aucun changement au survol ou clic
- Pas d'indicateur de chargement sur un formulaire
- Pas de message de confirmation après soumission
- Peut-être des inputs gris mais sans état "disabled"
- Curseurs tous "pointeur" même pour les éléments interactifs

**Note par dimension :**
| Critère | Note | Justification précise | Recommandation mesurable |
|---------|------|----------------------|-------------------------|
| Lisibilité | | | |
| Navigation | | | |
| Feedback | | | |
| Cohérence | | | |
| Accessibilité | | | |

**Le pire défaut :**
**La recommandation prioritaire :**

---

### **Capture 04 : Carnaval**

**Observations visuelles :**
- Beaucoup de couleurs différentes, peu coordonnées
- Textes illisibles sur les fonds
- Contrastes qui "font trop"
- Peut-être des dégradés excessifs
- Peur d'aller se tuer les yeux

**Note par dimension :**
| Critère | Note | Justification précise | Recommandation mesurable |
|---------|------|----------------------|-------------------------|
| Lisibilité | | | |
| Navigation | | | |
| Feedback | | | |
| Cohérence | | | |
| Accessibilité | | | |

**Le pire défaut :**
**La recommandation prioritaire :**

---

## 📊 Grille Finale (format à copier dans roast-grille.md)

```
# Design Roast — Grille d'Audit

## Écran : 01-mur-de-texte
- **Date d'audit :** ________________
- **Auditeur :** ________________

| Critère | Note (1-5) | Constat (1 phrase) | Recommandation (chiffre/code) |
|---------|----------|-------------------|-----------------------------|
| Lisibilité | | | |
| Navigation | | | |
| Feedback | | | |
| Cohérence | | | |
| Accessibilité | | | |

**Score moyen :** ___ / 5
**Le plus grave :** [Dimension avec la note la plus basse]
**Priorité de correction :** [La première chose à faire]
```

```
## Écran : 02-labyrinthe
- **Date d'audit :** ________________
- **Auditeur :** ________________

| Critère | Note (1-5) | Constat (1 phrase) | Recommandation (chiffre/code) |
|---------|----------|-------------------|-----------------------------|
| Lisibilité | | | |
| Navigation | | | |
| Feedback | | | |
| Cohérence | | | |
| Accessibilité | | | |

**Score moyen :** ___ / 5
**Le plus grave :**
**Priorité de correction :**
```

```
## Écran : 03-silence
- **Date d'audit :** ________________
- **Auditeur :** ________________

| Critère | Note (1-5) | Constat (1 phrase) | Recommandation (chiffre/code) |
|---------|----------|-------------------|-----------------------------|
| Lisibilité | | | |
| Navigation | | | |
| Feedback | | | |
| Cohérence | | | |
| Accessibilité | | | |

**Score moyen :** ___ / 5
**Le plus grave :**
**Priorité de correction :**
```

```
## Écran : 04-carnaval
- **Date d'audit :** ________________
- **Auditeur :** ________________

| Critère | Note (1-5) | Constat (1 phrase) | Recommandation (chiffre/code) |
|---------|----------|-------------------|-----------------------------|
| Lisibilité | | | |
| Navigation | | | |
| Feedback | | | |
| Cohérence | | | |
| Accessibilité | | | |

**Score moyen :** ___ / 5
**Le plus grave :**
**Priorité de correction :**
```

---

## 🎤 Restitution (oralement, à votre binôme)

**Exercice : Présentez LE PLUS MAUVAIS ÉCRAN selon votre grille.**

1. **Démonstration visuelle :** Montrez l'écran sur le projeteur
2. **Arguments factuels :**
   - "Sur cet écran, il n'y a **ZERO** bouton avec un état disabled"
   - "Le contraste du titre principal est de **2.3:1** alors que **4.5:1** est requis"
   - **Pas** de "C'est moche", **PAS** de "Bof"
3. **Recommandation mesurable :**
   - "Passer le bouton de #cccccc à **#0f172a** pour atteindre **8:1**"
   - "Ajouter une icône et réduire la taille du texte par 20%"
4. **Temps de parole :** Maximum 3 minutes
5. **Temps de question du binôme :** Maximum 1 minute

---

## ✅ Checklist de Validation

Avant de committer, vérifiez votre roast-grille.md :

- [ ] Chaque écran a une grille complète (5 dimensions)
- [ ] Chaque note est de 1 à 5
- [ ] Chaque constat est une phrase complète, factuelle
- [ ] Chaque recommandation contient un chiffre ou un code CSS (pas de "rendre ça plus joli")
- [ ] Aucun adjectif subjectif ("joli", "bizarre", "énorme", "petit")
- [ ] Le "pire défaut" et "priorité" sont clairs
- [ ] Les temps d'écran ne dépassent pas 30 minutes
- [ ] Pour la restitution : le pire écran est clairement identifié
- [ ] Pour la restitution : les arguments ne contiennent aucun jugement subjectif

---

## 💡 Leçons Clés du Roast

1. **Le Roast n'est pas une attaque personnelle** : Critiquez le DESIGN, pas le DESIGNER.
2. **Les faits sont vos amis** : "Il n'y a pas de contraste suffisant" > "C'est pas lisible".
3. **La mesure, c'est la règle** : "45px" > "Gros". "24px" > "Un peu plus".
4. **Une dimension à la fois** : Si 5 critères tombent à 3+, c'est probablement "acceptable" ou "moyen". Si un critère tombe à 2 ou 1, c'est PRIORITAIRE.

---

## 🚀 Prochaines Étapes

Dans les semaines suivantes, vous appliquerez ces grilles d'audit pour :
- **e2-2** : Créer le persona et le flow de votre projet AvironLog
- **e2-3** : Rédiger un brief en Markdown pour la maquette
- **e2-4** : Wireframer les principaux écrans
- **e2-5** : Tester vos designs avec 3 variantes
- **e2-6** : Comparer et choisir les 2 meilleures variantes
- **e2-7** : Tests utilisateurs live
- **e2-8** : Audit d'accessibilité complet (WCAG)

---

**Fin de la fiche d'atelier e2-1**

---

**Date d'audit :** ________________  
**Date de restitution :** ________________  
**Signature :** _________________________  
**Note du binôme :** ___ / 5  
**Note du formateur :** ___ / 5
<EOF>