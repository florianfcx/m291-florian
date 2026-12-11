# 🎓 e1-2a — Cloner mon Dépôt (GitHub Education)
## **e1-2a — Education Clone**

**Module :** ICT 291 · Développer des interfaces utilisateurs (UI)  
**Semaine :** 1 (s01)  
**Durée :** 35 minutes  
**Environnement :** GitHub Education + VS Code

---

## 🎯 Objectif

Cloner mon dépôt GitHub (`m291-florian`) dans VS Code **uniquement via GitHub Education** (pas de terminal, juste via le web interface).

---

## ✅ Ce que j'ai fait

### **1. Me connecter à GitHub Education**

- Allé sur https://education.github.com/pack
- Saisi mes informations (nom, prénom, école CPNV, date de naissance)
- Receu mon accès **GitHub Education** (badge "Student Developer Pack")
- Copié mon token d'accès pour plus tard

### **2. Activer Education dans VS Code**

Dans VS Code :
1. Ouvri l'extension **Source Control** (icône avec branches)
2. Cliqué sur **"Sign in with GitHub"**
3. Collé mon token Education
4. Vu l'extension se connecter avec le badge "Student Developer Pack"
5. Mon compte VS Code est maintenant lié à mon compte GitHub **en mode Education**

### **3. Cloner le dépôt**

Dans l'extension **Source Control** :
1. Cliqué sur **"Clone"** (bouton +)
2. Dans "Repository URL", j'ai collé : `https://github.com/florianfcx/m291-florian`
3. Pour "Destination Folder", j'ai choisi ou créé : `~/dev/m291-florian` (ou mon dossier projet habituel)
4. J'ai donné un nom clair : `m291-florian`
5. J'ai cliqué sur **"Clone"**
6. Le dépôt s'est cloné dans mon explorateur de fichiers

### **4. Vérification**

Dans VS Code :
- ✅ Le dossier `m291-florian` apparaît dans l'arborescence de fichiers
- ✅ Le panneau **Source Control** montre mon fichier README.md comme "Modified"
- ✅ La branche est `main` (branche par défaut)
- ✅ Le commit "feat(s01): crée le repo m291-florian et README initial" est visible

### **5. Ouvrir le dépôt en double-clic**

- Je fais un double-clic sur le dossier `m291-florian` dans VS Code
- Le dépôt s'ouvre dans une nouvelle fenêtre VS Code
- Je double-clique sur le fichier `README.md` pour l'ouvrir
- Le README s'affiche correctement avec sa mise en forme Markdown (titres, gras, liste, etc.)

---

## 📋 Ce que j'ai appris

### **GitHub Education**
- C'est un programme gratuit pour les étudiants
- Donne accès à GitHub Copilot (pour le plan A), Claude (plan B), etc.
- Il faut une validation par son école pour l'obtenir
- Le token expire après chaque semestre → il faut se reconnecter à la fin de l'année

### **Cloner sans terminal**
- Tout se fait via le web de GitHub
- VS Code gère toute la connexion (SSH, HTTPS, Education)
- Pas besoin de connaître les commandes Git (`git clone`, etc.)
- L'extension **Source Control** fait tout le travail de versionnement

### **Structure de mon repo**
```
m291-florian/
├── README.md (mon fichier de présentation)
├── deliverables/ (mes livrables en cours)
│   ├── s01/
│   ├── s02/
│   └── ...
└── ... (les fichiers de l'exercice d'aujourd'hui arriveront ici)
```

---

## ⚠️ Ce que je n'ai PAS fait (pour l'instant)

- [ ] e1-2b : Créer page profil (avatar + message) → **À faire pour s1-2b**
- [ ] e1-3 : Activer GitHub Pages → **À faire pour s1-3**

---

## ✅ Checklist de fin d'exercice (e1-2a)

- [ ] Mon compte VS Code est bien connecté en **mode Education**
- [ ] Mon dépôt `m291-florian` est cloné dans VS Code
- [ ] Je peux voir et éditer mes fichiers dans VS Code
- [ ] Le commit initial est bien visible dans l'historique
- [ ] Je me suis inscrit sur GitHub avec mes vraies infos (nom, prénom, photo)
- [ ] J'ai sauvegardé mon token Education dans un fichier sécurisé (hors repo !)

---

## 📝 Journal IA (pour s02)

| # | Prompt utilisé | Ce que l'IA a produit | Ce que j'ai corrigé |
|---|----------------|----------------------|--------------------|
| **1** | "Comment activer GitHub Education dans VS Code ?" | Instructions détaillées étape par étape | Aucun besoin, c'est clair et complet |

**Prochaine étape :** e1-2b — Créer une page profil avec mon avatar et message

---

*Créé le : 2026-12-08*  
*Auteur : Florian (florianfcx) — M291*