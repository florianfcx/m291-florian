# 🎭 Modèle Persona — AvironLog (ICT 291)
## **e2-2** — La Fosse du Stéréotype : Créer un Persona de Qualité

**Module :** ICT 291 · Développer des interfaces utilisateurs (UI)  
**Semaine :** 5  
**Durée :** 20-25 minutes  
**Piège classique :** Le "Lucas, 24 ans, aime la musique et le skate"  
**Objectif :** Documenter un utilisateur fictif avec des données comportementales, pas démographiques décoratives

---

## 🎯 Pourquoi un Persona et pas juste un Profil Utilisateur ?

**Le profil décoratif (à bannir) :**
- ❌ "Arthur, 15 ans"
- ❌ "Utilisateur masculin"
- ❌ "Pratique l'aviron"
- ❌ "Aime les applications mobiles"
→ C'est une fiche d'inscription, pas un persona d'interface.

**Le persona d'interface (à créer) :**
- ✅ **Le besoin d'interface :** "A besoin de voir ses séries immédiatement après l'entraînement"
- ✅ **La tolérance à l'échec :** "Quitte l'app si ça plante en mode sombre"
- ✅ **Le niveau de familiarité :** "Comprend les termes techniques (SPM, split, 10/10)"
- ✅ **Le contexte d'usage :** "Tape sur mobile dans le bateau, mains mouillées, une seule main"
- ✅ **La contrainte principale :** "Ne peut pas scroller verticalement, utilise le swipe horizontal"
- ✅ **L'objectif business :** "Souhaite être le meilleur du club, veut battre le record"

---

## 📝 Format du Persona

```markdown
# Persona : [Prénom]

## 🎯 Profil Démographique (léger, pas excessif)
- **Âge :** 15 ans
- **Genre :** Masculin
- **Rôle dans le club :** Rameur élite, top 3 club
- **Localisation :** Lausanne, Suisse
- **Niveau de compétence :** Avancé (> 5 ans de pratique)
- **Appareil principal :** iPhone 15 Pro

## 🧠 Modèle Mental (le plus important pour le designer)
- **Ce que je crois sur l'aviron :**
  - "C'est la somme des efforts hebdomadaires qui compte, pas les sessions individuelles"
  - "Le temps d'eau c'est ce qui fait la différence, pas la distance"
  - "Si ma première série ne se fait pas, je me bloque toute la séance"

- **Mes attentes (le top 3) :**
  1. "Que je puisse voir mes stats en direct pendant le rame"
  2. "Que je compare mes temps avec mes amis, pas juste avec mon meilleur perso"
  3. "Que je sache ce que j'ai fait cette semaine sans chercher pendant 2 minutes"

- **Mes frustrations (le top 3) :**
  1. "Les apps qui demandent de se connecter à 3 services différents"
  2. "Les écrans qui plantent quand j'essuie mon écran"
  3. "Les temps de chargement qui font que je rate ma série"

## 🤖 Comportements d'Usage (très important)
- **Fréquence d'usage :** 4-5 fois par semaine
- **Temps moyen par session :** 3-5 minutes hors rame
- **Moment d'usage :** Matin avant entraînement, ou soir après entraînement
- **Contexte d'usage :**
  - 70% : Dans le bateau, mains mouillées (écran tactile dégradé)
  - 30% : À la maison, main libre (tablette ou smartphone)
- **Comment je touche l'app :**
  - 90% : Un seul pouce en bas (zone pouce)
  - 10% : Deux mains (tablette)
- **Habit de navigation :**
  - "Je swipe vers la gauche pour changer d'onglet"
  - "Je tape au milieu de l'écran pour accéder à mes stats"
  - "Je m'attends qu'une barre de navigation reste en bas, pas en haut"

## ⚠️ Tolérance à l'Échec
- **Chargement :** Quitte l'app après 3 secondes sans chargement
- **Erreurs :**
  - Si ça plante : "Montre-moi l'erreur ET comment la résoudre, en 10 secondes"
  - Si les données manquent : "Affiche 'chargement' pendant 2 max, puis un message clair"
- **Feedback :**
  - "Je veux qu'on me dise 'Fait !' quand ma session est enregistrée, pas juste 'OK'"
  - "Si mon temps est pire que ma dernière, montre-moi en rouge, pas en gris"

## 💡 Besoins d'Interface (ce que je veux voir)
- **Écran principal (ce que je veux voir d'abord) :**
  - "Mon meilleur temps de la semaine en gros, en haut"
  - "Ma progression sur le mois en visuel"
  - "Mon prochain entraînement en 1 clic"
  - "Les nouvelles de l'équipe (pas de flux de 'vraies' nouvelles)"

- **Format des données :**
  - Les temps : format 8:30 (minutes:secondes), pas '8min30s'
  - Les dates : format JJ/MM (pas de noms de mois compliqués)
  - Les distances : avec 1 décimale (2000.5m pas 2000.555m)

- **Ce qui me gêne dans les interfaces actuelles :**
  - "Les menus à 3 niveaux d'onglets"
  - "Les listes qui forcent à scroller 10 écrans"
  - "Les tableaux avec 15 colonnes"

## 🔒 Préférences (modifiables par l'utilisateur)
- **Mode sombre :** Toujours activé (yeux fatigués, usage dans le bateau)
- **Taille des textes :** 110% (problèmes de vision, pas besoin de zoomer)
- **Anima<NAME>ations :** 100% activées (m'en fout pas)
- **Unités :** Temps en min:sec, distance en mètres, vitesse en ppm (strokes par minute)

## 🚩 Flag d'Inclusion (si applicable)
- **L'écran fonctionne avec :**
  - Vision normale : ✓
  - Daltonisme (protocole Ishihara, testé) : ✓ (couleurs suffisantes même sans filtre)
  - Trouble du spectre autistique : ✓ (pas de surcharge sensorielle, pas d'anima<NAME>ations intenses)
  - Limites motrices : ✓ (zones tactiles ≥ 48x48px, navigation au clavier possible)
- **Si je dois adapter le design pour être inclusif :**
  - "Augmenter les contrastes partout"
  - "Ajouter des icônes à tous les boutons"
  - "Éviter les anima<NAME>ons par défaut"
```

---

## 📋 Template à Remplir

```markdown
# Persona : [Prénom du persona]

## 💻 Informations techniques
- **Âge :** ___
- **Genre :** [Masculin / Féminin / Divers / Non spécifié]
- **Rôle :** [Utilisateur / Admin / Entraîneur / Spectateur]
- **Appareil principal :** [iPhone / Android / Tablette / Desktop]
- **OS :** [iOS 17 / Android 14 / Windows / macOS]
- **Version app :** [Minimum target: e.g., iOS 16 / Android 10]

## 🎯 Profil utilisateur
- **Niveau :** [Débutant / Intermédiaire / Avancé / Expert]
- **Expérience avec l'app :** [Nouveau / 1-3 mois / 3-6 mois / Fidèle / Expert]
- **Fréquence d'usage :** [1-2x / 3-4x / Quotidien / Hebdomadaire]
- **Temps par session :** [30s / 1-2min / 3-5min / 5-10min / 10min+]

## 🎯 Objectifs principaux (top 3, par ordre de priorité)
1. **[Objectif 1]** : [Description courte]
   - **Pourquoi c'est important :** [Bénéfice pour l'utilisateur]
   - **Frustration actuelle :** [Problème qu'il affronte sans cette fonction]
2. **[Objectif 2]** : ...
3. **[Objectif 3]** : ...

## 🧠 Modèle mental
- **Ce que je pense savoir (potentiellement faux) :**
  - "[Ma croyance 1]"
  - "[Ma croyance 2]"
  - "[Ma croyance 3]"
  
- **Mes attentes (top 3) :**
  - "Que [l'app fasse X]"
  - "Que [l'app fasse Y]"
  - "Que [l'app fasse Z]"
  
- **Ce que j'espère de l'app (émotionnel) :**
  - "Je veux me sentir [mot] : fier, en contrôle, connecté, en progrès..."
  
- **Mes frustrations actuelles (top 3) :**
  - "Je déteste quand [problème 1]"
  - "Ça m'énerve quand [problème 2]"
  - "Ça m'agace quand [problème 3]"

## 📱 Comportements d'usage
- **Comment j'utilise (physique) :**
  - **Main :** [Une main / Deux mains]
  - **Pouce :** [Position du pouce - bas / centre / haut]
  - **Tactile :** [Tap simple / Long press / Swipe / Drag]
  
- **Navigation :**
  - "Je m'attends à trouver [élément] en [endroit habituel]"
  - "Je swipe vers [direction] pour changer d'onglet"
  - "Les menus principaux sont en [haut / bas du screen]"
  
- **Flux d'action typique :**
  - "J'arrive sur l'app → [premier clic] → [deuxième clic] → [objectif atteint]"
  - **Nombre de clics max acceptable :** [2 / 3 / 5]

## ⚠️ Tolérance à l'échec
- **Chargement :**
  - **Temps max d'attente :** [2s / 3s / 5s]
  - **Que j'attends pendant l'attente :** [Skeleton / Spinner / Rien, je pars]
  
- **Erreurs :**
  - **Type d'erreurs :** [404 / 500 / Données manquantes / Timeouts]
  - **Que je veux voir en cas d'erreur :** [Message clair + bouton de retour + façon de résoudre]
  - **Temps max avant frustation :** [10s / 30s / 1min]
  
- **Données problématiques :**
  - "Si mes données ne se sauvegardent pas, je veux un message 're-tente', pas l'annulation"
  - "Si le sync échoue, je veux pouvoir modifier offline, puis upload quand c'est possible"

## 🎨 Préférences (personnalisables)
- **Couleurs par défaut :** [Thème clair / Thème sombre / Système]
- **Contraste :** [Standard / Élevé]
- **Anima<NAME>ations :** [Activées par défaut / Désactivées par défaut]
- **Taille des éléments :** [Petite (12px+) / Standard (14px+) / Grande (18px+)]
- **Densité d'info :** [Concentrée (peu d'écrans) / Étendue (plus d'écrans)]

## 🧩 Flag d'Inclusion (si applicable)
- **Si l'utilisateur a :** [Trouble de la vue / Daltonisme / Limites motrices / TSA]
- **L'interface doit :**
  - "[Adaptation technique 1]"
  - "[Adaptation technique 2]"
  - "[Principe d'inclusion à respecter]"

## 🧭 Besoins d'interface (pour le designer)
- **Écran d'accueil :**
  - "Je veux voir [élément A] en [position], puis [élément B]..."
  - "Je veux pouvoir accéder à [fonction] sans plus de 2 clics"
  
- **Écrans critiques :**
  - "[Écran 1] : doit contenir X, Y, Z"
  - "[Écran 2] : doit avoir le bouton [action] en premier"
  - "[Écran 3] : doit pouvoir accéder à [échec] en moins de 3 second"
  
- **Actions prioritaires :**
  - "[Action 1] : doit être accessible depuis l'écran d'accueil"
  - "[Action 2] : doit être le bouton le plus gros de l'écran"
  - "[Action 3] : doit avoir un indicateur de chargement visible"

## 🎯 Pour le Designer (synthèse)
- **Ce que je veux ABSOLUMENT :** [Top 3 non négociables]
- **Ce qui m'embête (à corriger) :** [Top 3 frustrations]
- **Comment je m'attends à voir :** [Description de l'expérience idéale]
- **Ce qui compte le plus (priorité d'implémentation) :**
  1. [Priorité 1]
  2. [Priorité 2]
  3. [Priorité 3]
```

---

## 🚀 Exemple Complet pour AvironLog

```markdown
# Persona : Arthur

## 💻 Informations techniques
- **Âge :** 15 ans
- **Genre :** Masculin
- **Rôle :** Rameur élite, compétiteur (objectif d'être #1 du club)
- **Appareil principal :** iPhone 15 Pro
- **OS :** iOS 17
- **Version app cible :** iOS 16+
- **Environnement :** Indoor (Erg, Concept2) et Outdoor (bateau, étang)

## 🎯 Profil utilisateur
- **Niveau :** Avancé (5+ ans d'expérience)
- **Expérience avec l'app :** Nouveau utilisateur (jour 1 d'inscription)
- **Fréquence d'usage :** 5 fois par semaine (compétition)
- **Temps par session :** 3-5 minutes (hors rame)
- **Temps d'entraînement :** 45-60 minutes (dans le bateau)

## 🎯 Objectifs principaux
1. **"Être le mieux noté du club"** : Arthur veut être le recordman de tous les temps de son club, dans toutes les catégories (distance, temps, SPM, split). La classement le motive, le pousse.
2. **"Suivre ma progression semaine après semaine"** : Arthur veut visualiser son évolution, voir ses temps s'améliorer sur 4-6 semaines. Les graphiques, les courbes l'intéressent.
3. **"Gérer mes sessions comme des données"** : Arthur ne veut pas de listes, il veut des tableaux, des statistiques, des records, des historiques. Les données brutes sont sa nourriture.

## 🧠 Modèle mental
- **Ce que je pense savoir (potentiellement faux) :**
  - "Les temps s'ajoutent pour faire le total d'une séance"
  - "Plus la SPM est haute, mieux c'est"
  - "Les records sont les meilleurs temps du club, jamais les meilleurs performances perso"
  
- **Mes attentes (top 3) :**
  - "Que je puisse entrer un temps par session, et qu'il soit comparé automatiquement aux records du club"
  - "Que je voie mon classement évoluer en temps réel, pas à la fin du mois"
  - "Que je puisse exporter mes données en CSV pour mon Excel perso"

- **Ce que j'espère de l'app (émotionnel) :**
  - "Je veux sentir que mon entraînement compte, que je fais partie d'une communauté"
  - "Je veux pouvoir 'challenger' mes amis, voir qui a le meilleur temps sur 2000m ce mois-ci"
  - "Je veux être récompensé quand je fais un PR (personal record)"
  
- **Mes frustrations actuelles (top 3) :**
  - "Les apps qui demandent de taper chaque split à la main, alors que l'erg donne des données brutes"
  - "Les écrans qui redémarrent à chaque fois que je change d'onglet"
  - "L'absence de comparaisons en temps réel : je rame en sachant pas si c'est 'bien'"

## 📱 Comportements d'usage
- **Comment j'utilise (physique) :**
  - **Main :** Deux mains pour l'éditeur de données (tableau, beaucoup de champs)
  - **Pouce :** Position basse pour les actions rapides (boutons 48x48px+)
  - **Tactile :** Tap rapide pour valider, long press pour configurer des sessions
  
- **Navigation :**
  - "Je m'attends à avoir une barre de nav en bas (accueil, sessions, profil, paramètres)"
  - "Je swipe vers la droite pour voir les écrans non actifs"
  - "Je m'attends à voir mes 'en cours' en haut de chaque écran"
  
- **Flux d'action typique :**
  - "Arrive sur l'app → Connexion (si pas déjà fait) → Écran d'accueil (mon dash) → Onglet 'Sessions' → '+ Ajouter session' → Formulaires de saisie → Enregistrement automatique"
  - **Nombre de clics max acceptable :** 5 (après 6, je perds la motivation)

## ⚠️ Tolérance à l'échec
- **Chargement :**
  - **Temps max d'attente :** 2 secondes (j'ai pas le temps d'attendre pendant que je m'installe)
  - **Que j'attends pendant l'attente :** Un skeleton ou un spin animé, rien de statique
  
- **Erreurs :**
  - **Type d'erreurs :** Sync échec, données non sauvegardées, formulaire invalide
  - **Que je veux voir en cas d'erreur :** Zone d'erreur fixée sous le champ problématique, message explicite ('Le email est invalide'), bouton 'Réessayer' visible
  - **Temps max avant frustation :** 15 secondes, après ça je m'énerve
  
- **Données problématiques :**
  - "Si je perds ma session en cours, je veux pouvoir continuer à taper, pas tout recommencer"
  - "Si l'export échoue, je veux un message 'Le fichier sera dispo dans 2 minutes', pas 'Erreur inconnue'"

## 🎨 Préférences (personnalisables par défaut)
- **Couleurs par défaut :** Thème sombre (je rame le soir, j'ai des yeux sensibles à la lumière)
- **Contraste :** Élevé (je porte des lunettes de soleil dans le bateau)
- **Anima<NAME>ations :** 100% activées (j'aime les micro-interactions, ça rend l'app 'vivante')
- **Taille des éléments :** Standard (16-18px), pas trop grand, je préfère plus de contenu
- **Densité d'info :** Maximale (je veux voir plus sur chaque écran, pas cliquer pour voir d'autres écrans)
- **Langue :** Français (Français), mais je comprends les termes anglophones (SPM, BPM, W/kg)

## 🧩 Flag d'Inclusion (Arthur = profil cis-género, hétéro, neurotypical, sain - peu de besoins inclusifs)
- **Mais l'app doit être inclusive par défaut :**
  - Choix du pronom au profil
  - Images neutres ou personnalisables
  - Textes avec alt explicite pour les images
  - Zone tactiles >= 44x44px

## 🧭 Besoins d'interface (pour le designer)
- **Écran d'accueil :**
  - "Doit afficher mon top 3 performances de la semaine en gros"
  - "Doit avoir le bouton 'Ajouter session' très visible, en haut, gros"
  - "Doit permettre d'activer/désactiver les statistiques en un coup"
  
- **Écrans critiques :**
  - "L'écran 'Mes statistiques' doit avoir un graphique temps/distance en premier écran"
  - "L'écran 'Records du club' doit permettre de filtrer par catégorie (5min, 2k, 5k, etc.)"
  - "L'écran 'Détail session' doit afficher tous les splits en liste et en graphique"
  
- **Actions prioritaires :**
  - "Ajouter session" : doit être accessible depuis l'accueil, le plus gros bouton
  - "Voir mon classement" : doit être en 1 clic (dans le menu principal)
  - "Comparaison avec un ami" : doit être en 2 clics max depuis un écran

## 🎯 Pour le Designer (synthèse)
- **Ce que je veux ABSOLUMENT :**
  1. Un écran d'accueil avec mon dash (statistiques + prochaine session + bouton 'Ajouter')
  2. Une saisie de session fluide, sans rechargement, avec enregistrement auto
  3. Des comparaisons en temps réel (mon record actuel, mes amis, le classement club)
  
- **Ce qui m'embête (à corriger) :**
  - Saisie trop longue (trop de champs, pas de fill)
  - Pas de feedback pendant la saisie
  - Pas de comparaisons instantanées
  
- **Comment je m'attends à voir :**
  - Interface dense (beaucoup d'infos par écran)
  - Navigation type "app mobile" (barre en bas)
  - Animations fluides (entre écrans, au chargement)
  - Données visibles sous forme de tableaux et graphiques
  
- **Ce qui compte le plus (priorité d'implémentation) :**
  1. Écran d'accueil (dashboard)
  2. Ajout de sessions (le cœur de l'app)
  3. Classement / Records (la motivation)
```

---

## ✅ Checklist de Validation

Avant de soumettre votre persona :

- [ ] Le persona a un nom clair (pas "Utilisateur type X")
- [ ] Il y a des informations démographiques minimales (âge, genre, rôle)
- [ ] Les "objectifs principaux" sont des BESOINS d'interface, pas de fonctionnalités
- [ ] Le "modèle mental" contient des croyances (potentiellement fausses), attentes, frustrations
- [ ] Les "comportements d'usage" sont précis (appareil, tactile, navigation, click max)
- [ ] La "tolérance à l'échec" est chiffrée (secondes, pixels, % d'échec)
- [ ] Les "préférences" sont personnalisables (pas des choix fixes imposés)
- [ ] Si le persona a un handicap, il y a une section "flag d'inclusion"
- [ ] Les "besoins d'interface" sont formulés comme des besoins (pas de "bouton avec icône")
- [ ] La "synthèse" priorise clairement (top 3)
- [ ] Pas plus de 3000 caractères (si limite imposée)
- [ ] Le persona est différent des autres personas (pas de doublons)

**Note de validation :**
- **Persona professionnel :** ✅ (comportements, tolérance, besoin)
- **Persona décoratif :** ❌ (démographie sans lien à l'interface)

---

## 💡 Pièges à Éviter

| À ÉVITER | À UTILISER |
|----------|------------|
| "Utilisateur A" | "[Prénom] (prénom seulement, pas de surname)" |
| "Homme, 30 ans" | "[Role] : [Utilisateur qui fait X]" |
| "Aime le sport" | "Souhaite [bénéfice concret de l'app]" |
| "Utilisateur débutant" | "J'ai déjà utilisé [autre app similaire]" |
| "Utilise un smartphone" | "Utilise [modèle X] avec écran Y pouces" |
| "Frustration des boutons" | "Bouton X n'indique pas d'état au clic (pas d'animation)" |

**La règle du "Et alors ?" :**
- "Je veux un bouton bleu" → "Et alors ? Bleu pour quoi ?"
- "Je veux montrer la date" → "Et alors ? Quel moment est critique pour l'utilisateur ?"

---

## 📚 Ressources Complémentaires

- **Modèles de persona professionnels** : https://www.usability.gov/website-usability/user-research/user-personas.html
- **Exemple de persona Apple** : https://www.apple.com/touch-id/#:~:text=persona
- **Personas inclusifs** : https://inclusive.design/api/personas/
- **La différence Persona vs Profile** : https://www.nngroup.com/articles/persona-vs-profile/

---

**Fini ! Votre persona est prêt pour la suite.**

---

**Date de création :** ________________  
**Signé :** _________________________
<EOF>