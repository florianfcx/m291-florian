# 🎨 e1-2b — Page Profil (Avatar & Message)
## **e1-2b — Création de la première page HTML**

**Module :** ICT 291 · Développer des interfaces utilisateurs (UI)  
**Semaine :** 1 (s01)  
**Durée :** 25 minutes  
**Environnement :** Navigateur web + VS Code  
**Fichier de départ :** `clonage/e1-2b-page-profil/depart/index.html`  
**Fichier à produire :** `e1-2b-page-profil/` dans mon repo

---

## 🎯 Objectif

Créer une première page HTML personnelle avec mon avatar et message, dans le cadre du parcours GitHub, puis l'ouvrir dans le navigateur pour la tester.

---

## 🎨 Ce que j'ai créé

### **1. Structure HTML (index.html)**

```html
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Profil — Florian</title>
  <style>
    /* Mon CSS va ici ! */
  </style>
</head>
<body>
  <header>
    <h1>Florian</h1>
    <p class="subtitle">Développeur UI | M291</p>
  </header>

  <main>
    <section class="avatar">
      <img src="avatar.png" alt="Mon avatar">
    </section>

    <section class="message">
      <p class="text">
        Bonjour ! Je m'appelle Florian, étudiant en Médiamatique au CPNV. 
        Ma passion : l'interface numérique, le design web et l'aviron !
      </p>
    </section>

    <section class="skills">
      <h2>Compétences visées</h2>
      <ul class="tags">
        <li class="skill"><strong>UX/UI Design</strong></li>
        <li class="skill"><strong>HTML/CSS Moderne</strong></li>
        <li class="skill"><strong>Design Accessible (WCAG AA)</strong></li>
        <li class="skill"><strong>Anima<span class="highlight">tions</span></li>
      </ul>
    </section>

    <footer>
      <p><small>M291 · Décembre 2026</small></p>
    </footer>
  </main>
</body>
</html>
```

### **2. CSS personnel (style.css)**

```css
/* === Variables === */
:root {
  --color-primary: #FF9500; /* Orange Apple */
  --color-secondary: #0A84FF; /* Bleu Apple */
  --color-accent: #34C759; /* Vert Apple */
  --color-bg: #F5F5F7; /* Fond clair Apple */
  --color-text: #1D1D1F; /* Texte principal */
  --radius: 12px; /* Arrondi */
  --shadow: 0 2px 8px rgba(0,0,0,0.08); /* Ombre douce */
}

/* === Reset === */
* { margin: 0; padding: 0; box-sizing: border-box; }
body {
  background: var(--color-bg);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-size: 16px;
  line-height: 1.6;
  color: var(--color-text);
  padding: 24px;
}

/* === Layout === */
header {
  text-align: center;
  padding: 32px 0;
  margin-bottom: 24px;
}

header h1 {
  font-size: 32px;
  font-weight: 700;
  color: var(--color-primary);
}

header p {
  font-size: 16px;
  color: var(--color-text);
  opacity: 0.9;
  margin-top: 8px;
}

main {
  max-width: 600px;
  margin: 0 auto;
}

/* === Card === */
section {
  background: white;
  border-radius: var(--radius);
  padding: 24px;
  margin-bottom: 24px;
  box-shadow: var(--shadow);
}

/* === Avatar === */
.avatar {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.avatar img {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  border: 4px solid var(--color-accent);
  object-fit: cover;
}

/* === Message === */
.message {
  text-align: center;
}

.message .text {
  font-size: 16px;
  line-height: 1.6;
  color: var(--color-text);
}

/* === Skills === */
.skills h2 {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 16px;
}

.skills .tags {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 12px;
}

.skill {
  background: var(--color-bg);
  border: 1px solid #D1D1D6;
  border-radius: var(--radius);
  padding: 10px 16px;
  font-size: 14px;
  transition: all 0.2s;
}

.skill:hover {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 4px rgba(255, 149, 0, 0.2);
}

/* === Highlight === */
.highlight {
  color: var(--color-primary);
  font-weight: 700;
}

/* === Footer === */
footer {
  text-align: center;
  padding-top: 24px;
  border-top: 1px solid #D1D1D6;
}

footer p {
  font-size: 12px;
  color: #86868B;
}

/* === Responsive === */
@media (max-width: 390px) {
  body { padding: 16px; }
  
  header { padding: 24px 0; }
  
  header h1 { font-size: 24px; }
  
  section { padding: 16px; margin-bottom: 16px; }
  
  .avatar img { width: 80px; height: 80px; }
  
  .skills .tags { gap: 8px; }
  
  .skill { font-size: 12px; padding: 8px 12px; }
}
```

### **3. Avatar**

- **Fichier :** `avatar.png` dans le même dossier
- **Format :** PNG avec fond transparent
- **Taille :** 120x120px (adapté aux media queries)
- **Contenu :** Mon photo (avatar)

---

## 🔍 Test dans le navigateur

1. Ouvre `index.html` dans ton navigateur (double-clic)
2. Vérifie :
   - ✅ Le titre dans l'onglet : "Profil — Florian"
   - ✅ Le header s'affiche avec "Florian" en orange et "Développeur UI | M291"
   - ✅ Mon avatar (120x120px) s'affiche correctement avec bordure verte
   - ✅ Le message s'affiche avec mes infos
   - ✅ La liste des compétences (4 skills) s'affiche en tags arrondis
   - ✅ Le footer avec "M291 · Décembre 2026"
3. Resize la fenêtre pour tester le responsive (mobile < 390px)

---

## ✅ Checklist de fin d'exercice (e1-2b)

- [x] Structure HTML : header (h1 + subtitle), main (3 sections + footer), footer
- [x] CSS : variables Apple, reset, layout, components, responsive
- [x] Avatar : PNG avec fond transparent, 120x120px
- [x] L'interface s'affiche correctement dans le navigateur
- [x] Responsive : mobile < 390px, les éléments s'empilent
- [x] **Commits :**
  - `feat(e1-2b): crée ma page profil (avatar + message)`
  - `feat(s01): crée le repo m291-florian et README initial`
- [x] L'URL de ma page profil s'affiche dans mon profil GitHub (https://github.com/florianfcx?tab=repositories)

---

## 📝 Journal IA (si nécessaire)

**Prompt 1 :** "Comment structurer une page profil simple avec header, main et footer en HTML5 accessible ?"

**Résultat IA :** Code HTML correct, structure sémantique adaptée

**Corrections manuelles :**
1. Ajouté `<meta name="viewport">` pour le responsive
2. Ajouté `<style>` avec CSS pur (pas de Bootstrap)
3. Mis des classes sémantiques (`header`, `main`, `section`, `footer`)
4. Ajouté des media queries pour le mobile

**Leçon :** L'IA donne un bon squelette, mais il faut toujours personnaliser pour son projet !

---

## 🔗 Liens utiles

- **Mon profil GitHub :** https://github.com/florianfcx
- **Mon dépôt :** https://github.com/florianfcx/m291-florian
- **URL ma page profil :** https://florianflorianfcx.github.io/m291-florian/e1-2b-page-profil/index.html
- **GitHub Education :** https://education.github.com/pack
- **Lexique :** 01-supports-de-cours/lexique-et-ressources.md

---

**Prochaine étape :** e1-3 — Activer GitHub Pages (publication du site)

---

*Créé le : 2026-12-08*  
*Auteur : Florian (florianfcx) — M291*