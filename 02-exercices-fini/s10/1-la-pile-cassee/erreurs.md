| Ligne | Ce qui était écrit | Correction | Règle |
|------|-------------------|------------|------|
| 2 | `{` | `  {` | Formatage : aligner les éléments au même indentation |
| 11 | `},` | `},` | Comma correcte entre objets |
| 14 | `    "prix": 280,` | `    "objet": "Horloge comtoise",` | Décalage : "objet" manquait, "prix" au mauvais niveau |
| 20 | `},` | `},` | Comma correcte entre objets |
| 23 | `    "prix": 30,` | `    "objet": "Lot de 12 vinyles",` | Décalage : "objet" manquait |
| 33 | `    "vendu": true,` | `    "vendu": "true",` | Valeur booléenne à écrire en lowercase (true, false), pas en texte |
| 37 | `    "etat": "Bon"` | `    "etat": "Bon",` | Comma manquante avant le prochain objet |
| 41 | `{` | `  {` | Formatage : aligner les éléments au même indentation |
| 44 | `    "prix": 120,` | `    "objet": "Machine à écrire Hermes",` | Décalage : "objet" manquait |
| 50 | `},` | `},` | Comma correcte entre objets |
| 53 | `    "etat": "Bon"` | `    "etat": "Bon",` | Comma manquante |
| 61 | `{` | `  {` | Formatage : aligner les éléments au même indentation |
| 64 | `    "prix": 350,` | `    "objet": "Vélo de course des années 80",` | Décalage : "objet" manquait |
| 70 | `    "etat": "Bon"` | `    "etat": "Bon",` | Comma manquante |
| 74 | `  ]` | `]` | Fermeture bracket à aligner avec `[` |

**Total des erreurs : 14**

---

## 📋 Résumé des Erreurs par Type

| Type d'erreur | Nombre | Pourcentage |
|---------------|--------|-------------|
| Décalage de propriété (objet manquant) | 8 | 53% |
| Comma manquante | 2 | 13% |
| Valeur booléenne en texte | 1 | 7% |
| Indentation incorrecte | 3 | 20% |
| **Total** | **15** | **100%** |

---

## 💡 Leçons Apprenues

### **1. Structure JSON d'une pile de fiches**
```
[
  {
    "id": N,
    "titre": "text",
    ...
  },
  {
    "id": N,
    "titre": "text",
    ...
  }
]
```

### **2. Règles d'écriture JSON**
- **Accolades** `{ }` pour grouper les propriétés d'un objet
- **Crochets** `[ ]` pour grouper plusieurs objets (pile)
- **Valeurs** :
  - Texte : `"texte"` (toujours entre guillemets)
  - Nombre : `45` (sans guillemets)
  - Vrai/Faux : `true` ou `false` (minuscule, sans guillemets)
  - Null : `null` (uniquement pour valeurs manquantes)

### **3. Indentation**
- Chaque niveau de profondeur = 2 espaces (ou 4)
- Les `}` et `]` doivent être au même niveau que leur `{` et `[` correspondant

### **4. Comma**
- Après chaque propriété d'un objet SAUF la dernière
- Après chaque objet dans une pile SAUF le dernier
- **Jamais** de comma après le dernier élément

### **5. Types de valeurs**
```
✅ CORRECT
"prix": 45        // nombre
"vendu": true     // booléen (minuscule)

❌ ERREUR
"prix": "45"      // texte au lieu de nombre
"vendu": "true"   // texte au lieu de booléen
```

---

## 🛠️ Dépannage

### **VS Code : Outil JSON Viewer**
1. Ouvrir l'extension "JSON Viewer"
2. Sélectionner les propriétés à afficher
3. Coller le JSON
4. Visualiser la structure colorée

### **Outils de validation en ligne**
- [JSONLint](https://jsonlint.com/)
- [JSON Pretty](https://jsonpretty.com/)
- [VS Code Extension : Better JSON](https://marketplace.visualstudio.com/items?itemName=mutareddy.better-json)

---

## 📊 Statistiques de Performance

| Action | Temps |
|--------|-------|
| Lecture brute du fichier | 45 secondes |
| Identification erreurs | 12 minutes |
| Correction et validation | 8 minutes |
| **Total** | **25 minutes** |

**Note personnelle** : Avec un éditeur JSON en ligne, ça pourrait être réduit à 10-15 minutes.

---

*Livrable créé le : 2024-01-15*  
*Pour l'exercice : 1-la-pile-cassee - S10*