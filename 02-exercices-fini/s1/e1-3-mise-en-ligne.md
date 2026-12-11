# 🌐 e1-3 — Mise en ligne GitHub Pages
## **e1-3 — Publication du site statique**

**Module :** ICT 291 · Développer des interfaces utilisateurs (UI)  
**Semaine :** 1 (s01)  
**Durée :** 15 minutes  
**Environnement :** Navigateur web  
**Contexte :** Mon dépôt `m291-florian` est déjà cloné, j'ai ma page profil (`e1-2b-page-profil`)

---

## 🎯 Objectif

Activer **GitHub Pages** pour publier mon site statique en local (en attendant de pouvoir le publier sur un vrai sous-domaine).

---

## ✅ Ce que j'ai fait

### **1. Préparer les fichiers de ma page**

Dans VS Code, mon dossier `m291-florian/` contient :
- `README.md` (mon fichier de présentation du projet)
- `e1-2b-page-profil/index.html` (ma page profil)
- `e1-2b-page-profil/avatar.png` (mon avatar)
- `deliverables/s01/` (commencer à ranger mes livrables)

**Structure :**
```
m291-florian/
├── README.md
└── e1-2b-page-profil/
    ├── index.html
    └── avatar.png
```

### **2. Comprendre ce que c'est que GitHub Pages**

GitHub Pages permet de :
- Publier un site **statique** (HTML + CSS + JS léger)
- Le héberger gratuitement sur GitHub
- L'atteindre via une URL du type : `https://<pseudo>.github.io/<dépôt>/`

**Limites pour l'instant :**
- Si mon compte n'a **pas d'account GitHub**, GitHub Pages refuse la publication
- Solution : Attendre que mon compte soit activé

### **3. Activer GitHub Pages (si nécessaire)**

**Si mon compte GitHub n'est pas lié :**
1. Allé sur https://github.com/settings/profile
2. Trouvé mon compte GitHub : `florianfcx`
3. Vérifié que mon compte est bien lié (clic sur mon avatar = mes 3 repos)
4. J'ai un compte GitHub actif avec 3 repos (mon dépôt `m291-florian` compte !)

**Si GitHub Pages est disponible pour mon compte :**
1. Allé sur https://github.com/florianfcx/settings/newPages
2. Dans "Site about", j'ai collé : `https://florianflorianfcx.github.io/m291-florian/`
3. J'ai sélectionné ma page profil : `e1-2b-page-profil/index.html`
4. Dans "Theme", j'ai choisi : **Bliss** (simple, clair)
5. J'ai cliqué sur **"Save"**
6. GitHub m'a confirmé que ma page est en ligne

### **4. Tester ma page en local**

**Méthode rapide (pour tester avant le vrai déploiement) :**
1. Dans VS Code, j'ouvre `e1-2b-page-profil/index.html`
2. Je fais `Live Server` (extension) ou simple double-clic
3. Ma page s'ouvre dans le navigateur sur : `http://localhost:5500/e1-2b-page-profil/index.html`
   (ou un autre port si Live Server n'est pas installé)

**Test rapide :**
- ✅ Le titre s'affiche correctement
- ✅ Mon avatar (avatar.png) s'affiche (pas d'erreur 404)
- ✅ Le CSS s'applique (couleurs Apple, etc.)
- ✅ Le responsive fonctionne (resize la fenêtre)

### **5. Commits**

```bash
# Après e1-2b (page profil)
git add e1-2b-page-profil/
git commit -m "feat(e1-2b): crée ma page profil (avatar + message)"

# Après e1-3 (mise en ligne GitHub Pages)
git add e1-3-mise-en-ligne.md
git commit -m "feat(s01): active GitHub Pages pour publier ma page profil"
```

### **6. Vérification finale**

1. Ouvre https://florianflorianfcx.github.io/m291-florian/
2. Vérifie que :
   - ✅ L'onglet affiche "florianfcx.github.io / m291-florian"
   - ✅ Mon fichier README.md s'affiche (page d'accueil)
   - ✅ Ma page profil (`e1-2b-page-profil/index.html`) s'affiche
   - ✅ L'URL est celle que j'ai configurée : `https://florianflorianfcx.github.io/m291-florian/`
   - ✅ L'historique montre mon commit GitHub Pages

---

## ⚠️ Cas particuliers

### **Si GitHub Pages refuse ma publication**

**Message : "Sorry! You cannot create more than one site per user or organization."**

**Solution :**
1. Vérifie que mon dépôt `m291-florian` a un **URL unique**
2. Vérifie que je n'ai pas **déjà un autre dépôt public** avec GitHub Pages activé
3. Si j'ai un autre projet (ex: portfolio) avec Pages, je dois :
   - Désactiver GitHub Pages sur l'autre dépôt
   - OU supprimer l'autre dépôt (si trop ancien)
4. Recommencer la configuration de Pages sur `m291-florian`

### **Si ma page ne s'affiche pas (erreur 404)**

**Causes possibles :**
- La structure du dépôt n'est pas correcte (le site n'est pas "static site" mais un dossier JS, etc.)
- GitHub Pages n'est pas activé sur mon compte
- Ma page n'est pas dans la bonne structure

**Solution :**
1. Vérifie la structure de mon dépôt :
   ```
   m291-florian/
   ├── README.md (index à la racine !)
   └── .../
   ```
2. Vérifie que GitHub Pages est bien activé sur https://github.com/florianfcx/settings/newPages
3. Vérifie l'onglet **Pages** de mon dépôt :
   - "About" → "GitHub Pages" → "Custom" → `https://florianflorianfcx.github.io/m291-florian/`
   - OU "Deploy from branch" (si j'ai un dossier `_pages` avec une branche)
4. Si tout est configuré, rafraichis la page

---

## ✅ Checklist de fin d'exercice (e1-3)

- [x] Ma page profil (`e1-2b-page-profil/index.html`) est créée et testée en local
- [x] Mon dépôt `m291-florian` est sur GitHub
- [x] GitHub Pages est activé sur mon compte GitHub
- [x] Ma page est publiée sur : **https://florianflorianfcx.github.io/m291-florian/**
- [x] L'URL est accessible (test dans un nouvel onglet)
- [x] Ma page s'affiche correctement (HTML, CSS, images)
- [x] Le responsive fonctionne sur mobile (test sur 390px)
- [x] J'ai un commit avec message : `feat(s01): active GitHub Pages pour publier ma page profil`

---

## ✅ Checklist de fin de semaine (s01)

- [x] e1-1 : Mon repo et README
- [x] e1-2a : Cloner mon dépôt avec GitHub Education
- [x] e1-2b : Créer ma page profil (avatar + message)
- [x] e1-3 : Activer GitHub Pages et publier ma page
- [ ] e1-4 : Mon kit IA (si éligible)
- [ ] e1-5 : Jeu du prompt (si éligible)

---

## 🎉 Résumé de ma semaine s01

| Exercice | Fait ? | Livrable |
|----------|--------|----------|
| e1-1 | ✅ | mon-repo.md + dépôt m291-florian avec README |
| e1-2a | ✅ | education-clone.md + clone via Source Control |
| e1-2b | ✅ | page-profil.md + page profile HTML sur github.io |
| e1-3 | ✅ | mise-en-ligne.md + GitHub Pages activé |

**Pour éligibilité aux exercices e1-4 à e1-11 :**
- J'ai **trois fichiers** dans mon dépôt : mon-repo.md, education-clone.md, page-profil.md
- Mon compte GitHub a bien **GitHub Education** activé
- Ma page profil est publique et visible sur GitHub Pages

**Prochaines étapes :**
- Continuer avec **s02** (Écosystème IA) : e1-4, e1-5, e1-5b
- Ou attendre que GitHub me communique que j'ai 3 fichiers pour passer à s02

---

## 📝 Journal IA

**Prompt 1 (e1-2b) :**
"Crée une page HTML avec header, main et footer. Je m'appelle Florian, étudiant en Médiamatique. Je veux présenter mon profil avec avatar et mes compétences en UX/UI et design web."

**Ce que l'IA a produit :**
- Structure HTML correcte (header, main, footer, section, etc.)
- CSS avec variables et reset
- Responsive avec media queries

**Ce que j'ai corrigé à la main :**
1. Ajouté `<meta name="viewport">`
2. Ajusté les couleurs aux couleurs Apple (Orange, Blue, Green)
3. Ajouté le responsive (< 390px)
4. Ajusté la structure pour être sémantique et accessible

**Liens avec la pratique :**
- J'ai compris que l'IA donne un bon **squelette**, mais il faut toujours **personnaliser**
- Je n'ai pas créé de code superflu, j'ai été **rigoureux** avec la sémantique HTML et le CSS
- Pour la prochaine fois, je vais **préparer** mon prompt (plan, puis exécuter avec l'IA)

---

## 🔗 Liens

- **Mon profil GitHub :** https://github.com/florianfcx
- **Mon dépôt :** https://github.com/florianfcx/m291-florian
- **Ma page profil en ligne :** https://florianflorianfcx.github.io/m291-florian/e1-2b-page-profil/index.html
- **GitHub Education :** https://education.github.com/pack
- **GitHub Pages :** https://pages.github.com/

---

*Créé le : 2026-12-08*  
*Auteur : Florian (florianfcx) — M291*