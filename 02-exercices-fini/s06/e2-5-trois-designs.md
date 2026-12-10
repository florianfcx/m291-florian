# 🎨 Trois Designs — AvironLog (ICT 291)
## **e2-5** — Trois Variants : Design A, Design B, Design C

**Module :** ICT 291 · Développer des interfaces utilisateurs (UI)  
**Semaine :** 6  
**Durée :** 1h30 total (ou moins en itérant)  
**Objectif :** Créer 3 variantes de design à partir des wireframes (e2-4)  
**Personne pour l'exercice :** Arthur (compétitif, veut du code propre)

---

## 🎯 Objectif

À partir de votre fichier e2-4-wireframes.md (les wireframes en ASCII), créer **3 variants de design** complets :

**Design A** : Le "concept" — Votre vision, le premier design que vous créez  
**Design B** : Le variant qui respecte le brief — Design Apple, design Google, etc.  
**Design C** : L'hybride — Mélange des deux, ou autre approche  

**À produire :**
- e2-5-a-wireframes-a.md (le design A)
- e2-5-b-wireframes-b.md (le design B, qui respecte les critéres du brief)
- e2-5-c-wireframes-c.md (le design C, qui ne respecte pas le brief)

**Règle d'or :**
- **Si Design B respecte tous les critéres du brief (s05-e2-3-brief.md)** → Design B est "le gagnant"
- **Si Design B ne respecte pas les critéres** → Design C ne doit pas respecter non plus (c'est pour montrer que ça ne peut pas passer)
- **Si vous ne pouvez pas déterminer lequel est "le meilleur"** → Les trois designs doivent rester équivalents, avec des orientations différentes

**À ne PAS faire :**
- ❌ Ne pas choisir de couleurs aléatoires sans justification
- ❌ Ne pas inventer de polices arbitraires
- ❌ Ne pas ajouter des icônes décoratives
- ❌ Ne pas faire de "designs différents" juste pour l'effort
- ❌ Ne pas changer la hiérarchie du wireframe

**À faire :**
- ✅ Respecter la hiérarchie du wireframe (H1 en haut, H2 sous H1, etc.)
- ✅ Utiliser une palette de couleurs cohérente (pas de couleurs discordantes)
- ✅ Utiliser une typographie cohérente (1-2 polices max)
- ✅ Utiliser des icônes (SVG, pas images)
- ✅ Respecter le design system (Apple, Google, Material, etc.)

---

## 📋 Étape par Étape

### **Étape 1 : Lire les Wireframes (e2-4-wireframes.md)**

Ouvrez votre fichier e2-4-wireframes.md et notez pour chaque écran :
- **La hiérarchie** (H1, H2, H3, etc.)
- **Les éléments** ([NAVBAR], [BUTTON], [CARD], [INPUT], etc.)
- **Les sections** (header, cartes, listes, footers)

**Note :**
```
Wireframe [Dashboard] :
  [HEADER] : [LOGO] [NAV items]
  [H1] : [Titre de page]
  [SECTION] : [Cartes, listes, etc.]
  [FOOTER] : [NAVBAR BOTTOM]
```

---

### **Étape 2 : Créer le Design A (Votre Design, "Concept")**

**Ce que c'est :** Votre vision, le premier design que vous créez, sans se soucier des contraintes du brief.

**Comment :**
- Utilisez la hiérarchie du wireframe
- Choisissez les couleurs que vous préférez
- Choisissez la typographie que vous aimez
- Ajoutez vos propres icônes
- Testez si le design est fonctionnel

**À produire :** Design A (e2-5-a-wireframes-a.md)

---

### **Étape 3 : Créer le Design B (Le Variant "Brief")**

**Ce que c'est :** Le design qui respecte le brief UX/UI (s05-e2-3-brief.md).

**Critéres du brief (s05-e2-3-brief.md) :**

1. **Cohérence hiérarchique** :
   - Les titres de page (H1) : [Style, taille, couleur]
   - Les titres de section (H2) : [Style, taille, couleur]
   - Les titres de composant (H3) : [Style, taille, couleur]
   - Le corps de texte : [Style, taille, couleur]
   - Les légendes : [Style, taille, couleur]

2. **Cohérence entre les éléments** :
   - Les boutons de même type : même style (primary, secondary, ghost, danger)
   - Les titres : même police pour tous les titres, même taille pour chaque niveau
   - Les espacements : multiples de 8px (8, 16, 24, 32, 48, 64px)
   - Les coins arrondis : 8px, 12px, ou 16px
   - Les bordures : 1px, 2px
   - Les ombres : 0 2px 8px rgba(0,0,0,0.1)

3. **Design System** :
   - Apple Design System : coins arrondis 12px, ombres légères, palette Apple
   - Google Material Design : coins arrondis 8px, ombres, palette Google
   - Microsoft Fluent Design : coins arrondis 8px, ombres, palette Microsoft
   - Votre Design System : créer votre propre système
   - Design alternatif : designer alternatif, designer 2, designer 3

4. **Cohérence visuelle** :
   - Les éléments similaires : même style (ex: tous les boutons primary ont la même couleur)
   - Les éléments différents : styles différents (ex: primary ≠ secondary)
   - Les contrastes visuels : les contrastes ne doivent pas être "invisibles"

5. **Cohérence UX** :
   - La navigation : navigation top ou bottom, selon l'appareil
   - Les états :
     - Initial : [Description]
     - Chargement : [Description, skeleton]
     - Idéal : [Description, contenu]
     - Vide : [Description, message, bouton]
     - Erreur : [Description, message, bouton]
     - Succès : [Description, message, bouton]

**À produire :** Design B (e2-5-b-wireframes-b.md)

**À faire :**
- Si le wireframe [Dashboard] a un H1, assurez-vous que ce H1 est visuellement cohérent avec les H2, H3, etc.
- Si le wireframe a un [BUTTON], assurez-vous que la couleur, taille, et police correspondent au brief.
- Si le wireframe a une liste, assurez-vous que le style de la liste est cohérent avec le brief.

**À ne PAS faire :**
- ❌ Si le wireframe a un H1 de 72px, pas de H2 de 12px (pas de sens)
- ❌ Si le wireframe a un [BUTTON] primary en vert, alors le [BUTTON] success doit être en vert
- ❌ Si le wireframe a un [NAVBAR] bottom, il doit être cohérent avec tous les [NAVBAR] bottom

---

### **Étape 4 : Créer le Design C (L'Hybride ou le "Non Conformé")**

**Ce que c'est :**
- **Option 1** : Un design qui mélange les deux (ex: Design A mais avec des couleurs de Design B)
- **Option 2** : Un design qui ne respecte pas le brief, comme Design A, mais avec une justification explicite

**Option 1 (Hybride) :**
- Utilisez la hiérarchie du wireframe
- Mélangez des éléments de Design A et Design B
- Testez si le design est fonctionnel
- Le design C doit être **durable**, pas juste une variante temporaire

**Option 2 (Non Conformé) :**
- Utilisez la hiérarchie du wireframe
- Les éléments ne respectent pas les critéres du brief
- Justifiez **pourquoi** c'est acceptable (ex: "Design A est trop artistique, Design B est trop rigide, Design C est un compromis")

**À produire :** Design C (e2-5-c-wireframes-c.md)

**À faire :**
- Si Design C ne respecte pas le brief, justifiez-le
- Si Design A et B sont équivalents, Design C doit être différent des deux

---

## 📋 Template des 3 Designs

### **Design A (Votre Concept)**

```markdown
# Design A — [Nom du Wireframe] — Votre Concept

**Wireframe :** [Nom]  
**Catégorie :** [Navigation / Login / etc.]  
**Variante :** A — Votre Concept

---

## [Wireframe pour le composant X]

**Contexte :** [Pourquoi ce composant]  
**Hiérarchie :** [H1 > H2 > H3 > Body]  
**Type :** [Primary, Secondary, Ghost, Danger]

**Wireframe :**
```
+-----------------------------------------+
| [NAVBAR] [LOGO] [NAV ITEM 1] [NAV ITEM 2]|
+-----------------------------------------+
|                                           |
| [SECTION 1]                               |
| +---------------------------------------+|
| | [H1] Bonjour, Arthur                  ||
| |                                       ||
| | [CARD "Nom du composant"]            ||
| |   [Icon] [Title]                    ||
| |                                       ||
| | [BUTTON primary] [BUTTON secondary] ||
| |                                       ||
| | [ICONS]                              ||
| +---------------------------------------+|
|                                           |
| [SECTION 2]                               |
| +---------------------------------------+|
| | [LIST ITEM 1]                         ||
| | [LIST ITEM 2]                         ||
| | [LIST ITEM 3]                         ||
| +---------------------------------------+|
|                                           |
+-------------------------------------------+
| [NAVBAR BOTTOM]                            |
+-------------------------------------------+
```

**Couleurs :**
- **Background** : #F5F5F5 (Gris très clair)
- **Primary** : #0A84FF (Bleu Apple)
- **Secondary** : #FF9500 (Orange Apple)
- **Success** : #34C759 (Vert Apple)
- **Error** : #FF3B30 (Rouge Apple)
- **Text** : #1C1C1E (Gris très foncé)
- **Text secondaire** : #8E8E93 (Gris clair)

**Typographie :**
- **Police 1 (Titres)** : SF Pro Display
  - H1 : Bold, 24px, #000000
  - H2 : Semi-Bold, 20px, #000000
  - H3 : Medium, 16px, #000000
- **Police 2 (Corps)** : SF Pro Text
  - Body : Regular, 14px, #1C1C1E
  - Small : Regular, 12px, #8E8E93

**Espacements :**
- XS : 4px
- S : 8px
- M : 16px
- L : 24px
- XL : 32px
- 2XL : 48px
- 3XL : 64px

**Formes :**
- **Coin** : 12px
- **Arrondi** : 20px
- **Rond** : 50%

**Composants :**
- **Boutons** : Rectangular, 12px border-radius, padding 16px horizontal, 12px vertical
- **Cartes** : 12px border-radius, shadow 0 2px 8px rgba(0,0,0,0.1)
- **Inputs** : 8px border-radius, 2px border, padding 12px vertical
- **Navbars** : Height 56px, items 44px height
- **Badges** : Pill, 50px border-radius, 10px padding
- **Alertes** : 12px border-radius, 2px border, no shadow

**Navigation :**
- **Mobile** : [NAVBAR BOTTOM], items sticky
- **Tablet/Desktop** : [NAVBAR TOP], items scrollable

**Actions :**
- [BUTTON primary] : "Ajouter une session", action principale
- [BUTTON secondary] : "Fermer", action secondaire
- [BUTTON ghost] : "Voir plus", action fantôme

**État :**
- **Initial** : [SKELETON initial]
- **Chargement** : [SKELETON chargement]
- **Idéal** : [CONTENT idéal]
- **Vide** : [EMPTY state]
- **Erreur** : [ERROR state]

**Notes :**
- Pas de dégradés
- Pas de texte trop court (< 3 caractères)
- Pas de texte trop long (> 50 caractères)
- Les icônes sont monochromes (noir, gris)
```

---

### **Design B (Le Variant Brief-Compliant)**

```markdown
# Design B — [Nom du Wireframe] — Brief-Compliant

**Wireframe :** [Nom]  
**Catégorie :** [Navigation / Login / etc.]  
**Variante :** B — Brief-Compliant

---

## [Wireframe pour le composant X]

**Contexte :** [Pourquoi ce composant]  
**Hiérarchie :** [H1 > H2 > H3 > Body]  
**Type :** [Primary, Secondary, Ghost, Danger]

**Wireframe :**
```
+-----------------------------------------+
| [LOGO]  [NAV TOP items]                   |
+-----------------------------------------+
|                                           |
| [SECTION 1: H1]                           |
| +---------------------------------------+|
| | [H1] Bonjour, Arthur                  ||
| |                                       ||
| | [SECTION 2: H2]                       ||
| | +-----------------------------------+||
| | | [CARD Statistiques]               |||
| | |   [ICON] [TITLE]                 |||
| | |   [BODY]                         |||
| | |   [BUTTON primary] [BUTTON ghost] |||
| | +-----------------------------------+||
| |                                       ||
| | [H3] Sessions récentes               ||
| | +-----------------------------------+||
| | | [CARD Session 1]                  |||
| | | [CARD Session 2]                  |||
| | | [CARD Session 3]                  |||
| | +-----------------------------------+||
| |                                       ||
| [SECTION 3: H2]                           |
| +---------------------------------------+|
| [ICON] [BADGE #1] [BADGE #2] [BADGE #3] |
| +---------------------------------------+|
|                                           |
+-------------------------------------------+
| [NAVBAR BOTTOM] [items sticky]            |
+-------------------------------------------+
```

**Couleurs (Palette Apple) :**
- **Background** : #F2F2F7 (Gris très clair, Apple background)
- **Primary** : #0A84FF (Bleu Apple)
- **Secondary** : #FF9500 (Orange Apple)
- **Success** : #34C759 (Vert Apple)
- **Error** : #FF3B30 (Rouge Apple)
- **Text** : #1D1D1F (Text Apple)
- **Text secondaire** : #6E6E73 (Text secondaire Apple)
- **Bandeau** : #F2F2F7 (Bandeau Apple)

**Typographie (2 polices Apple) :**
- **Police 1 (Titres)** : SF Pro Display
  - H1 : Bold, 24px, #1D1D1F
  - H2 : Semi-Bold, 20px, #1D1D1F
  - H3 : Medium, 16px, #1D1D1F
  - H4-H6 : Regular, décroissant
- **Police 2 (Corps)** : SF Pro Text
  - Body : Regular, 16px, #6E6E73
  - Small : Regular, 14px, #6E6E73
  - Caption : Regular, 12px, #6E6E73

**Espacements (Grille 8px) :**
- XS : 4px
- S : 8px
- M : 16px
- L : 24px
- XL : 32px
- 2XL : 48px
- 3XL : 64px

**Formes (Apple 12px) :**
- **Coin** : 12px
- **Arrondi** : 12px
- **Rond** : 50%

**Composants (Apple Style) :**
- **Boutons** :
  - Primary : #0A84FF, 12px border-radius, 16px/12px padding, texte blanc
  - Secondary : #FFFFFF avec bordure 1px #0A84FF
  - Ghost : Transparente, icône #0A84FF, 12px border-radius
  - Danger : #FF3B30, 12px border-radius
  - Disabled : Opacité 50%
- **Cartes** : #FFFFFF, 12px border-radius, ombre 0 2px 8px rgba(0,0,0,0.1)
- **Inputs** : #FFFFFF, 12px border-radius, 1px #D1D1D6 border, padding 12px/12px
- **Navbars** : 56px height, items 44px height
- **Badges** : #F2F2F7, 50px border-radius, texte black #1C1C1E
- **Alertes** :
  - Info : #0A84FF
  - Success : #34C759
  - Warning : #FF9500
  - Error : #FF3B30

**Navigation (Adaptée) :**
- **Mobile (portrait)** : [NAVBAR BOTTOM], items sticky, zone pouce-bas
- **Tablet/Desktop (landscape)** : [NAVBAR TOP], items scrollable, alignés à gauche
- **Tablet/Desktop (portrait)** : [NAVBAR BOTTOM] ou [NAVBAR TOP] selon écran

**État (Gestion de tous les états) :**
- **Initial** : [SKELETON initial]
- **Chargement** : [SKELETON] avec animation 1.5s
- **Idéal** : [CONTENT] avec animation d'entrée 0.3s
- **Vide** : [EMPTY STATE] avec [BUTTON primary] "Créer"
- **Erreur** : [ERROR STATE] avec [BUTTON primary] "Retenter", [BUTTON ghost] "Fermer"
- **Succès** : [SUCCESS STATE] avec animation de validation

**Responsive :**
- **Mobile (< 480px)** : [NAVBAR BOTTOM], navigation vertic
ale, éléments en bas
- **Tablet/Desktop (≥ 480px)** : [NAVBAR TOP], navigation horizontale, éléments en grille

**Actions :**
- **[BUTTON primary]** : "Ajouter une session", action principale, en bas de page
- **[BUTTON secondary]** : "Fermer", action secondaire, à gauche de primary
- **[BUTTON ghost]** : "Voir plus", action fantôme, avec icône
- **[ICONS]** : 24x24px, line-style, monochrome
- **[ICONS] active** : Couleur primaire #0A84FF

**Notes :**
- **Cohérence** : Tous les éléments respectent le brief (couleurs, polices, espacements, formes)
- **Hiérarchie** : H1 > H2 > H3 > Body
- **Accessibilité** : Contrastes >= 4.5:1, cibles >= 44x44px
- **Animation** : Durée 300ms, ease-in-out
```

---

### **Design C (L'Hybride ou le "Non Conformé")**

```markdown
# Design C — [Nom du Wireframe] — Hybride

**Wireframe :** [Nom]  
**Catégorie :** [Navigation / Login / etc.]  
**Variante :** C — Hybride (Concept + Brief, ou Concept + Non Conformé)

---

## [Wireframe pour le composant X]

**Contexte :** [Pourquoi ce composant]  
**Hiérarchie :** [H1 > H2 > H3 > Body]  
**Type :** [Primary, Secondary, Ghost, Danger]

**Wireframe :**
```
+-----------------------------------------+
| [LOGO]  [NAV TOP items]                   |
+-----------------------------------------+
|                                           |
| [SECTION 1: H1 - Style Concept]           |
| +---------------------------------------+|
| | [H1] **Bonjour, Arthur** (Bold)       ||
| |                                       ||
| | [SECTION 2: H2 - Style Brief]         ||
| | +-----------------------------------+||
| | | [CARD] [Statistiques] (Brief style)|||
| | |   [ICON] [TITLE] (Mixte)           |||
| | |   [BODY]                          |||
| | |   [BUTTON primary] [BUTTON ghost] |||
| | +-----------------------------------+||
| |                                       ||
| | [H3] Sessions récentes               ||
| | +-----------------------------------+||
| | | [CARD] [Session 1]                |||
| | | [CARD] [Session 2]                |||
| | | [CARD] [Session 3]                |||
| | +-----------------------------------+||
| |                                       ||
| [SECTION 3: H2 - Style Concept]           |
| +---------------------------------------+|
| [ICON] [BADGE #1] [BADGE #2] [BADGE #3] |
| +---------------------------------------+|
|   [SECTION 3]                            |
|                                           |
+-------------------------------------------+
| [NAVBAR BOTTOM] [items sticky]            |
+-------------------------------------------+
```

**Couleurs :**
- **Background** : #F5F5F5 (Mixte, concept)
- **Primary** : #0A84FF (Brief, Apple)
- **Secondary** : #FF9500 (Brief, Apple)
- **Success** : #34C759 (Brief, Apple)
- **Error** : #FF3B30 (Brief, Apple)
- **Text** : #1C1C1E (Mixte, concept)
- **Text secondaire** : #8E8E93 (Mixte, concept)

**Typographie :**
- **Police 1 (Titres)** :
  - H1 : **Bold**, 28px, #1C1C1E (Concept, plus gros)
  - H2 : Semi-Bold, 22px, #1D1D1F (Mixte)
  - H3 : Medium, 18px, #1D1D1F (Brief, Apple)
  - H4-H6 : Medium/Regular, décroissant
- **Police 2 (Corps)** :
  - Body : Regular, 16px, #8E8E93 (Mixte)
  - Small : Regular, 14px, #8E8E93 (Mixte)
  - Caption : Regular, 12px, #8E8E93 (Brief, Apple)

**Espacements :**
- XS : 4px (Mixte)
- S : 8px (Mixte)
- M : 16px (Mixte)
- L : 20px (Hybride, pas 24px)
- XL : 32px (Mixte)
- 2XL : 40px (Hybride, pas 48px)
- 3XL : 64px (Mixte)

**Formes :**
- **Coin** : 12px (Mixte)
- **Arrondi** : 8px (Mixte, pas 12px)
- **Rond** : 50% (Mixte)

**Composants :**
- **Boutons** :
  - Primary : #0A84FF, 12px border-radius, 16px/12px padding, texte blanc
  - Secondary : #FFFFFF avec bordure 1px #0A84FF
  - Ghost : Transparente, icône #FF9500 (Mixte, secondaire orange)
  - Danger : #FF3B30, 12px border-radius
  - Disabled : Opacité 50%
- **Cartes** : #FFFFFF, 12px border-radius (Mixte)
- **Inputs** : 8px border-radius (Brief), 1px #D1D1D6 border, padding 12px/12px
- **Navbars** : 56px height, items 44px height
- **Badges** : #FF9500 (Mixte, orange, pas #F2F2F7), 50px border-radius, texte black
- **Alertes** :
  - Info : #0A84FF (Brief)
  - Success : #34C759 (Brief)
  - Warning : #FF9500 (Mixte, orange)
  - Error : #FF3B30 (Brief)

**Navigation :**
- **Mobile (portrait)** : [NAVBAR BOTTOM], items sticky
- **Tablet/Desktop** : [NAVBAR TOP], items scrollable, alignés à gauche

**État :**
- **Initial** : [SKELETON initial]
- **Chargement** : [SKELETON] avec animation
- **Idéal** : [CONTENT] avec animation
- **Vide** : [EMPTY STATE] avec message
- **Erreur** : [ERROR STATE] avec message
- **Succès** : [SUCCESS STATE] avec animation

**Responsive :**
- **Mobile (< 480px)** : [NAVBAR BOTTOM]
- **Tablet/Desktop (≥ 480px)** : [NAVBAR TOP]

**Actions :**
- **[BUTTON primary]** : "Ajouter une session", action principale
- **[BUTTON secondary]** : "Fermer", action secondaire
- **[BUTTON ghost]** : "Voir plus", action fantôme, icône orange

**Notes :**
- **Hybride** : Mixe les styles de Design A (concept) et Design B (brief)
- **Hiérarchie** : Maintient la hiérarchie du wireframe
- **Accessibilité** : Respects les contrastes et cibles
- **Justification** : Design C est un compromis entre concept artistique et brief technique
```

---

## ✅ Checklist de Validation

**Pour chaque design (A, B, C) :**

- [ ] La hiérarchie visuelle est claire (H1 > H2 > H3 > Body)
- [ ] Les éléments sont identifiés ([NAVBAR], [BUTTON], [CARD], etc.)
- [ ] Les couleurs sont cohérentes (pas de couleurs discordantes)
- [ ] Les polypes sont limitées (1-2 polices max)
- [ ] Les espacements sont multiples de 8px (si le brief l'exige)
- [ ] Les formes sont cohérentes (coins arrondis, bordures)
- [ ] La navigation est adaptée (top/bottom selon l'appareil)
- [ ] Les états sont gérés (initial, chargement, idéal, vide, erreur)
- [ ] L'accessibilité est respectée (contrastes, cibles)
- [ ] Le responsive est implémenté (mobile, tablette, desktop)

**Pour Design A (Concept) :**
- [ ] Le design est "artistique", pas trop rigide
- [ ] Les couleurs peuvent être originales
- [ ] Les polices peuvent être choisies librement

**Pour Design B (Brief-Compliant) :**
- [ ] Tous les titres respectent la hiérarchie (H1 > H2 > H3)
- [ ] Tous les boutons ont le même style (primary/secondary/ghost/danger)
- [ ] Tous les espacements sont multiples de 8px
- [ ] Tous les coins arrondis sont cohérents (8px, 12px, 16px)
- [ ] Tous les textes ont le même contraste minimum (4.5:1)
- [ ] La navigation est top/bottom selon l'appareil
- [ ] Tous les états sont gérés (au moins initial, idéal, erreur)

**Pour Design C (Hybride/Non Conformé) :**
- [ ] Le design est un mélange (pas juste une copie de A ou B)
- [ ] Si c'est un hybride, justifiez-le
- [ ] Si c'est un non-conformé, justifiez-le explicitement

**Pour le choix du "gagnant" :**
- [ ] Design B est le "gagnant" si et seulement si Design B respecte tous les critéres du brief
- [ ] Si Design B ne respecte pas les critéres, Design C ne doit pas être le "gagnant"
- [ ] Si Design A est "le meilleur", c'est que Design B n'est pas possible

---

## 🎯 Pour l'Exercice Complet

### **Fichier e2-5-a-wireframes-a.md**
- [Le design A, votre concept, libre]

### **Fichier e2-5-b-wireframes-b.md**
- [Le design B, brief-compliant, avec toutes les règles]

### **Fichier e2-5-c-wireframes-c.md**
- [Le design C, hybride ou non-conformé, avec justification]

### **Fichier e2-5-monde-design.md**
- [Comparaison des 3 designs, recommandation de choix]

---

**Date de création :** ________________  
**Signé :** _________________________
<EOF>