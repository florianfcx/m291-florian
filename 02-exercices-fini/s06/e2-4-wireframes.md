# 📝 Brief UX/UI en Markdown — AvironLog (ICT 291)
## **e2-3** — Le Cahier des Charges sans Jargon

**Module :** ICT 291 · Développer des interfaces utilisateurs (UI)  
**Semaine :** 5  
**Durée :** 45-60 minutes  
**Objectif :** Transformer le Pitch/Persona/Flow en un cahier des charges en Markdown lisible par l'IA et par l'équipe

---

## 🎯 Qu'est-ce qu'un Brief UX/UI ?

**Définition :** Un document de 1-3 pages qui décrit ce que doit faire l'interface (UX, UI, fonctionnalités, design), sans s'engager sur le code.

**À ne pas confondre avec :**
- ❌ **Cahier des charges (tech)** : "React avec Redux Toolkit", "API REST en Node.js"
- ❌ **Spécification fonctionnelle (dev)** : "le bouton doit avoir un width de 120px et un onclick qui appelle /api/submit"
- ❌ **Maquette haute-fidélité** : Design final avec toutes les couleurs et typographies
- ❌ **Wireframe** : Juste un squelette d'écran (le brief le précède)

**Ce que le brief UX/UI doit contenir :**
- ✅ Le contexte (pour qui, pour quel besoin, quel moment)
- ✅ Les objectifs UX (pas fonctionnels : "l'utilisateur doit pouvoir se connecter en <3 clics")
- ✅ Les fonctionnalités (pas techniques : "les utilisateurs peuvent se connecter", pas "créer une API endpoint /auth/login")
- ✅ Le design system (couleurs, typographies, espacements, formes)
- ✅ Les formats (JSON, base de données)

---

## 📝 Template du Brief

```markdown
# Brief UX/UI : [Nom du projet]

**Date :** JJ/MM/AAAA  
**Durée estimée :** ___ heures  
**Version :** 0.1  
**Propriétaire :** [Nom]  
**Recommandé à :** [Qui va lire ce brief ?]
```

---

## 1. Contexte

### 1.1. Le produit

- **Nom :** [Nom de l'application]
- **Catégorie :** [Mobile app, Web app, Progressive Web App, Desktop app, etc.]
- **Plateformes cibles :** [iOS, Android, Web, Desktop]
- **Public cible :** [Persona principal]

### 1.2. Les utilisateurs

**Persona principal :**
- [Copiez la section Profil utilisateur de votre persona]
- [Copiez les Objectifs principaux du persona (top 5)]
- [Copiez les Comportements d'usage (appareil, tactile, navigation) du persona]

**Personas secondaires (si applicable) :**
- [Personna B] : [Rôle et besoin principal]
- [Personna C] : [Rôle et besoin principal]

### 1.3. Le moment d'usage

- **Contexte 1 :** [Ex : "L'utilisateur a terminé un entraînement et veut voir son résultat"]
- **Contexte 2 :** [Ex : "L'utilisateur cherche à faire une nouvelle session et veut voir ses options"]
- **Contexte 3 :** [Ex : "L'utilisateur veut comparer ses résultats avec un ami"]

**Conditions critiques :**
- **Contraintes d'usage :**
  - Contexte physique : [Ex : "Mains mouillées dans le bateau", "En courant", "Devant le PC"]
  - Contexte émotionnel : [Ex : "Fatigué après le travail", "Excité après le week-end"]
  - Contexte temporel : [Ex : "Quelques secondes quand on est pressé", "Plusieurs minutes quand on revisite"]
  - Connectivité : [Ex : "Pas de wifi dans le bateau", "4G parfois instable"]

**Appareil utilisateur (typique) :**
- **Appareil principal :** [Ex : iPhone 15 Pro]
- **OS :** [Ex : iOS 17]
- **Taille d'écran :** [Ex : 6.1 pouces, 390x844 resolution]
- **Zone tactile :** [Ex : Pouce en bas, 2 doigts pour le menu, etc.]

---

## 2. Objectifs UX (Pas Techniques)

**Ce que l'utilisateur doit pouvoir faire (fonctionnalités de surface, pas de code) :**

| # | Fonctionnalité | Objectif UX | Critère de succès (mesurable) |
|---|----------------|------------|-----------------------------|
| 1 | **Connexion** | L'utilisateur connecté doit être redirigé vers l'écran principal | < 3 secondes |
| 2 | **Inscription** | L'utilisateur nouveau doit pouvoir créer un compte | < 5 clics |
| 3 | **Session d'entraînement** | L'utilisateur doit pouvoir ajouter ses données d'entraînement | < 15 secondes de saisie, < 5 clics |
| 4 | **Comparaison** | L'utilisateur doit pouvoir comparer ses temps avec ses amis | < 2 clics |
| 5 | **Dashboard** | L'utilisateur doit voir ses stats principales au chargement | < 3 secondes de rendu |
| 6 | **Records du club** | L'utilisateur doit voir les records par catégorie | Page chargée en < 5 secondes |
| 7 | **Historique** | L'utilisateur doit pouvoir voir toutes ses sessions | Tri par date par défaut |
| 8 | **Profil** | L'utilisateur doit pouvoir voir/modifier ses informations | Écran complet, pas de sous-pages |
| 9 | **Paramètres** | L'utilisateur doit pouvoir modifier ses préférences | Sauvegarde instantanée |
| 10 | **Chargement** | L'utilisateur doit avoir un feedback visuel pendant les appels réseau | Animation ou skeleton |
| 11 | **Erreur** | L'utilisateur doit comprendre ce qui a mal tourné et comment résoudre | Message clair + bouton d'action |

**Objectifs globaux :**
- **Objectif 1 :** [Ex : "Les utilisateurs doivent pouvoir se connecter en moins de 3 clics"]
- **Objectif 2 :** [Ex : "Les utilisateurs doivent pouvoir ajouter une session en moins de 15 secondes"]
- **Objectif 3 :** [Ex : "Les utilisateurs doivent voir une réponse visuelle en moins de 3 secondes après une interaction"]
- **Objectif 4 :** [Ex : "L'application doit fonctionner sans connexion internet (offline-first)"]
- **Objectif 5 :** [Ex : "L'application doit être utilisable avec une seule main sur mobile"]

---

## 3. Scénarios UX (Les 3-5 Principaux)

### Scénario 1 : "[Nom du parcours, ex: 'Première connexion']"

**Départ :** [État initial, ex : l'utilisateur arrive sur l'app, il n'est pas encore connecté]

**Étapes :**
1. L'utilisateur voit l'écran de connexion
2. L'utilisateur entre son email
3. L'utilisateur entre son mot de passe
4. L'utilisateur clique sur "Se connecter"
5. [Chargement]
6. Si succès : l'utilisateur est redirigé vers l'écran principal (dashboard)
7. Si échec : l'utilisateur voit un message d'erreur et peut retenter ou s'inscrire

**Résultat attendu :** L'utilisateur est connecté et sur l'écran principal.

**Critères de succès UX :**
- Écran de connexion : bouton "Connexion" accessible en 1 clic depuis la landing
- Écran de chargement : feedback visuel présent, durée < 3s
- Écran de succès : rediriger à l'écran principal, message de bienvenue
- Écran d'erreur : message clair (pas "Erreur 401"), message "Email incorrect", bouton "Retour", bouton "Retenter"

---

### Scénario 2 : "[Nom du parcours, ex: 'Ajouter une session d'entraînement']"

**Départ :** L'utilisateur est sur l'écran principal

**Étapes :**
1. L'utilisateur voit l'écran principal
2. L'utilisateur clique sur le bouton "Ajouter une session"
3. L'utilisateur est sur l'écran "Saisie session"
4. L'utilisateur tape dans les champs (nom, durée, distance, type, splits, etc.)
5. L'utilisateur valide ("Enregistrer")
6. [Chargement]
7. Si succès : message "Enregistré avec succès", session ajoutée au dashboard
8. Si échec : message d'erreur pour le champ concerné

**Résultat attendu :** La session est ajoutée, l'utilisateur peut voir sa progression.

**Critères de succès UX :**
- Écran de saisie : tous les champs obligatoires sont marqués
- Validation en temps réel (feedback immédiat si un champ est invalide)
- Enregistrement automatique (si l'utilisateur met X temps, on sauvegarde avec un "salvador")
- Message de succès : "Votre session est enregistrée !" + animation + rediriger à l'écran principal

---

### Scénario 3 : "[Nom du parcours, ex: 'Voir son classement']"

**Départ :** L'utilisateur est sur l'écran principal

**Étapes :**
1. L'utilisateur clique sur le bouton "Classement" dans la navigation
2. [Chargement]
3. L'écran de classement s'affiche
4. L'utilisateur voit ses stats (top 10, ses records, etc.)
5. L'utilisateur peut filtrer par catégorie (500m, 2000m, 5000m, etc.)
6. L'utilisateur peut trier par ascendant/descendant

**Résultat attendu :** L'utilisateur voit les classements selon ses filtres.

**Critères de succès UX :**
- Écran de chargement : skeleton ou spinner
- Écran idéal : liste du top 10 + bouton "Voir plus"
- Filtrage : se fait en temps réel (pas de rechargement de page)
- Tri : bouton avec dropdown ou toggle

---

### Scénario 4 : "[Nom du parcours, ex: 'Voir son profil']"

**Départ :** L'utilisateur clique sur l'icône "Profil" dans la navigation

**Étapes :**
1. L'utilisateur est redirigé vers l'écran "Profil"
2. [Chargement]
3. L'utilisateur voit ses infos (nom, photo, stats principales)
4. L'utilisateur peut modifier ses infos (bouton "Modifier")
5. Si modification : formulaire de modification

**Résultat attendu :** L'utilisateur peut voir et modifier son profil.

**Critères de succès UX :**
- Écran de profil : toutes les infos principales visibles sur 1 écran (pas de menus secondaires)
- Bouton "Modifier" : accessible et visible
- Si pas d'info : message "Cette info n'est pas remplie", bouton pour ajouter

---

### [Plus de scénarios si nécessaire]

---

## 4. Design System (Le Style)

### 4.1. Couleurs

**Palette principale :**

| Nom | Couleur (HEX) | Usage |
|-----|--------------|-------|
| Primaire | #0A84FF | Boutons principaux, liens actifs, éléments d'interaction critiqual |
| Secondaire | #FF9500 | Cartes, bordures, arrière-plans |
| Succès | #34C759 | Messages de succès, états actifs |
| Erreur | #FF3B30 | Messages d'erreur, zones d'erreur |
| Neutre | #1C1C1E | Fond (thème sombre) |
| Neutre clair | #F2F2F7 | Fond (thème clair) |
| Texte | #FFFFFF | Texte sur fond sombre |
| Texte secondaire | #8E8E93 | Texte sur fond clair |

**Usage :**
- **Fond** : Neutre (thème sombre ou clair selon l'utilisateur)
- **Cartes / Conteneurs** : Secondaire + bordure fine
- **Texte principal** : Texte (couleur, pas de bordure)
- **Texte secondaire (étiquettes, meta)** : Texte secondaire (gris)
- **Bouton d'action principal** : Primaire
- **Bouton secondaire** : Secondaire (ou transparent avec bordure)
- **États** : Succès (vert), Erreur (rouge), Warning (orange)

**Contrastes :**
- Texte sur Primaire : Ratio ___:1 (ex: 4.5:1 ou 7:1)
- Texte sur Secondaire : Ratio ___:1
- Texte sur Neutre : Ratio ___:1
- Tous ≥ 4.5:1 (WCAG AA niveau normal)

**Couleurs d'ambiance (optionnel) :**
- **Dégradé header** : [Couleur 1] → [Couleur 2]
- **Ornements d'éléments** : [Couleur accent]

**Couleurs d'accessibilité (optionnel) :**
- **Thème "HAUT CONTRASTE" :**
  - Fond : #000000
  - Texte : #FFFFFF
  - Primaire : #FFFFFF
  - Secondaire : #AAAAAA
  - Success : #FFFF00
  - Erreur : #FF0000

### 4.2. Typographie

**Polices :**
- **Police principale :** [Ex: SF Pro, Inter, Roboto]
- **Police secondaire :** [Ex: SF Pro Display, Roboto, etc.]

**Tailles (en px, pour mobile) :**

| Style | Taille | Usage |
|-------|-------|-------|
| Heading 1 | 32px | Titre de page (H1) |
| Heading 2 | 24px | Titre de section (H2) |
| Heading 3 | 20px | Titre de composant (H3) |
| Body | 16px | Texte principal |
| Body Small | 14px | Légendes, étiquettes |
| Small | 12px | Meta, liens |
| Caption | 10px | Copyright, footnotes |

**Poids (font-weight) :**
- **Light** : 300
- **Regular** : 400
- **Medium** : 500
- **Semi-bold** : 600
- **Bold** : 700

**Usage typographique :**
- **H1** : Bold 700
- **H2** : Semi-bold 600
- **H3** : Semi-bold 600
- **Body** : Regular 400
- **Meta / liens** : Medium 500
- **Captions** : Regular 400

**Espacements (letter-spacing) :**
- **H1-H2** : -0.5px
- **H3** : 0px
- **Body** : 0.5px
- **Meta** : normal

**Hauteur des lignes (line-height) :**
- **H1-H3** : 1.2
- **Body** : 1.5
- **Meta** : normal

**Cas d'usage :**
- **Titres :**
  - Titres de pages : [ex: "Dashboard"]
  - Titres de sections : [ex: "Sessions récentes"]
  - Titres de cartes : [ex: "Session #234 - Sprint des Champions"]
  
- **Texte :**
  - Descriptions de long format : [Body, 16px, 1.5]
  - Légendes / captions : [Body Small, 14px]
  
- **Interactions :**
  - Liens : [ex: Medium 500, underline au hover]
  - Boutons : [ex: Semi-bold 600]

### 4.3. Espacements (Grille de 8px)

**L'espacement doit être en multiples de 8px pour la compatibilité multi-écrans :**

| Nom | Valeur | Usage |
|-----|-------|-------|
| XS | 4px | Micro-ajustements, icônes |
| S | 8px | Espacement interne des composants |
| M | 16px | Bordures entre composants |
| L | 24px | Séparation entre sections |
| XL | 32px | Séparation entre grandes sections |
| 2XL | 48px | Séparation entre écrans |
| 3XL | 64px | Marges principales |

**Utilisation :**
- **Padding interne (cartes, inputs, boutons) :** S (8px) minimum
- **Margin entre éléments de même niveau :** M (16px)
- **Margin entre sections :** L (24px)
- **Margin entre grands blocs :** XL+ (32px+)

### 4.4. Formes & Bordures

**Arrondis :**
- **Petits éléments (icônes, badges) :** 8px
- **Cartes, boutons, inputs :** 12px (Apple) ou 8px (Android/moderne)
- **Images, avatars :** 50% de rayon (rond) ou 8px (carré)

**Bordures :**
- **Petites (icônes, badges) :** 1-2px
- **Cartes, inputs, sections :** 1px
- **Éléments en surélévation (alerte, notif) :** 2px + ombre

**Ombres :**
- **Ombre légère (cartes sur fond blanc) :**
  ```
  0px 2px 8px rgba(0, 0, 0, 0.1)
  ```
- **Ombre forte (éléments en surélévation) :**
  ```
  0px 4px 16px rgba(0, 0, 0, 0.15)
  ```
- **Ombre diffuse (modèles, arrière-plans) :**
  ```
  0px 0px 24px rgba(0, 0, 0, 0.3)
  ```

### 4.5. Composants UI (Les blocs de base)

**Boutons :**

**Style primaire :**
- Forme : Rectangulaire arrondi (12px)
- Couleur : #0A84FF (bleu)
- Texte : #FFFFFF (blanc)
- Taille minimale : 44x44px (mobile, zone pouce)
- Padding horizontal : 16px
- Padding vertical : 12px
- Texte : Regular 16px, max 20 caracteres
- Icône (optionnel) : 24x24px, à gauche ou au centre
- Bordure : pas de bordure (ou 1px semi-transparente au hover)

**Style secondaire :**
- Forme : Rectangulaire arrondi (12px)
- Couleur : #FFFFFF (transparent, ou fond 20% secondaire)
- Texte : #0A84FF (bleu, ou couleur primaire)
- Bordure : 2px du texte (ex: 2px #0A84FF)
- Taille minimale : 44x44px

**Style fantôme :**
- Forme : Rectangulaire arrondi (12px)
- Couleur : fond transparent
- Icône : Primaire (#0A84FF), 24x24px
- Bordure : pas de bordure

**Style danger :**
- Forme : Rectangulaire arrondi (12px)
- Couleur : #FF3B30 (rouge)
- Texte : #FFFFFF (blanc)
- Taille minimale : 44x44px

**Style ghost (si nécessaire) :**
- [Voir style fantôme]

**États :**
- **Default :** Style de base
- **Hover :** Couleur foncée de 20% ou bordure colorée
- **Active (press) :** Scale(0.98), opacity(0.9)
- **Disabled :** Opacity(0.5), texte désactivé
- **Loading :** Spinner à la place du texte, ou icône chargement

**Boutons spécifiques :**
- **Action principale (ex: "Connexion", "Enregistrer") :** Style primaire, position [top / bottom]
- **Action secondaire (ex: "Fermer", "Annuler") :** Style secondaire, position [opposée]
- **Afficher (ex: "Voir le profil") :** Style fantôme, texte "Voir le profil"

**Cartes (conteneurs d'info) :**

**Style :**
- Forme : Rectangulaire arrondi (12px)
- Couleur fond : #FFFFFF (clair) ou #1C1C1E (sombre)
- Bordure : pas de bordure (ou bordure fine secondaire #F2F2F7)
- Ombre : 0px 2px 8px rgba(0,0,0,0.1)
- Padding : 16px (M)

**Contenu :**
- Header (optionnel) : 12px padding top, élément visuel (image, icon, texte court)
- Corps : Contenu principal
- Footer (optionnel) : 12px padding bottom, boutons d'action

**Types de cartes :**
- **Stat :** Une seule ligne (ex: "2400m en 20:45")
- **Liste :** Multiple stat, scrollable
- **Detail :** Header + Body (ex: Détail session)
- **Info :** Carte avec icon + texte + bouton d'action
- **Alert :** Rouge (#FF3B30) ou Orange (#FF9500), fond plein, icône en haut à gauche

**Inputs (formulaires) :**

**Style :**
- Forme : Rectangulaire arrondi (8px)
- Couleur fond : #FFFFFF (clair) ou #2C2C2E (sombre)
- Bordure : 2px #D1D1D6 (clair) ou #3A3A3C (sombre)
- Focus : Bordure colorée (primaire #0A84FF, 3px)
- Texte : Texte (#1C1C1E / #F2F2F7)
- Taille : min 44px hauteur
- Padding vertical : 12px
- Placeholder : Opacity(0.5) du texte secondaire

**Tableaux (si nécessaire) :**

**Style :**
- Header : Fond légèrement différencié (#F2F2F7)
- Lignes : Alterné (gris très clair #F2F2F7)
- Colonnes : Bordures verticales seulement si nécessaire (min)
- Padding ligne : 12px
- Bordures : 1px

**Navigation (menus) :**

**Style :**
- Type : [Barre de navigation, navigation latérale, etc.]
- Position : [Bas de l'écran (mobile), Haut (desktop), etc.]
- Forme : Arrondie (top/bottom)
- Couleur : #FFFFFF (clair) ou #1C1C1E (sombre)
- Items : 56x44px minimum (cible tactile)
- Active : Fond couleur primaire ou bordure
- Icônes : 24x24px

**Badges :**

**Style :**
- Forme : Ovale arrondi (border-radius 50px) ou rectangulaire arrondi (8px)
- Position : [À droite du titre, en haut, etc.]
- Couleur fond : Primaire ou Secondaire ou Success ou Erreur
- Texte : Blanc, Bold 600, taille réduite
- Taille max : 9 caractères (tronqué à 3 points si plus long)

**Toggles (commutateurs, switches) :**

**Style :**
- Forme : Pseudo-bouton / Switch
- Position : [Bas de page / Inline / etc.]
- Fond : [Couleur inactif] / [Couleur actif]
- Track : 44x32px
- Round knob : 28px, 12px border-radius, shadow

**Progress bars :**

**Style :**
- Barre : Bordé ou fond
- Couleur : Primaire (actuel) / Secondaire (total)
- Arrondi : 4px
- Bordure : 1px
- Texte (progress %) : Superposé ou à côté
- Texte : Bold 600, taille réduite

**Pagination :**

**Style :**
- Position : [Bas du tableau]
- Forme : Bouton / Texte / Navigation
- Bouton : Style secondaire ou fantôme
- Pages actives : Fond Primaire
- Pages inactives : Texte secondaire, non cliquables

**Alerts (notifications in-app) :**

**Style :**
- Forme : Bloc plein (arrondi 8px ou 12px)
- Position : [Haut de l'écran (toast) / Inline dans le contenu]
- Types :
  - Info (Bleu #0A84FF)
  - Succès (Vert #34C759)
  - Warning (Orange #FF9500)
  - Erreur (Rouge #FF3B30)
- Icône : [à gauche en haut, en haut centré, etc.]
- Bouton "Fermer" : [Style fantôme, à droite, avec icône X]
- Durée : [Auto-dismiss après X secondes]

**Skeleton (chargement) :**

**Style :**
- Forme : Conteneur avec ombre, arrondi 12px
- Couleur de fond : Gris très clair #D1D1D6
- Couleur de forme : Gris moyen #8E8E93
- Animation : Opacité 0.6 → 1, durée 1-2s, loop
- Padding : Identique au contenu

---

## 5. Flux d'Interactions (Comment l'utilisateur navigue)

**Principaux flows :**

**1. Parcours d'entrée :**
- L'utilisateur arrive sur l'app → [landing / splash] → [login / registration] → [onboarding (optionnel)] → [accueil]

**2. Parcours principal :**
- L'utilisateur sur l'accueil → [navigation principale] → [écrans d'actions] → [retour à l'accueil]

**3. Parcours de contribution (si formulaire) :**
- L'utilisateur clique sur "Ajouter" → [formulaire] → [validation] → [chargement] → [succès / erreur]

**4. Parcours de profil :**
- L'utilisateur clique sur [Profil] → [Ecran de profil] → [modifier / settings]

**5. Parcours de recherche/filtrage (si applicable) :**
- L'utilisateur tape dans le champ de recherche → [Liste filtrée] → [Cliquer sur un élément] → [Écran de détail]

**Flow simplifié (haute fidélité) :**

```
[Splash]
  ↓
[Login / Register]
  ↓
[Accueil]
  ↓
[Écrans principaux]
```

---

## 6. JSON Schema (Les données)

**Structure de données :**

```json
{
  "types": {
    "Session": {
      "id": "string",
      "type": "string",
      "date": "string",
      "horaire": "string",
      "durée": "number",
      "distance": "number",
      "splits": [
        {
          "distance": "number",
          "temps": "string (mm:ss)"
        }
      ],
      "notes": "string",
      "created_at": "string",
      "user_id": "string"
    },
    "User": {
      "id": "string",
      "nom": "string",
      "email": "string",
      "avatar": "string (URL)",
      "level": "number",
      "rank": "number"
    },
    "Club": {
      "id": "string",
      "nom": "string",
      "ville": "string",
      "records": {
        "500m": {
          "record": {
            "temps": "mm:ss",
            "distance": "number",
            "spartition": "string",
            "nom": "string"
          },
          "personne": {
            "nom": "string",
            "id": "string"
          }
        },
        "2000m": { ... },
        "5000m": { ... }
      }
    },
    "Ami": {
      "id": "string",
      "nom": "string",
      "relation": "string",
      "sessions": [ ... ]
    },
    "Comparaison": {
      "id": "string",
      "session_1": { ... },
      "session_2": { ... }
    },
    "Statistiques": {
      "semaine": {
        "nombre_sessions": "number",
        "total_distance": "number",
        "total_temps": "mm:ss"
      },
      "mois": { ... },
      "saison": { ... }
    },
    "Classement": {
      "position": "number",
      "category": "string",
      "session": { ... },
      "top_5": [...]
    }
  },
  "relations": {
    "user_id": "l'ID de l'utilisateur qui a créé la session"
  }
}
```

**Champs obligatoires :**
- Session : [id, type, durée, distance]
- User : [id, nom, email]
- Club : [id, nom, ville, records]

**Champs optionnels :**
- Session : [splits, notes, user_id]
- Statistiques : [semaine, mois, saison]

**Types de valeurs :**
- `string` : texte (toujours en français)
- `number` : entier (distance, rang)
- `float` : virgule flottante (temps, distance avec décimale)
- `boolean` : true/false (états)
- `Date` : YYYY-MM-DD (dates)

---

## 7. Contraintes Techniques (Pas de code, mais contraintes)

**Contraintes UX :**
- **Temps de chargement :** Max 3s par écran
- **Temps d'interaction :** Max 3 clics pour atteindre les fonctions critiques
- **Temps de saisie :** Formulaire max 15s pour remplir
- **Feedback :** Animation ou message à tous les écrans critiques

**Contraintes Mobile (Responsive) :**
- **Taille minimum cibles :** 44x44px (WCAG 2.5.8)
- **Zone pouce :** Actions principales en bas, secondaire en haut
- **Orientation :** Portrait (mobile) et paysage (optionnel)
- **Scroll :** Vertical (mobile), horizontal (optionnel si besoin)

**Contraintes Accessibilité (WCAG 2.2 niveau AA) :**
- **Contraste :** 4.5:1 pour le texte, 3:1 pour gros texte
- **Cibles :** 44x44px
- **Nav au clavier :** Toujours possible (pas de "click" sans équivalent "tab")
- **Images :** Alt text ou `aria-hidden="true"`
- **Liens :** Texte explicite (pas `#`)

**Formats :**
- **Export :** [CSV, PDF, Print, PNG/SVG, etc.]
- **Import :** [Fichiers CSV, JSON, etc.]
- **Sauvegardes :** [Auto-saves toutes les 5min]

**Performances :**
- **Chargement :** Max 3s, avec skeleton
- **Scroll :** Smooth (transform: translateY, pas scrollTop)
- **Refresh :** < 50ms (feeling instantané)

**Compatibilité :**
- **Navigateurs :** Chrome 100+, Safari 16+, Firefox 100+, Edge 100+
- **iOS :** iOS 16+
- **Android :** Android 10+
- **Résolution :** Min 320x568 (iPhone SE)

**Données :**
- **Volume max :** [X sessions, Y Mo de stockage]
- **Format :** [CSV, JSON, PDF]
- **Synchronisation :** [Auto tous les 30min ou via Wifi]

---

## 8. Livrables Attendus

**À la fin de la Phase 3 (s06-s09), vous devez avoir :**

### 8.1. Wireframes (S06)
- [ ] Écran d'accueil (Home/Dashboard)
- [ ] Écran Connexion
- [ ] Écran Inscription
- [ ] Écran Saisie session
- [ ] Écran Détail session
- [ ] Écran Dashboard complet
- [ ] Écran Profil
- [ ] Écran Historique sessions
- [ ] Écran Comparaison
- [ ] Écran Classement
- [ ] Écran Paramètres
- [ ] Écran Messages / Notifications (si applicable)
- [ ] Écran Erreur (général)
- [ ] Écran Loading (général)
- [ ] Écran Vid<NAME> (si applicable)

### 8.2. Designs (S07)
- [ ] 3 variantes pour chaque wireframe
- [ ] Design système complet (couleurs, typographies, components)

### 8.3. Design System (S07)
- [ ] Guide de design (couleurs, typographies, espacements, composants)
- [ ] Fichier CSS (variables, mixins si nécessaire)

### 8.4. Tests Utilisateurs (S08)
- [ ] Tests utilisateurs (1-3 utilisateurs par écran)
- [ ] Résultats compilés

### 8.5. Design Final (S09)
- [ ] Design final pour chaque écran (un seul design)

### 8.6. JSON (S10-S11)
- [ ] Fichier JSON avec les données pour les 30 premiers utilisateurs
- [ ] Fetch de ces données

### 8.7. Events / Interactions (S12-S13)
- [ ] Recherche textuelle (input event)
- [ ] Formulaire de saisie (submit event)
- [ ] Micro-interactions (3 minimum)

### 8.8. Documentation
- [ ] README.md avec journal IA
- [ ] Structure du projet
- [ ] Instructions de déploiement

---

## 9. Budget & Délais (Optionnel pour vous, mais utile)

**Délais estimés :**

| Étape | Durée estimée |
|-------|-------------|
| Wireframes (s06) | 8-10h |
| 3 Designs (s07) | 12-15h |
| Tests (s08) | 6-8h |
| Design final (s09) | 6-8h |
| JSON (s10) | 4-6h |
| Fetch (s11) | 4-6h |
| Interactions (s12) | 6-8h |
| Animations (s13) | 4-6h |

**Total :** ~56-72 heures

**Note :** C'est une estimation, vous pouvez prendre moins temps si vous êtes rapide et efficace.

---

**Fin du Brief UX/UI**

---

## ✅ Checklist de Validation

Votre brief est complet si :

- [ ] Le contexte est clair (qui, pour qui, pour quoi)
- [ ] Les objectifs UX sont mesurables (pas fonctionnels)
- [ ] Les scénarios UX sont complets (tous les états gérés)
- [ ] Le design system est cohérent (pas de contradictions)
- [ ] Le JSON est réaliste (structure, types, relations)
- [ ] Les contraintes sont réalistes (pas "max 0.5s" sauf si super-héros)
- [ ] Les livrables attendus sont clairs
- [ ] Chaque élément est lié au persona et au pitch
- [ ] Pas de code (pas de "React", pas de "Redux", pas de "Vue", pas de "HTML")
- [ ] Format Markdown (facile à lire, pas de PDF)
```

**Utilisez ce brief pour guider vos wireframes (e2-4 à e2-6).**
```