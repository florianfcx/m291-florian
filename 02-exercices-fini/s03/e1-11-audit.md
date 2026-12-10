# 🔍 Audit Git & Qualité d'Interface — AvironLog (ICT 291)
## **e1-11** — L'Expertise de l'Audit Technique

**Module :** ICT 291 · Développer des interfaces utilisateurs (UI)  
**Semaine :** 3  
**Durée :** 30–45 minutes (1 période)  
**Profil :** Avancé (pour ceux qui veulent aller plus loin)  
**Objectif :** Auditer un dépôt Git et proposer une refactorisation sémantique d'interface

---

## 🎯 Contexte

Un dépôt Git d'un dépôt local hébergé par une petite association (non synchronisé sur GitHub).

**Problématiques :**
1. **Historique Git chaotique** : messages de commit inutiles, non structurés
2. **Arborescence HTML anarchique** : tas de `<div>` sans sémantique
3. **Problèmes d'accessibilité** : formulaire qui ne répond pas aux attentes

**Votre mission :**
- Auditer l'historique Git selon la règle des 3 V
- Proposer une version du code avec une structure sémantique (HTML5)
- Expliquer pourquoi c'est problématique et comment corriger

---

## 📋 Partie 1 : Audit de l'Historique Git

**Principe : La règle des 3 V**

Un message de commit professionnel doit contenir :

1. **Verbe (Action)** : Ce que le commit modifie (ex: "Ajoute", "Supprime", "Mets à jour")
2. **Visible (Bénéfice)** : L'impact utilisateur, pas juste technique (ex: "pour les utilisateurs", "visible à tous")
3. **Vrai (Justification)** : La raison profonde, le contexte (ex: "après validation du designer", "suite à la demande du client")

**Exemple d'un bon commit message :**
```
Ajoute bouton inscription → Formulaire visible à tous → Suite à validation design final
```

### À corriger dans l'historique fourni :

| # | Message actuel (mauvais) | Version améliorée (3 V) |
|---|------------------------|------------------------|
| 1 | `modif css` | **Mise à jour** du style global pour améliorer **l'expérience utilisateur** → **Suite à revu par le designer** |
| 2 | `ça marche enfin` | **Réparation** du bug d'affichage du compte **visible à l'écran** → **Après débogage avec l'IA** |
| 3 | `ajout bouton` | **Ajout** d'un bouton d'action **dans la barre de navigation** → **Pour permettre aux utilisateurs de se connecter** |
| 4 | `wiiip` | **Ajout** de l'animation de validation de formulaire **visible avec succès-message** → **Pour donner un feedback positif** |
| 5 | `version finale vendredi` | **Finalisation** de la v1.0 du site web **disponible publiquement** → **Prêt pour le déploiement en production** |

---

## 📋 Partie 2 : Refactorisation Sémantique (Accessibilité)

### Code initial (problématique) :

```html
<div class="site-box">
  <div class="top-bar">
    <div class="logo">Festival Yverdon</div>
    <div class="menu-links">
      <div class="link" onclick="location.href='index.html'">Accueil</div>
      <div class="link" onclick="location.href='programme.html'">Programme</div>
      <div class="link" onclick="location.href='contact.html'">Contact</div>
      <div class="link" onclick="location.href='tickets.html'">Tickets</div>
    </div>
  </div>
  <div class="main-stuff">
    <div class="big-text">Programme 2026</div>
    <div class="box-card">
      <div class="card-title">Roméo et Juliette</div>
      <div class="card-desc">Représentation exceptionnelle au Château.</div>
      <div class="card-when">Le 15 juin à 20h</div>
      <div class="card-price">120 CHF</div>
      <button onclick="addTicket()">Acheter</button>
    </div>
  </div>
  <div class="footer">
    <div class="contact-info">info@festival-yverdon.ch</div>
  </div>
</div>
```

### 🚫 Problèmes identifiés :

| Problème | Pourquoi c'est mauvais | Impact |
|----------|------------------------|--------|
| `<div>` partout | Structure non sémantique | Pas de hiérarchie claire, mauvais pour lecteurs d'écran |
| `onclick="..."` inline | JavaScript directement dans HTML | Non maintenable, mélange UI/JS |
| Pas de `<nav>` | Menu non identifiable | Lecteur d'écran ne sait pas que c'est une navigation |
| Pas de `<header>`, `<main>`, `<footer>` | Sections non sémantiques | Contenu mal structuré, difficulté de navigation |
| `<button>` avec `onclick` | Événement inline | Violation sémantique, sécurité |
| Pas de langue (`lang=""`) | Langue non spécifiée | Accessibilité réduite |
| Pas d'attributs `aria-*` | Complémentarité avec assistances technologiques | Lecteur d'écran reçoit moins d'info |

### ✅ Code refactorisé (HTML5 sémantique) :

```html
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Programme 2026 — Festival Yverdon</title>
  <style>
    /* CSS séparé recommandé */
  </style>
</head>
<body>
  <header>
    <h1>Festival Yverdon 2026</h1>
    <nav>
      <ul>
        <li><a href="index.html">Accueil</a></li>
        <li><a href="programme.html">Programme</a></li>
        <li><a href="contact.html">Contact</a></li>
        <li><a href="tickets.html">Tickets</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <section>
      <h2>Programme 2026</h2>
      
      <article>
        <h3>Roméo et Juliette</h3>
        <p>Représentation exceptionnelle au Château.</p>
        <address>
          <time datetime="2026-06-15">15 juin à 20h</time>
          <span>Prix : 120 CHF</span>
        </address>
        <p>
          <a href="achat.html" role="button">Acheter</a>
        </p>
      </article>
    </section>
  </main>

  <footer>
    <p>Contact : <a href="mailto:info@festival-yverdon.ch">info@festival-yverdon.ch</a></p>
  </footer>
</body>
</html>
```

### 🔍 Explications des changements :

| Changement | Avant | Après | Pourquoi |
|------------|-------|-------|----------|
| Conteneur principal | `<div class="site-box">` | Tout en `<body>` avec structure | `<div>` n'a de sens que dans le contexte d'un autre conteneur, pas au niveau racine |
| En-tête | `<div class="top-bar">` | `<header>` | Identifie clairement une section en-tête |
| Logo | `<div class="logo">` | `<h1>` dans `<header>` | Le nom du festival est le titre principal |
| Menu | `<div class="menu-links"> + divs` | `<nav>` + `<ul>` | `<nav>` pour la navigation, `<ul>` pour la liste |
| Liens | `<div class="link" onclick="...">` | `<a href="...">` | Balises HTML5 natives pour les liens |
| Contenu principal | `<div class="main-stuff">` | `<main>` + `<section>` | `<main>` pour le contenu principal, `<section>` pour la séparation |
| Article théâtral | `<div class="box-card"> + divs` | `<article>` + hiérarchie | `<article>` pour un élément de contenu autonome |
| Titre du spectacle | `<div class="card-title">` | `<h3>` | Titre de second niveau |
| Description | `<div class="card-desc">` | `<p>` | Paragraphe texte |
| Infos | `<div class="card-when"> + divs` | `<address>` + `<time>` + `<span>` | Pour les coordonnées/infos contact |
| Bouton | `<button onclick="addTicket()">` | `<a href="..." role="button">` | Le bouton n'est pas nécessaire pour un lien, `role="button"` pour accessibilité |
| Pied de page | `<div class="footer">` | `<footer>` | Section footer clairement identifiée |
| Email | `div text` | `<p>` avec `<a href="mailto:">` | Pour le contact |

---

## 📋 Partie 3 : Diagnostic du Formulaire

### Scénario :

Un formulaire d'inscription avec un bouton de soumission :

```html
<form id="inscription">
  <input type="text" name="pseudo">
  <input type="email" name="email">
  <button type="submit">S'inscrire</button>
</form>
```

### Problème identifié :

**L'usage de `<button type="submit">` dans un formulaire sans gestionnaire d'événements fait recharger la page automatiquement.**

### Pourquoi ?

Le HTML5 et les navigateurs savent comment gérer les formulaires. Quand :

1. Un bouton a `type="submit"` (ou n'a pas de type défini)
2. Il est à l'intérieur d'une balise `<form>`
3. Il n'y a pas de script qui empêche la soumission

→ Le navigateur **enverra le formulaire au serveur**, ce qui provoquera un **rechargement complet de la page**.

### La solution : `event.preventDefault()`

Pour **bloquer** ce comportement par défaut, on utilise JavaScript :

```javascript
const bouton = document.querySelector("button[type='submit']");

bouton.addEventListener("click", function (e) {
  e.preventDefault();  // ← Empêche la soumission du formulaire
  
  // Maintenant vous pouvez faire ce que vous voulez
  const formulaire = e.target.closest("form");
  const pseudo = formData.get("pseudo");
  const email = formData.get("email");
  
  console.log("Données du formulaire : ", { pseudo, email });
  
  // Traiter les données : validation, affichage de message, appel API, etc.
});
```

### Explication détaillée :

**Ce que fait `preventDefault()` :**
- **Arrête l'action par défaut** du navigateur (ici, la soumission du formulaire)
- **Ne casse pas** le bouton ni les autres éléments
- **Retourne le contrôle** au JavaScript pour une gestion custom

**Sans `preventDefault()` :**
- La page rechargent immédiatement
- Les données perdues
- L'utilisateur doit resaisir tout
- **Expérience utilisateur désastreuse**

**Avec `preventDefault()` :**
- La page reste stable
- Les données sont préservées
- Vous pouvez montrer un message de chargement
- Valider les champs un par un
- Afficher l'erreur à l'endroit où l'utilisateur a fait la faute
- **Expérience utilisateur contrôlée et fluide**

---

## 📝 Grille d'Auto-Évaluation

| Section | Objectif | Fait ? |
|---------|----------|-------|
| Audit Git (5 commits) | Réécrire avec les 3 V | [ ] |
| Refactorisation HTML | Structure sémantique sans JS inline | [ ] |
| Diagnostic formulaire | Expliquer rechargement et preventDefault | [ ] |

**Score :** ___ / 3 volets corrects

**Qualification :**
- **1/3** : Trop de travail à faire, commencez par les bases (s01-s03)
- **2/3** : Bon niveau, commencez la refacto HTML
- **3/3** : Niveau expert ! Vous êtes prêt pour les vrais audits

---

## 📚 Ressources Complémentaires

### Pour aller plus loin :

1. **W3C Markup Validation** : https://validator.w3.org/
   - Validez votre HTML sémantique

2. ** axe-tester l'accessibilité : https://webaim.org/accessibility-checker/
   - Vérifiez les contrastes, la sémantique, etc.

3. **Règles du commit (Conventional Commits)** :
   ```
   feat: ajoute une nouvelle fonctionnalité
   fix: corrige un bug
   docs: modifie la documentation
   style: formatage du code
   refactor: améliore le code sans changer le comportement
   ```

4. **Audit d'accessibilité automatisé :**
   - axe-core (bibliothèque JS)
   - Lighthouse (dans Chrome DevTools)
   - WAVE (web accessibility evaluation tool)

5. **Drag & Drop API (pour les setlists, les dragables)** :
   - Comprendre les événements : dragstart, dragover, drop, dragend
   - Appeler e.preventDefault() dans dragover !
   - Utiliser setData / getData avec la même clé (text/plain, text/id, etc.)

---

## 🎯 Pour votre projet AvironLog

**À appliquer immédiatement :**

1. **Git** : Commits avec les 3 V (Verbe, Visible, Vrai)
2. **HTML** : Balises sémantiques (`<article>`, `<header>`, `<nav>`, `<main>`, `<footer>`)
3. **JS** :
   - `addEventListener` pour tout événement (pas d'`onclick` inline)
   - `preventDefault()` quand il faut contrôler la soumission
   - `.textContent` pour mettre à jour le DOM (pas `innerHTML` sauf nécessaire)
   - Initialiser les variables (`let count = 0;`)
   - Ne pas confondre état mémoire et affichage DOM

4. **Design** :
   - Structure HTML d'abord, CSS après
   - Respects des bonnes pratiques (espacement de 8, contraste, etc.)
   - Code maintenable et explicite

---

**Bon courage pour l'audit technique !**

---

**Fin de la fiche d'atelier e1-11**

---

**Date de completion :** ________________  
**Signature :** _________________________  
**Score :** __ / 3
<EOF>