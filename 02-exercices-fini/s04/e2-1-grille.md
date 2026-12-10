# 📏 Grille UX/UI Bonnes Pratiques — AvironLog (ICT 291)
## **e2-1** — Les 5 Dimensions d'Audit

**Module :** ICT 291 · Développer des interfaces utilisateurs (UI)  
**Semaine :** 4  
**Durée :** Reference document (à utiliser pour les audits)  
**Document :** Grille de référence à copier dans vos rapports d'audit

---

## 🎯 Objectif de la Grille

Cette grille vous permettra d'auditer de manière **structurée et mesurable** n'importe quelle interface utilisateur.

**Principe fondamental :** Les bonnes pratiques ne sont pas des opinions, ce sont des **mesures**.

---

## 📊 Les 5 Dimensions d'Audit

### **1. Lisibilité (0-20 points)**

| Sous-critère | 1 (désastreux) | 2 (très mal) | 3 (moyen) | 4 (bien) | 5 (excellent) |
|--------------|---------------|-------------|----------|---------|---------------|
| **Hiérarchie visuelle** | Pas de titres, tout en bloc | 1 seul type de titre | H1>H2>H3, mais H4+ | H1-H3 clairs |
| **Taille du corps** | < 12px | 12-14px | 14-15px | 15-16px | 16px+ |
| **Interligne** | < 1.2 | 1.2-1.3 | 1.3-1.4 | 1.4-1.5 | 1.5-1.8 |
| **Espacement paragraphes** | Pas d'espacement | < 8px | 8-12px | 12-16px | 16px+ |
| **Contras<NAME>e texte** | < 3:1 | 3-4:1 | 4-4.5:1 | 4.5-7:1 | 7:1+ |
| **Taille des icônes** | < 16px | 16-20px | 20-24px | 24-32px | 32px+ |
| **Densité** | > 60 mots à l'écran | 50-60 | 40-50 | 30-40 | < 30 |

**Total Lisibilité :** 7 sous-critères × vos notes / 5 × 20 = ___ / 20

---

### **2. Navigation (0-20 points)**

| Sous-critère | 1 (désastreux) | 2 (très mal) | 3 (moyen) | 4 (bien) | 5 (excellent) |
|--------------|---------------|-------------|----------|---------|---------------|
| **Barre de navigation** | Pas de nav | Pas d'indicateur actif | Indicateur flou | Indicateur clair | Indicateur avec icône+texte |
| **Fil d'Ariane** | Pas de breadcrumbs | Breadcrumbs inutiles | Quelques breadcrumbs | Breadcrumbs sur 2+ niveaux | Breadcrumbs complets et clairs |
| **Pages d'erreur** | 404 générique "Erreur" | 404 "Page introuvable" | 404 + message | 404 + message + navigation | 404 + message + navigation + retour |
| **Appels à l'action** | "ICI", "CLIQUEZ" | "Suivant", "Voir plus" | Texte clair mais multiple | 1-2 actions claires | Action primaire unique et visible |
| **Liens internes** | Pas de liens | Liens hors contexte | Liens avec contexte | Liens bien contextualisés | Liens avec breadcrumb + contexte |
| **Boutons secondaires** | Invisibles ou cachés | Faible contraste | Contraste OK mais petit | Taille OK, contraste correct | Différents styles (primaire/secondaire) |
| **Orientation utilisateur** | Pas de contexte | Contexte ambigu | Contexte partiel | Contexte clair | Contexte complet (où je suis + comment naviguer) |

**Total Navigation :** 8 sous-critères × vos notes / 5 × 20 = ___ / 20

---

### **3. Feedback (0-20 points)**

| Sous-critère | 1 (désastreux) | 2 (très mal) | 3 (moyen) | 4 (bien) | 5 (excellent) |
|--------------|---------------|-------------|----------|---------|---------------|
| **État bouton (hover)** | Aucun changement | Changement invisible | Changement discret | Changement clair | Changement + animation |
| **État bouton (active/clic)** | Rien | Flash bref | Feedback visible | Feedback clair et持久 | Animation + message + feedback |
| **Chargement (loading)** | Sans indication | Spinner uniquement | Skeleton + spinner | Skeleton complet + micro-anim | Skeleton + indication temporelle |
| **Succès (après soumission)** | Redirection seule | Message après page | Message + retour | Message + bouton d'action | Message + animation + bouton + contexte préservé |
| **Erreur** | "Erreur" générique | Erreur + message | Erreur + message + champs concernés | Erreur + message + correction auto | Erreur + message + correction + feedback visuel |
| **Curseurs** | Pointeur partout | Mixture incohérent | Curseurs appropriés | Très bons curseurs | Curseurs perfects + animations |
| **Indicateurs de progression** | Pas d'indicateur | Progress bar statique | Progress bar animée | Progress + temps estimé + pourcentage | Complexe : bar + temps + % + avatar + musique |

**Total Feedback :** 7 sous-critères × vos notes / 5 × 20 = ___ / 20

---

### **4. Cohérence (0-20 points)**

| Sous-critère | 1 (désastreux) | 2 (très mal) | 3 (moyen) | 4 (bien) | 5 (excellent) |
|--------------|---------------|-------------|----------|---------|---------------|
| **Système de design** | Chacun fait son style | 2-3 styles différents | Quelques composants partagés | Bibliothèque de composants | Système complet et documenté |
| **Boutons** | Styles différents à chaque page | 2-3 variations | Style uniforme | Style + variétés contextuelles | Style de base + variantes (primary/secondary/danger) |
| **Titres** | Polices différentes partout | 2-3 tailles différentes | Tailles cohérentes | Hiérarchie claire et uniforme | Système de titres (H1-H6) rigoureux |
| **Espacements** | Variables aléatoires | Quelques échelles différentes | Échelle 8px appliquée | Échelle de 8px rigoureuse | Système d'espacement complet (0-72px) |
| **Couleurs** | Pas de palette | Couleurs aléatoires | Palette définie | Palette + contrastes | Palette complète + accessibilité vérifiée |
| **Polices** | Chacune son police | 2-3 familles différentes | 2 familles max | 1 famille, 6 poids | 1 famille, hiérarchie parfaite |
| **Icônes** | Styles et tailles différentes | Quelques styles cohérents | Style cohérent | Style + grille iconographique | Bibliothèque iconographique complète |

**Total Cohérence :** 7 sous-critères × vos notes / 5 × 20 = ___ / 20

---

### **5. Accessibilité (0-20 points)**

| Sous-critère | 1 (désastreux) | 2 (très mal) | 3 (moyen) | 4 (bien) | 5 (excellent) |
|--------------|---------------|-------------|----------|---------|---------------|
| **Contraste texte** | < 2:1 | 2-3:1 | 3-4:1 | 4-4.5:1 | 4.5:1+ (AAA sur gros texte) |
| **Nav au clavier** | Pas de tabindex | Navigation partielle | Navigation presque complète | Navigation complète | Navigation + focus visible + sauts logiques |
| **Images** | Images décoratives brutes | Alt minimaliste | Alt contextuel | Alt complet + décorative + remplacable | Alt + décoratif + remplacable + image originale conservée |
| **Liens** | #, cliquer ici, lien | Liens avec mots-clés seuls | Liens contextuels | Liens complets + contexte | Liens complets + contexte + alt + focus |
| **Formulaires** | Labels absents | Labels hors champ | Labels + placeholders | Labels + placeholders + erreurs claires | Labels + placeholders + erreurs claires + validation visible + aria |
| **Cibles tactiles** | < 24x24px | 24-36x24-36px | 36-44px | 44-48px | ≥ 44x44px partout |
| **Langue HTML** | Pas de lang | Lang incorrecte | Lang correcte | Lang + dir + variant | Lang + dir + variant + fallback + régional |
| **ARIA** | Pas d'ARIA inutile | Quelques ARIA | ARIA nécessaire | ARIA + roledescription | ARIA complet + roledescription + live regions |

**Total Accessibilité :** 9 sous-critères × vos notes / 5 × 20 = ___ / 20

---

## 📝 Comment Utiliser Cette Grille

### **Étape 1 : Analyse visuelle**
Observez l'interface sans toucher au code. Notez les impressions, les blocages, les incohérences.

### **Étape 2 : Évaluation dimension par dimension**
Pour chaque dimension (lisibilité, navigation, feedback, cohérence, accessibilité) :
- Évaluez chaque sous-critère (1 à 5)
- Notez les points faibles les plus graves (celui avec le score le plus bas)
- Identifiez les points forts (celui avec le score le plus haut)

### **Étape 3 : Calcul du score global**
Pour chaque dimension, calculez la moyenne des sous-critères.
Exemple : Lisibilité = (note hiérarchie + note corps + note interligne + ...) / 7 sous-critères

### **Étape 4 : Priorisation**
1. Trouvez la dimension la plus faible (score global le plus bas)
2. Trouvez le sous-critère le plus faible à l'intérieur de cette dimension
3. C'est votre priorité N°1 de correction

### **Étape 5 : Recommandations mesurables**
Pour chaque sous-critère en dessous de 4, proposez une correction chiffrée :
- "Augmenter la taille à 24px" (pas "rendre plus visible")
- "Changer le contraste de 3:1 à 5:1" (pas "améliorer le contraste")
- "Ajouter une icône" (préciser : type, taille, couleur)

### **Étape 6 : Calcul du score global**
```
Score global = (lisibilité + navigation + feedback + cohérence + accessibilité) / 5
Score parfait : 100 / 5 = 20
Score minimum pour passer : 10 / 5 = 2
```

---

## 📋 Template pour votre Rapport d'Audit

```markdown
# Design Roast — Grille d'Audit

## Écran : [nom du fichier ou de la page]
- **URL :** [si applicable]
- **Contexte :** [quoi, pour qui, quel moment]
- **Auditeur :** [votre nom]
- **Date :** [jj-mm-aa]

---

## Résultats par dimension

### 1. Lisibilité (___ / 20)
| Sous-critère | Note (1-5) | Justification |
|--------------|----------|---------------|
| Hiérarchie | | |
| Taille corps | | |
| ... | | |

**Meilleur sous-critère :** [lequel] : [note]  
**Pire sous-critère :** [lequel] : [note]  
**Priorité de correction :** [lequel] et pourquoi

### 2. Navigation (___ / 20)
| Sous-critère | Note (1-5) | Justification |
|--------------|----------|---------------|
| ... | | |

**Priorité de correction :**

### 3. Feedback (___ / 20)
...

### 4. Cohérence (___ / 20)
...

### 5. Accessibilité (___ / 20)
...

---

## Score global
**___ / 20**

**Verdict :**
- 18-20 : 🏆 Excellent
- 14-17 : 👍 Bon, quelques ajustements
- 10-13 : ⚠️ Moyen, à retravailler
- 0-9 : 🚨 Désastreux, reconstruction recommandée

---

## Priorités de correction (top 3)

1. **[Dimension]** : [sous-critère] - "Correction mesurable"
2. ...
3. ...

---

## Temps d'audit
- Analyse : ___ min
- Notation : ___ min
- Total : ___ min
```

---

## 🎓 Leçons Clés

1. **Ne dites pas "je n'aime pas"** → Dites "c'est en dessous de X standard"
2. **Ne dites pas "c'est moche"** → Dites "le contraste est de Y:1, alors que Z:1 est requis"
3. **Ne dites pas "ça ne marche pas bien"** → Dites "le temps de réponse est de X ms, alors que Y ms est recommandé"
4. **Toujours proposer une correction chiffrée** : Un nombre, un ratio, une taille
5. **La règle des 5 dimensions est inaltérable** : C'est le minimum vital pour une interface utilisable
6. **Un score de 3+ par dimension = interface acceptable** : Au-delà, c'est le temps de retravailler

---

## 🚀 Pour l'Exercice e2-1 (Roast)

Votre mission : Utiliser **cette grille** pour analyser les 4 captures HTML fournies.

**Pour chaque capture :**
1. Ouvrez le fichier HTML dans votre navigateur
2. Évaluez les 5 dimensions avec leurs sous-critères
3. Notez chaque sous-critère (1-5) avec une justification
4. Calculez les scores dimensionnels et le score global
5. Identifiez la priorité de correction
6. Rédigez une recommandation mesurable

**À éviter :**
- ❌ "C'est horrible"
- ❌ "Je déteste ce bleu"
- ❌ "Bof, ça va"
- ❌ "On pourrait faire mieux"

**À privilégier :**
- ✅ "Le contraste du titre est de 2.8:1, alors que 4.5:1 est requis pour le niveau AA"
- ✅ "La barre de navigation n'indique pas la page active"
- ✅ "Le bouton a un curseur 'pointeur' alors qu'il est interactif"
- ✅ "L'image a un attribut alt vide alors qu'elle est informative"

---

## 📚 Ressources Complémentaires

- **Grille ICT 291 complète** : Voir e2-1-grille.md et s04-av2-audit-gestalt-heuristiques.md
- **WCAG 2.2 - Critères de succès** : https://www.w3.org/WAI/WCAG22/quickref
- **Règle de la zone pouce (mobile)** : https://www.google.com/search?q=mobile+thumb+zone
- **Contraste calculateur** : https://webaim.org/resources/contrastchecker/

---

**Fin de la grille de référence e2-1**

---

**Utilisez cette grille pour remplir vos rapports d'audit.**
<EOF>