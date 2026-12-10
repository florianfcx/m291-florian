# 🛒 Prédiction du Comportement Caisse — AvironLog (ICT 291)
## **e1-8** — La Caisse du Kiosque

**Module :** ICT 291 · Développer des interfaces utilisateurs (UI)  
**Semaine :** 3  
**Durée :** 25 minutes  
**Interdit :** Demander la réponse à une IA avant d'avoir écrit vos 4 prédictions

---

## 🎯 Objectif

Prédire le comportement d'une caisse de ticket (simulation du Paléo) sans faire tourner le code.

**Livrable :** Fichier `predictions-caisse.md` avec les 4 prédictions écrites.

**Score de passage :** Au moins 3/4 prédictions justes (ou erreur expliquée clairement).

---

## 📋 Scénario 1 : Un Clic sur Frites

```html
<div id="Total">…</div>
<button id="btnFrites">Frites (6)</button>
```

```javascript
// Gestion du bouton Frites
document.getElementById("btnFrites").addEventListener("click", function () {
  var total = [];
  total.push("Frites");
});
```

**Question 1 : Après avoir cliqué sur le bouton "Frites", que se trouve dans la variable `total` ?**

- [ ] La chaîne de texte "6"
- [ ] La chaîne de texte "Frites"
- [ ] Le tableau `["Frites"]`
- [ ] Le tableau `["6"]`
- [ ] Aucun changement

**Question 2 : Et ce qui s'affiche dans l'écran `<div id="Total">` ?**

- [ ] "6" (converti en chaîne)
- [ ] "Frites" (chaîne du tableau)
- [ ] Le tableau entier `["Frites"]`
- [ ] `0` (non changé)
- [ ] Une erreur

**Ma prédiction pour le scénario 1 :**

```
Après clic sur Frites :
  Variable total = ________________
  Ce qui s'affiche = ________________
  
Pourquoi : _______________________
```

---

## 📋 Scénario 2 : Frites, puis Boisson

```html
<div id="Total">…</div>
<button id="btnFrites">Frites (6)</button>
<button id="btnBoisson">Boisson (4)</button>
```

```javascript
// Frites (déjà fait)
document.getElementById("btnFrites").addEventListener("click", function () {
  var total = [];
  total.push("Frites");
  console.log("total =", total, type(total));
});

// Boisson
document.getElementById("btnBoisson").addEventListener("click", function () {
  total.push("Boisson");
  console.log("total =", total, type(total));
  var totalP = 0;
  for (var i = 0; i < total.length; i++) {
    totalP += total[i];
  }
  document.getElementById("Total").textContent = totalP;
});
```

**Question 3 : Après avoir cliqué d'abord sur Frites, puis sur Boisson :**

- [ ] La variable `total` contient une chaîne et la variable `totalP` fonctionne
- [ ] La variable `total` contient un tableau et la variable `totalP` fonctionne
- [ ] La variable `total` contient un tableau mais `totalP` est une chaîne (bug)
- [ ] Une erreur se produit car `total[i]` ne peut pas être converti en nombre

**Question 4 : Ce qui s'affiche dans `<div id="Total">` est :**

- [ ] 10 (6 + 4)
- [ ] 6 (juste la chaîne "Frites")
- [ ] 4 (la boucle sur le tableau donne le dernier élément ajouté)
- [ ] `NaN` (Not a Number)

**Ma prédiction pour le scénario 2 :**

```
Après clic Frites puis Boisson :
  Variable total = ________________ (type : ____)
  Ce qui s'affiche = ________________ (explication : ___________)
  
Ce que j'apprends : _________________
```

---

## 📋 Scénario 3 : Code Promo PALEO

```html
<div id="Total">…</div>
<button id="btnAppliquer">Appliquer</button>
<input type="text" id="promo" placeholder="Code promo">
```

```javascript
document.getElementById("btnAppliquer").addEventListener("click", function () {
  var code = document.getElementById("promo").value;
  if (code === "PALEO") {
    total = "0";
    console.log("Promo validée : prix en cours de calcul");
  } else {
    console.log("Code invalide : le prix reste inchangé");
  }
});
```

**Question 5 : J'ai cliqué sur "Frites", puis j'ai tapé "PALEO" dans l'input, puis "Appliquer" :**

- [ ] Total = 0 (et un message de confirmation dans la console)
- [ ] Total = 6 (le code n'a pas changé le prix)
- [ ] Une erreur "total is not defined"
- [ ] Total = "PALEO" (le code a remplacé le prix)

**Question 6 : La variable `total` après le clic sur "Appliquer" avec le code PALEO :**

- [ ] Le nombre 6
- [ ] La chaîne "0"
- [ ] La chaîne "PALEO"
- [ ] `undefined`
- [ ] Le tableau ["Frites"]

**Ma prédiction pour le scénario 3 :**

```
Après code promo PALEO :
  Variable total = ________________ (type : ____)
  Ce qui s'affiche = ________________ (pourquoi : ____________)
  Message dans la console : ________________
  
Ce que j'apprends : ___________________
```

---

## 📋 Scénario 4 : Vider le Panier

```html
<div id="Total">…</div>
<button id="btnVider">Vider le panier</button>
```

```javascript
document.getElementById("btnVider").addEventListener("click", function () {
  total = [];
  totalP = 0;
  document.getElementById("Total").textContent = "0";
  console.log("Corbeille vidée : total =", totalP);
});
```

**Question 7 : Après avoir cliqué sur "Vider le panier" :**

- [ ] L'écran affiche "0" et `total` est un tableau vide `[]`
- [ ] L'écran affiche `[]` et `totalP` est 0
- [ ] L'écran affiche "0" mais `total` n'est pas initialisé
- [ ] Une erreur "total is not defined"

**Question 8 : Si après avoir vidé, je clique à nouveau sur "Frites" :**

- [ ] Tout marche normalement
- [ ] Erreur "cannot read property of undefined"
- [ ] L'écran affiche [] ou 0
- [ ] `total` devient une chaîne

**Ma prédiction pour le scénario 4 :**

```
Après clic "Vider" puis "Frites" :
  Variable total = ________________ (type : ____)
  Ce qui s'affiche = ________________
  Comportement : ____________________________________________
  
Ce que j'apprends : _________________
```

---

## 📊 Grille d'Auto-Évaluation

| Scénario | Ma prédiction | Résultat réel | Correct ? |
|----------|---------------|---------------|-----------|
| 1 | [réponse 1] | [réponse 1] | [ ] |
| 2 | [réponse 2] | [réponse 2] | [ ] |
| 3 | [réponse 3] | [réponse 3] | [ ] |
| 4 | [réponse 4] | [réponse 4] | [ ] |
| **TOTAL** | | | **___ / 4** |

---

## 🔍 Si Vous Faites des Erreurs : Comprendre les Pièges

### Piège 1 : Le type de la variable `total`

```javascript
// AU BON HEUR (tableau)
var total = [];
total.push("Frites");
console.log("total =", total, type(total));
// Affiche : total = Array(1) object: Object

// PROBLEME : on ajoute des chaînes dans un tableau, mais plus tard on essaie de faire des maths
```

**Leçon :** `Array` ne peut pas être sommé avec `+`. Il faut des nombres, pas des chaînes.

### Piège 2 : La concaténation par erreur

```javascript
var total = "";
total += "Frites";
total += "Boisson";
// total = "FritesBoisson"

var total = "";
total += "6";
total += "4";
// total = "64"  ← On a converti les nombres en chaînes !
```

**Leçon :** Dans JS, `"" + 6` = `"6"`, mais `"" + "6"` = `"6"`. L'opérateur `+=` sur une chaîne fait de la concaténation.

### Piège 3 : La variable `total` qui disparaît

```javascript
var total = [];
// ... du code ...
total = [];  // Réinitialisation

total = "0";  // Plus un tableau, plus une chaîne !

// Puis un code qui écrit sur "total" alors que ce n'est plus le même type
```

**Leçon :** Dans une page avec plusieurs boutons, **tous les boutons ne gèrent pas le même type de variable**.

---

## 📝 Grille d'Explication (si vous ne faites pas de prédictions par écrit)

**Scénario :** [numéro]

**Ma prédiction était :** [votre réponse]

**Ce qui s'est passé en réalité :** [réponse réelle + observations de la console]

**Pourquoi j'ai tort/raison :**

[Expliquez avec les termes clés : chaîne, boîte (array), type de la variable, conversion implicite, etc.]

---

## 📝 Journal de l'Expérience

```markdown
## Journal - e1-8 - La Caisse du Kiosque

### Expérience 1 (prédictions écrites)
- **Prédictions :** 4/4
- **Résultat :** ✅ Tous justes

**Compréhension :** J'ai bien compris la gestion des états variables dans un système avec plusieurs boutons.

### Expérience 2 (avec l'IA)
- **Outil IA :** [Nom]
- **Code proposé :** Copié-collé
- **Mes prédictions matchent-elles ? :** [ ]

**Si non, analyse :**
- Le bug est dans : [lequel des 4 scénarios]
- Cause probable : [type, conversion, initialisation, etc.]
- Correction proposée :

### Ce que j'ai retenu
1. _________________________________________________
2. _________________________________________________
3. _________________________________________________
```

---

## ✅ Checklist de Validation

- [ ] Les 4 prédictions sont écrites dans `predictions-caisse.md`
- [ ] Au moins 3/4 sont correctes
- [ ] Si erreurs : explications claires avec les mots clés (chaîne, tableau, variable, type)
- [ ] Code testé manuellement (F5 après chaque scénario)
- [ ] Si je devais utiliser l'IA : je lui demande d'expliquer le code, pas juste de me donner le résultat

---

## 🚀 Prochaines Étapes

**Ensuite dans cette semaine :**
- **e1-9** : La setlist coincée (problème de drag-and-drop)
- **e1-10** : L'auto-évaluation (quiz formative)
- **e1-11** : L'audit historique (évolution dans le temps)

**En lien avec votre projet :**
- Ajouter un composant avec plusieurs états (chargement, erreur, vide, résultat)
- Penser à l'initialisation des variables
- Gérer le fait qu'un composant peut changer les données d'un autre

---

**Fin de la fiche d'atelier e1-8**

---

**Date de completion :** ________________  
**Signature :** _________________________
<EOF>