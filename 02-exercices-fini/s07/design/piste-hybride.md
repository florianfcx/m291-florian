# S07-AV1 — Piste Hybride : Fusion Apple + Compétition

## 🎯 Objectif
Fusionner **Piste A (Apple)** et **Piste B (Compétition)** en une interface unifiée qui garde la douceur et clarté d'Apple tout en ajoutant l'énergie et le côté compétitif de B.

---

## 📊 Analyse des Forces

### **Piste A (Apple)**
| Force | Pourquoi |
|-------|----------|
| **Couples de couleurs harmonieux** | Apple utilise des gradients doux et des couleurs systéme (via `color-scheme: light dark`) |
| **Grands arrondis** | Rayon 22px pour des interfaces très douces et accueillantes |
| **Ombres légères** | Subtils pour ne pas agresser l'œil |
| **Clarté d'information** | Hiérarchie visuelle très nette, texte toujours lisible |

### **Piste B (Compétition)**
| Force | Pourquoi |
|-------|----------|
| **Couleur d'accent vive** | Orange `#FF7A45` très contrasté, stimulant |
| **Police monospace pour les stats** | Les chiffres sont clairs, lisibles, comparables |
| **Titres en majuscules** | Renforce le côté "compétitif", sérieux |
| **Podium en marches réelles** | Visualisation très claire du classement |

---

## 🎨 La Piste Hybride

### **Palette de Couleurs**
```css
/* Base Apple, accent Compétition */
--bg: #f2f2f7;              /* Apple fond clair */
--carte: #ffffff;          /* Apple blanc cartes */
--texte: #1c1c1e;          /* Apple texte */
--accent: #ff7a45;         /* Compétition orange ! */
--or: #7a3a00;             /* Compétition orange foncé */
--mono: ui-monospace;      /* Compétition pour les stats */
```

**Dark Mode:**
```css
--bg: #000000;
--carte: #1c1c1e;
--texte: #f5f5f7;
--accent: #ff7a45;          /* Orange vibrant */
```

### **Typographie Hybride**
```css
/* Titres Apple + Majuscules Compétition pour les sections stats */
h1 { font-family: var(--apple); }       /* Doux pour l'accueil */
h2 { font-family: var(--apple); }
h3 { font-weight: 600; }

/* Les stats en monospace Compétition */
.stats-ligne dd, .score, .grand-chiffre { font-family: var(--mono); }
```

### **Arrondis**
```css
/* Apple doux mais Compétition plus carré pour les éléments stats */
.rayon-base: 22px;       /* Apple : cartes, boutons, sections */
.rayon-stats: 10px;      /* Compétition : tuiles records, badge */
.rayon-podium: 18px;     /* Mixte : podium */
```

### **Mise en Page**
```css
/* Garder le layout Apple (grid large, padding généreux) */
/* Ajouter l'ombre Compétition pour les éléments stats */
.ombre-stats: 0 2px 0 rgb(0 0 0 / .08);  /* Ombre plate comme en B */
```

---

## 💻 Implémentation CSS (Extrait)

```css
/* ============================================
   PISTE HYBRIDE : Apple doux + Compétition
   ============================================ */
:root[data-design="hybrid"] {
  /* Base Apple */
  --bg: #f2f2f7;
  --carte: #ffffff;
  --carte-2: #ececf1;
  --texte: #1c1c1e;
  --sous: #5b5b63;
  --ligne: #d1d1d6;
  
  /* Accent Compétition */
  --accent: #ff7a45;
  --sur-accent: #ffffff;
  
  /* Stats Compétition */
  --or: #7a3a00;
  --or-fond: #ffe9d6;
  --mono: ui-monospace, "SF Mono", Consolas, monospace;
  --verre: rgb(255 255 255 / .72);
  
  /* Arrondis Apple */
  --rayon: 22px;
  --rayon-stat: 10px;  /* Ex: badges, tuiles */
  
  /* Ombres Apple */
  --ombre: 0 1px 2px rgb(0 0 0 / .05), 0 8px 24px rgb(0 0 0 / .06);
}

[data-design="hybrid"] {
  /* Titres Apple */
  h1 { font-family: -apple-system, system-ui, sans-serif; }
  
  /* Stats en monospace Compétition */
  .score, .grand-chiffre, .stats-ligne dd {
    font-family: var(--mono);
    font-weight: 700;
  }
  
  /* Arrondis mixtes */
  .carte { border-radius: 22px; }
  .tuile { border-radius: 14px; }
  .badge { border-radius: 8px; }
  
  /* Accent Compétition */
  .btn-primary {
    background: var(--accent);
    color: #fff;
    border-radius: 14px;
    font-weight: 700;
    border: none;
    transition: transform .15s;
  }
  
  /* Podium Apple mais avec énergique Compétition */
  .marche.p1 {
    background: linear-gradient(160deg, #0a5ccf, #08797a);
    box-shadow: 0 4px 12px rgb(0 0 0 / .15);
  }
  
  /* Focus visible */
  :focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
}

@media (prefers-color-scheme: dark) {
  :root[data-design="hybrid"]:not([data-theme="light"]) {
    --bg: #000000;
    --carte: #1c1c1e;
    --texte: #f5f5f7;
    --accent: #ff7a45;
    --mono: ui-monospace, Consolas, monospace;
  }
}
```

---

## ✅ Vérification

### **Clarté d'information (Apple)**
- [ ] Cartes avec coins arrondis 22px : lisibilité élevée
- [ ] Hiérarchie visuelle claire avec contraste texte/fond
- [ ] Ombres subtiles qui n'aggressent pas

### **Énergie compétitive (Compétition)**
- [ ] Accent orange vibrant stimulant
- [ ] Stats en monospace : chiffres immédiatement comparables
- [ ] Podium avec contraste fort (marche 1 en orange)
- [ ] Titres sections en majuscules

### **Dark mode**
- [ ] Palette inversée automatiquement via `prefers-color-scheme`
- [ ] Accent orange maintient son contraste : `#ff7a45` sur `#000`
- [ ] Texte toujours lisible sur fond sombre

---

## 🎯 À Tester sur le Projet AvironLog

1. **Page d'Accueil** : Titre doux Apple, bouton "Connexion" en orange Compétition
2. **Session Détail** : Graphiques en monospace (Compétition), card design Apple
3. **Podium** : Design podium Apple mais avec couleurs Compétition (orange pour 1er)
4. **Records** : Tuiles avec coins 14px (Compétition) mais fond et ombre Apple

---

## 📝 Notes pour l'Implémentation

- Utiliser `data-design="hybrid"` dans le HTML pour activer ce thème
- Les classes utilitaires doivent ressembler à `card`, `btn`, `badge`
- Les stats (score, durée, distance) utilisent `font-family: var(--mono)`
- Le reste de l'interface utilise la typographie Apple (sans-serif doux)

**À ne pas faire :**
- ❌ Mélanger serif Apple avec monospace pour tout le texte
- ❌ Réduire tous les arrondis à 10px (perd la douceur Apple)
- ❌ Agrandir tous les arrondis à 22px (perd la netté Compétition)

---

## 📊 Note Technique

**Complexité :** 8/10 (gestion de deux palettes via CSS variables)  
**Cohérence :** 7/10 (mix réussi mais complexe à maintenir)  
**Accessibilité :** 9/10 (contrastes Apple + accent Compétition bien choisi)

---

*Livrable créé le : 2024-01-15*  
*Pour le projet : AvironLog - M291 ICT 291*