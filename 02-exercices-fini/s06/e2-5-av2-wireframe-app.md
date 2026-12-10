# 🎨 Wireframe App — AvironLog (ICT 291)
## **e2-5-av2** — Wireframe : App Desktop

**Module :** ICT 291 · Développer des interfaces utilisateurs (UI)  
**Semaine :** 6  
**Durée :** 1h30-2h  
**Objectif :** Créer une app desktop (PC, Desktop, Laptop) wireframe  
**Fichier source :** 02-exercices/avance/deliverables-s06/e2-5-wireframe-app.md  
**Design source :** e2-5-trois-designs-a.md, e2-5-trois-designs-b.md, e2-5-trois-designs-c.md

---

## 🎯 Objectif

À partir de votre fichier e2-5-trois-designs.md (les 3 variants), créer une version **desktop** (PC, Desktop, Laptop) de votre wireframe préféré.

**Choix :**
- **Design A** : Le design "concept" (e2-5-trois-designs-a.md)
- **Design B** : Le design "brief-compliant" (e2-5-trois-designs-b.md)
- **Design C** : Le design "hybride" (e2-5-trois-designs-c.md)

**Règle d'or :**
- **Si Desktop** : Utilisez la version desktop des wireframes des 3 designs
- **Si Mobile** : Utilisez la version mobile (ce n'est pas pour vous, sauf si nécessaire)

**À ne PAS faire :**
- ❌ Ne pas changer la navigation (top vs bottom)
- ❌ Ne pas inventer de nouveaux éléments
- ❌ Ne pas modifier la hiérarchie du wireframe

---

## 📋 Étapes

### **Étape 1 : Lire les 3 Designs (e2-5-trois-designs.md)**

Ouvrez votre fichier e2-5-trois-designs.md et notez pour chaque design :
- **La hiérarchie** (H1, H2, H3, etc.)
- **Les éléments** ([NAVBAR], [BUTTON], [CARD], [INPUT], etc.)
- **Les sections** (header, cartes, listes, footers)
- **La navigation** (top / bottom)

**Note pour Design Desktop :**
- Le wireframe est en mode desktop (navigation en haut, contenu à pleine largeur)
- La hiérarchie est identique (H1 en haut, H2 sous H1, etc.)
- Les éléments sont identifiés ([NAVBAR TOP], [HEADER], [CONTENT], [FOOTER])
- La navigation est en haut ([NAVBAR TOP], items horizontal)

**Note pour Design Mobile :**
- Le wireframe est en mode mobile (navigation en bas, contenu à pleine largeur)
- La hiérarchie est identique
- Les éléments sont identifiés ([NAVBAR BOTTOM], [HEADER], [CONTENT], [FOOTER])
- La navigation est en bas ([NAVBAR BOTTOM], items vertical, pouce)

---

### **Étape 2 : Adapter la Hiérarchie**

La hiérarchie du wireframe doit être adaptée au mode desktop :
- **En haut** : [NAVBAR TOP] avec logo et menu principal
- **Au centre** : Contenu principal à pleine largeur
- **En bas** : [FOOTER] avec liens secondaires

**Wireframe Desktop :**
```
+---------------------------------------------------------------+
| [NAVBAR TOP]                                                  |
| [LOGO] [Menu 1] [Menu 2] [Menu 3] [Menu 4]                    |
+---------------------------------------------------------------+
|                                                               |
| [HEADER]                                                      |
| +-----------------------------------------------------------+|
| | [H1] Titre principal                                       ||
| | [H2] Titre de section                                      ||
| | [H3] Titre de composant                                    ||
| | [H4] Titre de sous-composant                               ||
| +-----------------------------------------------------------+|
|                                                               |
| [SECTION 1]                                                  |
| +-----------------------------------------------------------+|
| | [Carte 1]                                                  ||
| | [Carte 2]                                                  ||
| | [Carte 3]                                                  ||
| | [Liste 1]                                                  ||
| | [Liste 2]                                                  ||
| | [Liste 3]                                                  ||
| | [Input]                                                    ||
| +-----------------------------------------------------------+|
|                                                               |
| [SECTION 2]                                                  |
| +-----------------------------------------------------------+|
| | [H2] Titre de section                                      ||
| | [Liste 4]                                                  ||
| | [Liste 5]                                                  ||
| +-----------------------------------------------------------+|
|                                                               |
| [FOOTER]                                                     |
+---------------------------------------------------------------+
```

**Wireframe Mobile :**
```
+---------------------------------------------------------------+
| [HEADER]                                                     |
| +-----------------------------------------------------------+|
| | [H1] Titre principal                                       ||
| | [H2] Titre de section                                      ||
| | [H3] Titre de composant                                    ||
| | [H4] Titre de sous-composant                               ||
| +-----------------------------------------------------------+|
|                                                               |
| [SECTION 1]                                                  |
| +-----------------------------------------------------------+|
| | [Carte 1]                                                  ||
| | [Carte 2]                                                  ||
| | [Liste 1]                                                  ||
| +-----------------------------------------------------------+|
|                                                               |
+---------------------------------------------------------------+
| [NAVBAR BOTTOM]                                              |
+---------------------------------------------------------------+
```

**Adaptation pour Desktop :**
```
+---------------------------------------------------------------+
| [NAVBAR TOP]                                                  |
| [LOGO] [Menu 1] [Menu 2] [Menu 3] [Menu 4]                    |
+---------------------------------------------------------------+
|                                                               |
| +-----------------------------------------------------------------+
|                                                                 |
| [HEADER]                                                        |
| +---------------------------------------------------------------+|
| | [H1] Titre principal (Bold, 32px)                              ||
| | [H2] Titre de section (Semi-Bold, 28px)                       ||
| | [H3] Titre de composant (Medium, 24px)                        ||
| | [H4] Titre de sous-composant (Regular, 20px)                  ||
| +---------------------------------------------------------------+|
|                                                               |
| [SECTION 1]                                                   |
| +---------------------------------------------------------------+|
| | [H2] Titre de section                                         ||
| | [CARD] [Card 1]                                              ||
| | [CARD] [Card 2]                                              ||
| | [CARD] [Card 3]                                              ||
| | [LIST] [Liste]                                               ||
| | [INPUT]                                                      ||
| +---------------------------------------------------------------+|
|                                                               |
| [FOOTER]                                                      |
+-----------------------------------------------------------------+
```

**Adaptation pour Mobile :**
```
+---------------------+
| [HEADER]           |
| +-----------------+|
| | [H1] Titre       ||
| | [H2] Titre       ||
| | [H3] Titre       ||
| +-----------------+|
|                     |
+---------------------+
```

**Note pour Desktop :**
- La hiérarchie est adaptée (H1 > H2 > H3 > H4 > Body)
- Les titres sont plus grands (32px, 28px, 24px, 20px)
- Le contenu est à pleine largeur (100% width)
- La navigation est en haut ([NAVBAR TOP])
- Les éléments sont identifiés ([NAVBAR TOP], [HEADER], [SECTION], [FOOTER])

**Note pour Mobile :**
- La hiérarchie est identique (H1 > H2 > H3 > Body)
- Les titres sont plus petits (28px, 24px, 20px, 16px)
- Le contenu est à pleine largeur (100% width)
- La navigation est en bas ([NAVBAR BOTTOM])
- Les éléments sont identifiés ([NAVBAR BOTTOM], [HEADER], [SECTION], [FOOTER])

---

### **Étape 3 : Choisir la Version**

**À partir des 3 designs (A, B, C) :**

- **Design A (Desktop)** : Le design "concept", le design desktop de votre wireframe
- **Design B (Desktop)** : Le design "brief-compliant", le design desktop de votre wireframe
- **Design C (Desktop)** : Le design "hybride", le design desktop de votre wireframe

**Choix :**
- **Design Desktop A** : Le design "concept" desktop
- **Design Desktop B** : Le design "brief-compliant" desktop
- **Design Desktop C** : Le design "hybride" desktop

**Règle de choix :**
- **Si Brief-Compliant** : Choisissez Design B (le brief-compliant)
- **Si Concept** : Choisissez Design A (le concept)
- **Si Hybride** : Choisissez Design C (l'hybride)

**Explication :**
- **Desktop A** : Le design desktop de votre concept, le design "concept", pas de respect du brief
- **Desktop B** : Le design desktop du brief-compliant, le design "brief-compliant", respect des critéres
- **Desktop C** : Le design desktop de l'hybride, le design "hybride", mélange de concept et brief

---

### **Étape 4 : Créer la Wireframe Desktop**

**Wireframe Desktop :**

```markdown
# Wireframe Desktop — [Nom du wireframe]

**Écran :** [Nom de l'écran, ex: Home, Login, Dashboard, etc.]  
**Contexte :** [Pourquoi cet écran, quel est son objectif]  
**Hiérarchie :** [H1 > H2 > H3 > H4 > Body]  
**Type :** [Primary, Secondary, Ghost, Danger]

**Wireframe (Desktop) :**
```
+-----------------------------------------------------------------------------------------------+
| [NAVBAR TOP]                                                                                   |
| [LOGO] [Menu 1] [Menu 2] [Menu 3] [Menu 4] [Menu 5]                                          |
+-----------------------------------------------------------------------------------------------+
|                                                                                                |
| +-------------------------------------------------------------------------------+            |
| |                                                                                 |            |
| | [HEADER]                                                                      |            |
| | +---------------------------------------------------------------------------+ |            |
| | | [H1] Titre principal (Bold, 32px, #1D1D1F)                                | |            |
| | +---------------------------------------------------------------------------+ |            |
| |                                                                                 |            |
| | [SECTION 1]                                                                   |            |
| | +---------------------------------------------------------------------------+ |            |
| | | [H2] Titre de section (Semi-Bold, 28px, #1D1D1F)                          | |            |
| | | +-----------------------------------------------------------------------+ | |            |
| | | | [CARD] [Card 1]                                                 | | |            |
| | | | [CARD] [Card 2]                                                 | | |            |
| | | | [CARD] [Card 3]                                                 | | |            |
| | | +-----------------------------------------------------------------------+ | |            |
| | |                                                                                 | |            |
| | | [SECTION 2]                                                                   | |            |
| | | +-----------------------------------------------------------------------+ | |            |
| | | | [H3] Titre de composant (Medium, 24px, #1D1D1F)                       | | |            |
| | | | [LIST] [Liste 1] [Liste 2] [Liste 3] [Liste 4] [Liste 5] [Liste 6]| | |            |
| | | +-----------------------------------------------------------------------+ | |            |
| | |                                                                                 | |            |
| + |                                                                                 |            |
| + |                                                                                 |            |
| |                                                                                 |            |
| +-----------------------------------------------------------------------+            |
|                                                                                 |            |
| +-----------------------------------------------------------------------+            |
|                                                                                 |            |
| +-----------------------------------------------------------------------+            |
|                                                                                 |            |
|                                                                                 |            |
|                                                                                 |            |
| +-----------------------------------------------------------------------+            |
|                                                                                 |            |
|                                                                                 |            |
|                                                                                 |            |
|                                                                                 |            |
|                                                                                 |            |
|                                                                                 |            |
|                                                                                 |            |
+-----------------------------------------------------------------------------------------------+
| [FOOTER]                                                                                    |
+-----------------------------------------------------------------------------------------------+
```

**Explications :**

**[NAVBAR TOP] :**
- [Position : Top (sticky)]
- [Type : Horizontal]
- [Items : Logo, Menu 1, Menu 2, Menu 3, Menu 4, Menu 5]
- [Hiérarchie : [LOGO] > [Menu 1] > [Menu 2] > [Menu 3] > [Menu 4] > [Menu 5]]
- [Style : 
  - [LOGO] : Icon ou image, width ~32px, height ~32px
  - [Menu 1] : Text, Bold, #1D1D1F, font-size 16px, font-weight 600
  - [Menu 2] : Text, Bold, #1D1D1F, font-size 16px, font-weight 600
  - [Menu 3] : Text, Bold, #1D1D1F, font-size 16px, font-weight 600
  - [Menu 4] : Text, Bold, #1D1D1F, font-size 16px, font-weight 600
  - [Menu 5] : Text, Bold, #1D1D1F, font-size 16px, font-weight 600]
- [Style : Rectangular, border-top 1px #D1D1D6]
- [Background : #1D1D1F ou #F2F2F7]

**[HEADER] :**
- [Position : Top de l'entête]
- [Type : H1, H2, H3, H4]
- [Hiérarchie : [H1] > [H2] > [H3] > [H4]]
- [Style :
  - [H1] : Bold, 32px, #1D1D1F
  - [H2] : Semi-Bold, 28px, #1D1D1F
  - [H3] : Medium, 24px, #1D1D1F
  - [H4] : Regular, 20px, #1D1D1F
- [Style : Font-family Apple SF Pro Display]
- [Line-height : 1.2 pour H1-H3, 1.5 pour H4]

**[SECTION 1] :**
- [Position : Sous [HEADER]]
- [Type : Section, carte, liste, footer]
- [Hiérarchie : [H1] > [H2] > [H3] > [H4] > [BODY]]

**[CARD] :**
- [Type : Card, stat, liste, footer]
- [Style :
  - Background : #FFFFFF (clair) ou #1C1C1E (sombre)
  - Border : pas de bordure ou bordure fine #F2F2F7
  - Border-radius : 12px (Apple) ou 8px (Android)
  - Ombre : 0px 2px 8px rgba(0, 0, 0, 0.1) ou 0px 4px 16px rgba(0, 0, 0, 0.15)]
- [Style :
  - Padding horizontal : 16px
  - Padding vertical : 12px
  - Espacement : 16px (M)]
- [Content : [Title], [Description], [Button]]

**[SECTION 2] :**
- [Position : Sous [SECTION 1]]
- [Type : [SECTION 1]]
- [Hiérarchie : [H2] > [H3] > [H4] > [BODY]]

**[LIST] :**
- [Type : Liste, liste, liste]
- [Style :
  - Background : #FFFFFF (clair) ou #1C1C1E (sombre)
  - Border : pas de bordure ou bordure fine #D1D1D6
  - Border-radius : 12px (Apple) ou 8px (Android)
  - Ombre : 0px 2px 8px rgba(0, 0, 0, 0.1) ou 0px 4px 16px rgba(0, 0, 0, 0.15)]
- [Style :
  - Padding ligne : 12px
  - Padding ligne : 12px
  - Padding ligne : 12px
  - Padding ligne : 12px
  - Padding ligne : 12px
  - Padding ligne : 12px]
- [Content : [Text], [Text], [Text], [Text], [Text], [Text]]

**[FOOTER] :**
- [Position : Bas de l'écran]
- [Type : Footer, barre de nav, nav]
- [Hiérarchie : [FOOTER] > [NAVBAR FOOTER]]
- [Style :
  - Background : #1C1C1E ou #F2F2F7
  - Color : #1D1D1F
  - Text : #FFFFFF
  - Link : #FF3B30
  - Icon : #8E8E93
  - Border : pas de bordure]
- [Style :
  - Padding vertical : 24px
  - Padding horizontal : 48px
  - Espacement : 24px (L)]

---

## ✅ Checklist de Validation

Votre wireframe desktop est valide si :

- [ ] La hiérarchie est claire (H1 > H2 > H3 > H4 > Body)
- [ ] Les éléments sont identifiés ([NAVBAR TOP], [HEADER], [SECTION], [FOOTER], [CARD], [LIST], [INPUT], etc.)
- [ ] Les sections sont séparées (header, cartes, listes, footer)
- [ ] Les titres sont hiérarchisés (H1 en haut, H2 sous H1, etc.)
- [ ] Les éléments sont identifiés ([BUTTON], [INPUT], [CARD], [LIST], etc.)
- [ ] Les états sont notés (initial, chargement, idéal, vide, erreur)
- [ ] Les transitions sont notées (de [Login] vers [Dashboard], de [Home] vers [Sessions], etc.)
- [ ] Pas de confusion avec les éléments UI (le bouton [BUTTON primary] n'est pas "[TEXT]")
- [ ] Le contenu est en français
- [ ] Le wireframe est en ASCII ou en Markdown (pas de PDF, pas de Word, pas de Google Docs)

**À ne pas faire :**
- ❌ Ne pas ajouter de couleurs
- ❌ Ne pas ajouter de polices (sauf pour identifier les titres)
- ❌ Ne pas faire de détails de contenu (texte de remplissage)
- ❌ Ne pas confondre avec les designs (e2-5, e2-6, e2-7)
- ❌ Ne pas changer la hiérarchie du wireframe

---

## 📝 Notes

**Pour chaque écran :**
- **Nom de l'écran :** [Nom]
- **Catégorie :** [Navigation / Login / Formulaire / Profil / Paramètres / Erreur / Loading / Vid<NAME> ]
- **Type d'écran :** [Home, Login, Register, Dashboard, Sessions, Session Detail, Profile, Edit Profile, Settings, Error, Loading, Empty, Search, etc.]
- **État :** [Initial, Chargement, Idéal, Vide, Erreur]
- **Hiérarchie :** [H1 > H2 > H3 > H4 > Body]
- **Navigation :** [Nav bar top / Nav bar bottom]

**Pour la navigation :**
- **Desktop :** [NAVBAR TOP], items horizontaux, scrollable
- **Mobile :** [NAVBAR BOTTOM], items verticaux, sticky

**Pour le contenu :**
- **Header :** [H1, H2, H3, H4, BODY]
- **Section :** [Header, Card, List, Input, Button, Navigation, etc.]
- **Footer :** [Footer, Link, Icon, Social, Copyright, Legal, etc.]

**Pour les éléments :**
- **Button :** [BUTTON primary], [BUTTON secondary], [BUTTON ghost], [BUTTON danger], [BUTTON disabled]
- **Input :** [INPUT], [INPUT checked], [INPUT disabled], [INPUT invalid]
- **Card :** [CARD], [CARD checked], [CARD disabled], [CARD invalid]
- **List :** [LIST], [LIST checked], [LIST disabled], [LIST invalid]
- **Table :** [TABLE], [TABLE checked], [TABLE disabled], [TABLE invalid]
- **Form :** [FORM], [FORM checked], [FORM disabled], [FORM invalid]
- **Alert :** [ALERT info], [ALERT success], [ALERT warning], [ALERT error]
- **Modal :** [MODAL], [MODAL checked], [MODAL disabled], [MODAL invalid]
- **Tabs :** [TABS], [TABS checked], [TABS disabled], [TABS invalid]
- **Accordions :** [ACCORDIONS], [ACCORDIONS checked], [ACCORDIONS disabled], [ACCORDIONS invalid]
- **Skeleton :** [SKELETON], [SKELETON checked], [SKELETON disabled], [SKELETON invalid]
- **Loading :** [LOADING], [LOADING checked], [LOADING disabled], [LOADING invalid]
- **Empty :** [EMPTY], [EMPTY checked], [EMPTY disabled], [EMPTY invalid]

**Pour les transitions :**
- **From :** [Écran de départ]
- **To :** [Écran d'arrivée]
- **Transition :** [Transition type, animation]

---

## 📋 Template pour chaque écran

```markdown
### Écran : [Nom de l'écran]

**Catégorie :** [Navigation / Login / Formulaire / Profil / Paramètres / Erreur / Loading / Vide]  
**Type :** [Home, Login, Register, Dashboard, Sessions, Session Detail, Profile, Edit Profile, Settings, Error, Loading, Empty, Search, etc.]  
**État :** [Initial, Chargement, Idéal, Vide, Erreur]  
**Hiérarchie :** [H1 > H2 > H3 > H4 > Body]  
**Transition :** [From, To]  
**Navigation :** [Nav bar top / Nav bar bottom]  
**Responsive :** [Desktop, Mobile, Desktop/Mobile]  

**Wireframe (Desktop) :**
```
+-----------------------------------------------------------------------------------------------+
| [NAVBAR TOP]                                                                                   |
| [LOGO] [Menu 1] [Menu 2] [Menu 3] [Menu 4] [Menu 5]                                          |
+-----------------------------------------------------------------------------------------------+
|                                                                                                |
| +-------------------------------------------------------------------------------+            |
| |                                                                                 |            |
| | [HEADER]                                                                      |            |
| | +---------------------------------------------------------------------------+ |            |
| | | [H1] Titre principal (Bold, 32px, #1D1D1F)                                | |            |
| | +---------------------------------------------------------------------------+ |            |
| |                                                                                 |            |
| | [SECTION 1]                                                                   |            |
| | +---------------------------------------------------------------------------+ |            |
| | | [H2] Titre de section (Semi-Bold, 28px, #1D1D1F)                          | |            |
| | | +-----------------------------------------------------------------------+ | |            |
| | | | [CARD] [Card 1]                                                 | | |            |
| | | | [CARD] [Card 2]                                                 | | |            |
| | | | [CARD] [Card 3]                                                 | | |            |
| | | +-----------------------------------------------------------------------+ | |            |
| | |                                                                                 | |            |
| | | [SECTION 2]                                                                   | |            |
| | | +-----------------------------------------------------------------------+ | |            |
| | | | [H3] Titre de composant (Medium, 24px, #1D1D1F)                       | | |            |
| | | | [LIST] [Liste 1] [Liste 2] [Liste 3] [Liste 4] [Liste 5] [Liste 6]| | |            |
| | | +-----------------------------------------------------------------------+ | |            |
| | |                                                                                 | |            |
| | +---------------------------------------------------------------------------+ |            |
| |                                                                                 |            |
| +---------------------------------------------------------------------------+                |
|                                                                                 |            |
| [FOOTER]                                                                        |            |
+-----------------------------------------------------------------------------------------------+
```

**Explications :**

**[NAVBAR TOP] :**
- Position : Top (sticky), top: 0px, height: 64px, items: [LOGO], [Menu 1], [Menu 2], [Menu 3], [Menu 4], [Menu 5]
- Style : [Style Apple Desktop]
- Items : [Style Apple Desktop items]
- Logo : [Logo, Icon, Image, Text, Avatar, etc.]
- Menu : [Menu, Item, Link, etc.]
- Item : [Item, Link, Text, etc.]

**[HEADER] :**
- Position : Top of header
- Style : [Style Apple Desktop header]
- Item : [Item, Title, Text, etc.]
- Title : [Title, H1, H2, H3, H4, etc.]
- Text : [Text, Body, Small, Caption, etc.]
- H1 : [H1 style, H2, H3, H4]
- H2 : [H2 style, H3, H4]
- H3 : [H3 style, H4]
- H4 : [H4 style]

**[SECTION 1] :**
- Position : Under [HEADER]
- Style : [Style Apple Desktop section 1]
- Item : [Item, Card, List, Input, Button, Navigation, etc.]
- Title : [Title, H1, H2, H3, H4]
- Text : [Text, Body, Small, Caption]
- Card : [Card, Stat, List, Input, Button, etc.]
- List : [List, List, List]
- Input : [Input, Input checked, Input disabled, Input invalid]
- Button : [Button, Button primary, Button secondary, Button ghost, Button danger, Button disabled]

**[SECTION 2] :**
- Position : Under [SECTION 1]
- Style : [Style Apple Desktop section 2]
- Item : [Item, Card, List, Input, Button, Navigation, etc.]
- Title : [Title, H1, H2, H3, H4]
- Text : [Text, Body, Small, Caption]
- Card : [Card, Stat, List, Input, Button, etc.]
- List : [List, List, List]
- Input : [Input, Input checked, Input disabled, Input invalid]
- Button : [Button, Button primary, Button secondary, Button ghost, Button danger, Button disabled]

**[FOOTER] :**
- Position : Bottom
- Style : [Style Apple Desktop footer]
- Item : [Item, Link, Icon, Social, Copyright, Legal, etc.]
- Link : [Link, Text, Icon, Social, Copyright, Legal, etc.]
- Icon : [Icon, Icon, Icon]
- Social : [Social, Social, Social]
- Copyright : [Copyright, Year, Name, etc.]
- Legal : [Legal, Legal, Legal]

**Transitions :**
- From : [From screen]
- To : [To screen]
- Transition : [Transition type, animation]

**Notes :**
- [Note 1]
- [Note 2]
- [Note 3]
```

**Note :** Chaque écran doit être dans le bon état (initial, chargement, idéal, vide, erreur).

---

**Fini ! Vos wireframes desktop sont prêts.**

---

**Date de création :** ________________  
**Signé :** _________________________
<EOF>