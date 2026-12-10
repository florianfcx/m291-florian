# 🎯 Prédiction d'Exécution — AvironLog (ICT 291)
## **e1-6** — Prédis avant de cliquer

**Module :** ICT 291 · Développer des interfaces utilisateurs (UI)  
**Semaine :** 3  
**Durée :** 30 minutes  
**Règle d'or :** Interdiction formelle de solliciter une IA avant de consigner vos prédictions par écrit

---

## 📋 Les 6 Extraits à Étudier

### **Extrait 1 — Projection visuelle (Injection de texte)**

```javascript
document.getElementById("out1").textContent = "Bonjour la classe";
```

**Prédiction :**
- **Ce qui s'affichera sur l'écran :**
  - [ ]
- **Ce qui apparaitra dans la console :**
  - [ ]

**Après test, si mon prédiction est fausse :**
- **Mon hypothèse était :** [reformulez]
- **Ce qui s'est réellement passé :** [explanation]
- **Ce que j'apprends :** [leçon]

---

### **Extrait 2 — Arithmétique d'état (Addition de variables)**

```javascript
let a = 4;
let b = 3;
let total = a + b;
document.getElementById("out2").textContent = total;
```

**Prédiction :**
- **Ce qui s'affichera sur l'écran :**
  - [ ]
- **Ce qui apparaitra dans la console :**
  - [ ]

**Après test, si mon prédiction est fausse :**
- **Mon hypothèse était :** [reformulez]
- **Ce qui s'est réellement passé :** [explanation]
- **Ce que j'apprends :** [leçon]

---

### **Extrait 3 — Longueur de collection (.length)**

```javascript
let fruits = ["pomme", "poire", "kiwi"];
document.getElementById("out3").textContent = fruits.length;
```

**Prédiction :**
- **Ce qui s'affichera sur l'écran :**
  - [ ]
- **Ce qui apparaitra dans la console :**
  - [ ]

**Après test, si mon prédiction est fausse :**
- **Mon hypothèse était :** [reformulez]
- **Ce qui s'est réellement passé :** [explanation]
- **Ce que j'apprends :** [leçon]

---

### **Extrait 4 — Branchement conditionnel (if / else)**

```javascript
let note = 5;
let texte;
if (note >= 4) {
  texte = "suffisant";
} else {
  texte = "insuffisant";
}
document.getElementById("out4").textContent = texte;
```

**Prédiction :**
- **Ce qui s'affichera sur l'écran :**
  - [ ]
- **Ce qui apparaitra dans la console :**
  - [ ]

**Après test, si mon prédiction est fausse :**
- **Mon hypothèse était :** [reformulez]
- **Ce qui s'est réellement passé :** [explanation]
- **Ce que j'apprends :** [leçon]

---

### **Extrait 5 — Boucle de répétition (for loop)**

```javascript
let message = "";
for (let i = 1; i <= 3; i = i + 1) {
  message = message + i + " ";
}
document.getElementById("out5").textContent = message;
```

**Prédiction :**
- **Ce qui s'affichera sur l'écran :**
  - [ ]
- **Ce qui apparaitra dans la console :**
  - [ ]

**Après test, si mon prédiction est fausse :**
- **Mon hypothèse était :** [reformulez]
- **Ce qui s'est réellement passé :** [explanation]
- **Ce que j'apprends :** [leçon]

---

### **Extrait 6 — Écouteur d'interaction (addEventListener)**

```javascript
let n = 0;
document.getElementById("b6").addEventListener("click", function () {
  n = n + 1;
  document.getElementById("out6").textContent = n;
});
```

**Instructions :** Cliquez plusieurs fois sur le bouton.

**Prédiction (après 1 clic) :**
- **Ce qui s'affichera sur l'écran :**
  - [ ]
- **Ce qui apparaitra dans la console :**
  - [ ]

**Après test, si mon prédiction est fausse :**
- **Mon hypothèse était :** [reformulez]
- **Ce qui s'est réellement passé :** [explanation]
- **Ce que j'apprends :** [leçon]

---

## 📊 Grille d'Auto-Évaluation Finale

**Comptez vos prédictions correctes sur :**

| Élément | Prédictions correctes / Total |
|---------|----------------------------|
| Extrait 1 | [ ] / 2 |
| Extrait 2 | [ ] / 2 |
| Extrait 3 | [ ] / 2 |
| Extrait 4 | [ ] / 2 |
| Extrait 5 | [ ] / 2 |
| Extrait 6 | [ ] / 2 |
| **TOTAL** | **___ / 12** |

**Ma note de passage :**
- [ ] < 8/12 → Revoir les concepts de base (variables, console)
- [ ] 8-10/12 → Prêt pour la semaine suivante
- [ ] 11-12/12 → Excellent ! Vous avez compris l'exécution du code

---

## 💡 Points Clés à Retenir

1. **L'ordre est crucial :** Le JavaScript s'exécute de haut en bas, ligne par ligne.
2. **La console est votre amie :** Elle vous dit exactement ce qui se passe en mémoire.
3. **La prédiction est un entraînement :** Se tromper, c'est apprendre.
4. **Le DOM n'est pas la mémoire :** Ce qui est dans une variable n'apparaît pas automatiquement à l'écran.

---

## 🚀 Prochaines Étapes

Dans les semaines suivantes, vous appliquerez ces principes pour :
- **e1-7** : Trouver où l'IA se trompe (l'IA a tort)
- **e1-8** : Déboguer des calculs (la caisse du kiosque)
- **e1-9** : Comprendre les bugs de drag-and-drop (la setlist coincée)

---

**Fin de la fiche d'atelier e1-6**

---

**Date de completion :** ________________  
**Signé :** _________________________  
**Signature tuteur :** _______________
<EOF>