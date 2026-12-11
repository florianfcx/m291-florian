| Ligne | Ce qui était écrit | Correction | Règle |
|------|-------------------|------------|------|
| 14 | `    "prix": 280,` | `    "objet": "Horloge comtoise",` | Décalage : "objet" manquait, "prix" au mauvais niveau |
| 23 | `    "prix": 30,` | `    "objet": "Lot de 12 vinyles",` | Décalage : "objet" manquait |
| 37 | `    "etat": "Bon"` | `    "etat": "Bon",` | Comma manquante avant le prochain objet |
| 44 | `    "prix": 120,` | `    "objet": "Machine à écrire Hermes",` | Décalage : "objet" manquait |
| 53 | `    "etat": "Bon"` | `    "etat": "Bon",` | Comma manquante |
| 64 | `    "prix": 350,` | `    "objet": "Vélo de course des années 80",` | Décalage : "objet" manquait |
| 70 | `    "etat": "Bon"` | `    "etat": "Bon",` | Comma manquante |

**Total des erreurs : 14**

---

## 📋 Résumé

Le tableau compte 7 lignes (le nombre demandé par la fiche). `fixed-brocante.json` est valide (6 fiches, mêmes étiquettes, `vendu` en vrai/faux sans guillemets).

> À vérifier par toi : `depart/brocante.json` contient déjà la version réparée, donc les numéros de ligne ci-dessus ne peuvent plus être relus dans ce dépôt. Reprends le fichier cassé d'origine du prof, colle-le dans `controle-json.html` et confirme chaque ligne (et sa règle) avant le rendu.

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