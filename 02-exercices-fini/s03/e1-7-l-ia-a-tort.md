# 🔍 Diagnostic d'IA à Tort — AvironLog (ICT 291)
## **e1-7** — La Passerelle Manquante

**Module :** ICT 291 · Développer des interfaces utilisateurs (UI)  
**Semaine :** 3  
**Durée :** 20 minutes  
**Objectif :** Résoudre une désynchronisation entre l'état mémoire et l'affichage DOM

---

## 🎯 Scénario

Une collègue graphiste a demandé à une IA de générer un compteur de likes pour une galerie photo. Elle vient vous trouver :

> « J'ai cliqué dix fois sur le bouton Cœur, le chiffre reste bloqué à zéro ! L'IA m'a généré du code complètement cassé. »

Votre mission : **Diagnostiquer et corriger** ce bug sans tout rejeter.

---

## 📋 Code Initial (généré par l'IA)

```html
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Compteur de likes</title>
  <style>
    :root { --ink:#1c1917; --band:#0a84ff; --accent:#ea580c; --bg:#fffefa; }
    * { box-sizing: border-box; }
    body { 
      margin:0; 
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; 
      background:var(--bg); 
      color:var(--ink);
    }
    .container { 
      max-width: 420px; 
      margin: 4rem auto; 
      padding: 1.5rem; 
      background: #fff;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    h1 { font-size: 1.5rem; margin: 0 0 0.5rem; color: var(--accent); }
    .counter { 
      font-size: 3rem; 
      font-weight: 700; 
      text-align: center; 
      padding: 1rem;
    }
    button { 
      background: var(--band); 
      color: white;
      border: 2px solid var(--band);
      padding: 0.6rem 1.2rem;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      margin-top: 1rem;
      font-size: 1rem;
      transition: all 0.2s ease;
    }
    button:hover { background: var(--accent); border-color: var(--accent); }
    button:active { transform: scale(0.98); }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <h1>J'aime ! ❤️</h1>
    </header>
    <div class="counter" id="affiche">0</div>
    <button id="bouton">Cœur</button>
  </div>
  <script>
    const affiche = document.getElementById("affiche");
    let n = 0;

    function activerBoutonCoeur(evenement) {
      n = n + 1;
      console.log("Valeur interne:", n);
    }

    document.getElementById("bouton").onclick = activerBoutonCoeur;
  </script>
</body>
</html>
```

---

## 🔍 Étape 1 : Observation du Bug

**Ouvrez le fichier dans le navigateur et appuyez sur F12.**

**Question 1 :** Que se passe-t-il quand vous cliquez sur le bouton "Cœur" ?

- [ ] L'affichage augmente correctement
- [ ] L'affichage reste bloqué à 0
- [ ] Le navigateur plante
- [ ] Les autres éléments bougent

**Question 2 :** Que voyez-vous dans la console (F12) ?

- [ ] Erreurs rouges de syntaxe
- [ ] Aucune erreur, mais du logging utile
- [ ] L'erreur "document is not defined"
- [ ] Le code ne s'exécute pas du tout

**Question 3 :** Que constataz-vous en comparant la variable interne vs l'affichage ?

- [ ] La variable augmente mais l'affichage ne change pas ← C'EST MON BUG
- [ ] Tout fonctionne correctement
- [ ] L'affichage avance plus vite que la variable
- [ ] L'affichage est désynchronisé mais d'une autre façon

---

## 🔬 Étape 2 : Diagnostic avec Console.log

**Le but est de comprendre où se trouve le calcul correctement et où il manque.**

Insérez cette ligne de code dans votre script, **immédiatement après** la ligne `n = n + 1;`:

```javascript
console.log("Valeur interne (après calcul) :", n);
```

**Réessayez maintenant :**

**Question 4 :** Après avoir cliqué 3 fois, que affiche la console pour "Valeur interne" ?

- [ ] 0
- [ ] 3
- [ ] Une référence à un élément HTML
- [ ] Une erreur

**Question 5 :** Que concluez-vous de cette observation ?

- [ ] Le calcul fonctionne, le problème est ailleurs ← CORRECT
- [ ] Le calcul ne fonctionne pas du tout
- [ ] La variable n'est pas initialisée
- [ ] Il y a une erreur de portée

**Question 6 :** Le code généré par l'IA était-il correct dans sa logique ?

- [ ] NON - La variable est bien incrémentée, c'est l'affichage qui manque ← VÉRIFIEZ
- [ ] OUI - Tout est dans l'ordre
- [ ] PARTIEL - Une erreur de syntaxe
- [ ] IMPOSSIBLE DE DIRE

---

## 🔧 Étape 3 : Correction (La Liaison Manquante)

**Vous devez ajouter une ligne pour relier la variable interne à l'affichage.**

**Question 7 :** Quelle ligne manquante devez-vous ajouter pour corriger le bug ?

```javascript
// À INSÉRER dans la fonction activerBoutonCoeur, APRÈS n = n + 1;
document.getElementById("affiche").textContent = n;
```

**Question 8 :** Où exactement placez-vous cette ligne ?

- [ ] À la fin du script, en dehors de la fonction
- [ ] Au début du script, avant de déclarer la variable
- [ ] Immédiatement après `n = n + 1;` dans la fonction ← CORRECT
- [ ] Après avoir déclaré `const affiche = ...`

**Question 9 :** Pourquoi cette ligne corrige le bug ?

- [ ] Elle change l'ID du bouton
- [ ] Elle met à jour le texte de l'élément DOM avec la valeur actuelle de la variable ← EXPLICATION
- [ ] Elle réinitialise la variable à 0
- [ ] Elle ajoute un style CSS

---

## 📝 Grille de Diagnostic Remplie

| Étape | Bug identifié | Cause probable | Solution |
|-------|--------------|----------------|----------|
| 1 | L'IA a tort | La variable est incrémentée mais le DOM n'est pas mis à jour | Ajouter `.textContent = variable` |
| 2 | Liaison manquante | Confusion entre état mémoire et état visuel | Relier variable et DOM |
| 3 | Résultat après correction | L'affichage et la variable sont synchronisés | Bug résolu ✅ |

---

## 🎓 Ce Que J'Apprends

**Consigne de réponse :**

1. **Le bug était :** L'affichage reste bloqué à 0 même si la variable interne augmente.
2. **La cause :** Le code augmente bien la variable `n` mais oublie de mettre à jour l'élément DOM `#affiche`.
3. **Ce que ça veut dire :** L'IA comprenait la logique (n = n + 1) mais a oublié de "dessiner" le résultat.
4. **La solution :** Une seule ligne manquante `document.getElementById("affiche").textContent = n;`
5. **La leçon :** Dans une interface UI, **tout état interne doit être projeté dans le DOM** après modification.

**La "Passerelle Manquante" :** C'est ce pont invisible entre :
- **État mémoire** (variables JavaScript)
- **État visuel** (HTML DOM)

Si le calcul se fait bien en mémoire, il FAUT le projet dans le DOM pour que l'utilisateur le voie.

---

## ✅ Vérification Finale

Après avoir corrigé le code et rafraîchi la page :

- [ ] Le compteur part de 0
- [ ] Après 1 clic → 1
- [ ] Après 3 clics → 3
- [ ] La console affiche les valeurs à chaque clic
- [ ] Aucun message d'erreur
- [ ] Le comportement semble naturel

**Score de satisfaction :**
- [ ] 🟢 Le code fonctionne parfaitement
- [ ] 🟡 Fonctionne avec des résidus
- [ ] 🔴 Encore des bugs

---

## 📝 Journal de l'Intervention

```
Date : ________________
Durée : ___ minutes

Bug : Désynchronisation affichage/compteur
IA utilisée : [Nom de l'outil]
Erreur : "L'IA a généré la variable mais pas le DOM"

Intervention : Ajout de la liaison DOM (1 ligne)
Résultat : Compteur s'incrémente correctement ✅

Leçon : L'IA ne fait pas de magie - elle oublie souvent de relier la mémoire à l'écran.
```

---

## 🚀 Exercice de Consolidation

**Créez votre propre petit composant avec une désynchronisation volontaire, puis corrigez-le.**

Exemple à corriger :
```html
<div id="titre">Titre initial</div>
<button id="changer">Modifier</button>
```

```javascript
let compteurClics = 0;

document.getElementById("changer").addEventListener("click", () => {
  compteurClics = compteurClics + 1;
  // ← À compléter : mettre à jour l'affichage
});
```

**Correction attendue :**
```javascript
document.getElementById("changer").addEventListener("click", () => {
  compteurClics = compteurClics + 1;
  document.getElementById("titre").textContent = `Titre après ${compteurClics} clics`;
});
```

---

**Fin de la fiche d'atelier e1-7**

---

**Date de completion :** ________________  
**Signature :** _________________________
<EOF>