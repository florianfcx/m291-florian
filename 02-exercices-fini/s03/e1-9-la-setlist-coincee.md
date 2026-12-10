# 🎵 La Setlist Coincée : Débogage d'Interaction Drag & Drop
## **e1-9** — Glisser-Déposer Bloqué dans l'API HTML5

**Module :** ICT 291 · Développer des interfaces utilisateurs (UI)  
**Semaine :** 3  
**Durée :** 30 minutes  
**Fichier de départ :** `setlist.html` (à copier dans votre dépôt)  
**API :** HTML5 Drag & Drop

---

## 🎯 Objectif

Diagnostiquer et corriger les blocages d'une liste de morceaux (setlist) avec glisser-déposer.

**La "pathologie" :** Impossible de déposer un morceau sur une autre zone — le curseur montre le symbole d'interdiction (❌).

**Livrable :**
1. Fichier `fix-setlist.html` (version corrigée)
2. Fichier `analyse-e1-9.md` (explications du bug et de la correction)

---

## 📋 Fichier d'Origine (setlist.html)

### Structure HTML

```html
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Setlist - Festival</title>
  <style>
    :root {
      --bg: #1c1c1e;
      --card: #2c2c2e;
      --accent: #ff9500;
      --text: #ffffff;
      --border: #3a3a3c;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 1.5rem;
      background: var(--bg);
      color: var(--text);
      font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif;
    }
    .setlist {
      max-width: 540px;
      margin: 0 auto;
    }
    .track {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 1rem;
      margin: 0.5rem 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      transition: all 0.2s ease;
    }
    .track h4 { margin: 0; font-size: 1rem; }
    .track .artist { font-size: 0.85rem; color: #888; }
    .track:hover {
      border-color: var(--accent);
      transform: scale(1.01);
    }
    .track.dragging {
      opacity: 0.6;
      transform: scale(0.98);
    }
    .drag-over {
      border: 2px dashed var(--accent);
      background: rgba(255, 149, 0, 0.1);
    }
    .drag-handle {
      cursor: move;
      width: 24px;
      height: 24px;
      padding: 4px;
      border-radius: 4px;
      background: var(--bg);
      border: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .drag-icon {
      width: 16px;
      height: 16px;
      fill: var(--text);
    }
  </style>
</head>
<body>
  <div class="setlist">
    <div class="track" draggable="true" id="track-1">
      <div>
        <h4>Sprint des Champions</h4>
        <div class="artist">Arthur Metzner — Sprint 2026</div>
      </div>
      <div class="drag-handle">
        <svg class="drag-icon" viewBox="0 0 24 24">
          <path d="M7 11h10v2H7zM7 7h10v2H7zM7 15h10v2H7z"/>
        </svg>
      </div>
    </div>
    <div class="track" draggable="true" id="track-2">
      <div>
        <h4>Développement Intérieur</h4>
        <div class="artist">Marie Dubois — Saison 2026</div>
      </div>
      <div class="drag-handle">
        <svg class="drag-icon" viewBox="0 0 24 24">
          <path d="M7 11h10v2H7zM7 7h10v2H7zM7 15h10v2H7z"/>
        </svg>
      </div>
    </div>
    <div class="track" draggable="true" id="track-3">
      <div>
        <h4>Progression Extérieure</h4>
        <div class="artist">Lucas Morel — Outdoor Sprint</div>
      </div>
      <div class="drag-handle">
        <svg class="drag-icon" viewBox="0 0 24 24">
          <path d="M7 11h10v2H7zM7 7h10v2H7zM7 15h10v2H7z"/>
        </svg>
      </div>
    </div>
  </div>

  <script>
    const tracks = document.querySelectorAll(".track");
    const setlist = document.querySelector(".setlist");

    tracks.forEach((track, index) => {
      track.draggable = true;
      track.dataset.index = index;
      track.addEventListener("dragstart", function (e) {
        e.dataTransfer.setData("text/id", this.id);
        this.classList.add("dragging");
      });
      track.addEventListener("dragend", function (e) {
        this.classList.remove("dragging");
      });
    });

    setlist.addEventListener("dragover", function (e) {
      e.preventDefault();
    });

    setlist.addEventListener("drop", function (e) {
      const id = e.dataTransfer.getData("text/id");
      const dragged = document.getElementById(id);
      const dropTarget = e.target.closest(".track");

      if (dropTarget && dropTarget.id !== id) {
        const newIndex = Array.from(setlist.children).indexOf(dropTarget);
        Array.from(setlist.children).sort((a, b) => {
          const aId = a.dataset.index;
          const bId = b.dataset.index;
          return parseInt(aId) - parseInt(bId);
        });
        Array.from(setlist.children).forEach((track, i) => {
          track.dataset.index = i;
          track.style.order = i + 1;
        });
        dragged.dataset.index = newIndex;
        dragged.style.order = newIndex + 1;
      }
    });
  </script>
</body>
</html>
```

---

## 🔍 Bug 1 : L'Interdiction de `dragover`

**Explication du problème :**

Par défaut, le navigateur **refuse tout dépôt** sur une zone HTML (sécurité). L'API Drag & Drop exige une autorisation explicite :

```javascript
setlist.addEventListener("dragover", function (e) {
  e.preventDefault();  // ← OBLIGATOIRE ! Sans ça, drop = interdiction
});
```

**Sans cette ligne :**
- Quand vous glissez un élément sur un autre, le curseur affiche l'interdiction (❌)
- L'événement `drop` ne se déclenche jamais
- Le browser.log montre : `Event {type: "drop", cancelable: true, ...}` **SANS payload**

**Dans le code fourni, qu'est-ce qui se passe ?**

```javascript
setlist.addEventListener("dragover", function (e) {
  // ← C'EST ICI QUE IL MANQUE e.preventDefault();
});
```

**Testez :** Glissez track-1 sur track-2 → **Rien ne se passe** (pas d'événement drop).

**Ce que vous devez faire :**

Dans `setlist.html`, ajoutez :

```javascript
setlist.addEventListener("dragover", function (e) {
  e.preventDefault();  // ← AJOUTÉ !
});
```

**Après correction :**
- Le curseur montre le symbole de déplacement (✋)
- L'événement `drop` se déclenche quand vous relâchez
- `e.dataTransfer.getData("text/id")` peut maintenant être lu

---

## 🔍 Bug 2 : Le Décalage des Types de Données

**Explication du problème :**

Dans l'API Drag & Drop, il faut utiliser **le même type de données** pour `setData` et `getData` :

```javascript
// Lors du dragstart (stockage)
e.dataTransfer.setData("text/id", this.id);  // ← Clé : "text/id"

// Lors du drop (lecture)
const id = e.dataTransfer.getData("text/id");  // ← Doit être identique !

// MAIS le code original :
e.dataTransfer.setData("text/id", this.id);
const id = e.dataTransfer.getData("text/plain");  // ← BOMBE ! Type différent
```

**Résultat :**
- `getData("text/plain")` retourne **null**
- `e.dataTransfer.files` est vide (on n'essaie pas de lire les fichiers)
- La variable `dragged` est **undefined**
- La console montre : `TypeError: Cannot read properties of null` ou `dragged is null`

**Dans le code fourni, qu'est-ce qui se passe ?**

```javascript
// Bug !
setlist.addEventListener("drop", function (e) {
  const id = e.dataTransfer.getData("text/plain");  // ← MAUVAISE CLÉ
  const dragged = document.getElementById(id);  // ← NULL ici !
  
  if (dropTarget && dropTarget.id !== id) {
    // ← N'ARRIVERA JAMAIS !
```

**Ce que vous devez faire :**

Remplacez :

```javascript
const id = e.dataTransfer.getData("text/plain");
```

Par :

```javascript
const id = e.dataTransfer.getData("text/id");  // ← MÊME QUE setData
```

**Après correction :**
- `id` contient bien l'ID de l'élément glissé
- `document.getElementById(id)` fonctionne
- Le réordonnancement se fait

---

## 📝 Tableau de Diagnostic

| Problème | Symptôme | Cause racine | Solution |
|----------|----------|--------------|----------|
| dragover | Curseur ❌, rien ne se passe | Pas d'appel à `e.preventDefault()` dans dragover | Ajouter `e.preventDefault()` |
| getData | `dragged = null`, erreur dans drop | Clé utilisée différente entre setData (`text/id`) et getData (`text/plain`) | Unifier : utiliser `"text/id"` partout |

---

## 🧪 Test de Validation

Après avoir corrigé le code dans `fix-setlist.html` :

**Test 1 :**
1. Glissez `track-3` (Progression) sur `track-2` (Développement)
2. **Résultat attendu :** `track-3` se déplace en position 1
3. **Vérification :**
   - [ ] L'ordre dans l'HTML est changé
   - [ ] Les attributs `style.order` sont mis à jour
   - [ ] Les anciens `dataset.index` sont recalculés

**Test 2 :**
1. Glissez `track-1` (Sprint) en bas de la liste
2. **Résultat attendu :** `track-1` passe à la dernière position
3. **Vérification :**
   - [ ] L'ordre se recalcule
   - [ ] Pas d'erreur dans la console
   - [ ] Le curseur montre bien le symbole de déplacement (✓ ou ⇅)

**Test 3 : Rebouclage**
1. Glissez un élément sur lui-même
2. **Comportement attendu :** Rien ne se passe (c'est le même élément)
3. **Dans le code :**
   ```javascript
   if (dropTarget && dropTarget.id !== id) {  // ← Cette ligne évite le bouclage
   ```

---

## ✅ Code Corrigé (fix-setlist.html)

```html
<!DOCTYPE html>
<html lang="fr">
<head>
  <!-- ... <head> identique ... -->
</head>
<body>
  <!-- ... <body> identique ... -->
  <script>
    const tracks = document.querySelectorAll(".track");
    const setlist = document.querySelector(".setlist");

    tracks.forEach((track, index) => {
      track.draggable = true;
      track.dataset.index = index;

      track.addEventListener("dragstart", function (e) {
        e.dataTransfer.setData("text/id", this.id);  // ✅ Correct
        this.classList.add("dragging");
      });

      track.addEventListener("dragend", function (e) {
        this.classList.remove("dragging");
      });
    });

    setlist.addEventListener("dragover", function (e) {
      e.preventDefault();  // ✅ AJOUTÉ ! Autorise le dépôt
    });

    setlist.addEventListener("drop", function (e) {
      const id = e.dataTransfer.getData("text/id");  // ✅ CORRIGÉ ! Même clé que setData
      const dragged = document.getElementById(id);  // ✅ Fonctionne maintenant
      const dropTarget = e.target.closest(".track");

      if (dropTarget && dropTarget.id !== id) {
        const newIndex = Array.from(setlist.children).indexOf(dropTarget);
        Array.from(setlist.children).sort((a, b) => {
          const aId = a.dataset.index;
          const bId = b.dataset.index;
          return parseInt(aId) - parseInt(bId);
        });
        Array.from(setlist.children).forEach((track, i) => {
          track.dataset.index = i;
          track.style.order = i + 1;
        });
        dragged.dataset.index = newIndex;
        dragged.style.order = newIndex + 1;
      }
    });

    // Bonus : Visualisation du drag
    setlist.addEventListener("dragenter", function (e) {
      e.target.closest(".track")?.classList.add("drag-over");
    });

    setlist.addEventListener("dragleave", function (e) {
      e.target.closest(".track")?.classList.remove("drag-over");
    });
  </script>
</body>
</html>
```

---

## 📝 Analyse détaillée (analyse-e1-9.md)

```markdown
## Analyse de l'exercice e1-9 — La Setlist Coincée

### 🕐 Date : ________________
### ⏱️ Temps passé : ___ minutes
### 👤 Utilisateur : [Nom]

---

### 🔍 Étape 1 : Compréhension du problème

**Symptôme observé :**
- L'interface est visuelle et attrayante (design Apple, animations fluides)
- Mais **l'interaction est bloquée** : on ne peut pas glisser-déposer les morceaux

**Hypothèses initiales :**
1. [Le script ne s'exécute pas du tout] → ❌ Fausses
2. [Les événements drag/drop ne sont pas attachés] → ❌ Faux (la console confirme)
3. [L'API Drag & Drop nécessite une configuration spéciale] → ✅ Vrai !
4. [Le navigateur bloque par défaut tout drop] → ✅ Vrai !

**Ce que j'ai trouvé après test (F12) :**
- Événement `dragover` se déclenche bien
- Événement `drop` ne se déclenche **JAMAIS**
- Dans `console.log(e)`, l'objet drop existe mais `e.dataTransfer.getData(...)` est vide

**Conclusion :** L'API Drag & Drop est **strict** par défaut. Il faut **toujours** dire au navigateur :
```javascript
e.preventDefault();  // "Je refuse la politique par défaut"
```

---

### 🔍 Étape 2 : Détection du second bug

**Après avoir ajouté `e.preventDefault()` dans dragover, le drop fonctionne, mais :**

```javascript
e.dataTransfer.getData("text/plain");  // ← Retourne null !
```

**Pourquoi ?**

- Dans `dragstart` : `e.dataTransfer.setData("text/id", this.id)`
- Dans `drop` : `e.dataTransfer.getData("text/plain")`

**Le type enregistré et le type lu sont différents !**

**La clé de données Drag & Drop :**
- `text/plain` : Données brutes (texte) → utile pour copier-coller
- `text/url` : URL vers une ressource → pas d'usage frontend courant
- `text/html` : HTML → pas d'usage frontend courant
- **`text/id`** : Données de référence interne → **utilisé par l'API pour stocker l'ID d'un élément**

**Solution :**
```javascript
// dragstart : stocke avec "text/id"
e.dataTransfer.setData("text/id", this.id);

// drop : lit avec "text/id" (même clé !)
const id = e.dataTransfer.getData("text/id");
```

**Résultat :** L'élément glissé est maintenant identifiable !

---

### 🧠 Leçons Apprises

1. **L'API Drag & Drop est impitoyable :**
   - Si vous n'appelez pas `preventDefault()` dans `dragover`, le drop **ne se déclenchera pas**
   - C'est la première chose à vérifier quand le drag semble "coincé"

2. **La cohérence des types :**
   - `setData(type, data)` et `getData(type)` doivent utiliser **la même clé**
   - Les navigateurs sont conformes : "text/plain" ne lit que les données "text/plain"
   - Si vous utilisez une clé personnalisée, **tout et rien**

3. **Les événements complémentaires :**
   - `dragstart` : On commence à glisser → on stocke les données
   - `dragover` : On passe au-dessus d'un élément → on autorise
   - `drop` : On relâche → on récupère les données
   - `dragenter` : On entre dans une zone
   - `dragleave` : On sort d'une zone
   - `dragend` : On arrête de glisser

4. **Les pièges récurrents de l'IA :**
   - Oubli de `preventDefault()` dans `dragover`
   - Confusion sur les types de données (`text/plain` vs `text/id`)
   - Mauvaise gestion de l'élément cible (n'utilise pas `closest()` pour monter à `.setlist`)

---

### 📝 Checklist de Validation

- [ ] Le curseur montre le symbole de déplacement (✋) au survol
- [ ] L'événement `drop` se déclenche quand on relâche
- [ ] `e.dataTransfer.getData("text/id")` retourne une chaîne valide
- [ ] L'élément glissé (`document.getElementById(id)`) existe
- [ ] L'ordre se recalcule après le drop
- [ ] Pas d'erreur dans la console (sauf pendant le processus)
- [ ] Le code HTML est sémantique et accessible

---

### 💻 Code Final (fix-setlist.html)

[Insérer ici le code corrigé complet]

---

### 📚 Pour Aller Plus Loin

**Pour aller plus loin, vous pourriez :**

1. **Ajouter une animation fluide :**
   - Au lieu de changer l'ordre du DOM instantanément
   - Utiliser CSS transitions + déplacement de l'élément pendant le drop
   - Plus de fluidité, meilleure expérience utilisateur

2. **Gérer le dropping "dehors" de la liste :**
   - Si on glisse un morceau au-dessus du fond de page
   - L'ajouter **au-dessus** ou en **dernière position** ?

3. **Préserver la position de l'élément glissé :**
   - Un peu plus de logique pour garder l'élément à peu près à la même hauteur
   - Plus d'effet "le monde bouge"

4. **Ajouter des zones de dépôt visuelles :**
   - Les zones peuvent indiquer où déposer le morceau
   - Les éléments deviennent visuellement "aimantés"

5. **Drag & Drop entre deux listes :**
   - De la liste "Entraînement" à la liste "Repos"
   - Plus complexe : calculer la zone de dépôt visée

**C'est un terrain de jeu passionnant pour approfondir vos compétences en événements JS et manipulation du DOM !**

---

**Fin de la fiche d'analyse e1-9**
<EOF>