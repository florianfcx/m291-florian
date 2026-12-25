# M291 — Florian
Je m'appelle florian j'étudie la Médiamatique au CPNV je suis en 3ème année (2026-7) 
Mes passions sont l'aviron et la photo,

## Ce que je veux apprendre
- Charger des données avec `fetch` et les afficher en cartes
- Valider un formulaire en JavaScript et soigner les états (chargement, vide, erreur)

## Mon projet (idée en une phrase)
AvironLog : un carnet d'entraînement pour un club d'aviron, sur mobile et sur l'écran du club.

## Comment me trouver
- Github : florianfcx
- instagram: floriancretegny
- site web: floriancretegny.ch

---

---

# AvironLog

Le carnet d'entraînement d'un club d'aviron, pour **Arthur (15 ans, rameur compétitif)** qui veut noter ses séances en 30 secondes sur son téléphone, et pour l'écran du club qui affiche les records.

Site : https://fcretegny.eleves.mediamatique.ch/RowingHQ/

Dossier de design : [design/](design/) · Recherche UX : [UX.md](UX.md) · Tests : [TESTS.md](TESTS.md)

## Écarts avec la maquette

| Écran | Ce que le site fait | Écart avec mes wireframes ? |
| --- | --- | --- |
| Connexion | Nom d'utilisateur, mot de passe, création de compte, erreurs dans `#erreurs` | Le site garde l'avatar, les 2 champs et le bouton principal du wireframe. Il ajoute un lien « Créer un compte » qui affiche en plus les champs Club et Niveau, et la zone `#erreurs`. |
| Accueil | Podium du classement et derniers records | Même structure que le wireframe (podium, 6 tuiles de nouveaux records, 4 entraînements récents). Ajout : le bouton « Voir tous les entraînements », né du test utilisateur, et le podium dessiné en couloirs dans le design Régate. |
| Entraînements | Liste de séances, filtre, tri, bouton « Ajouter » | Le wireframe montre une liste, « Edit » sur chaque séance et « log new workout » en bas. Le site garde cela mais place le bouton « Nouvel entraînement » en haut, et ajoute le filtre, le tri et le total de la distance. |
| Records | Meilleurs résultats par catégorie | Même découpage que le wireframe (Records personnels, puis Records du club avec avatar, nom, date). Les tuiles sont 6 par section et passent à 3 colonnes dès 900 px. |
| Profil | Réglages (thème, design), import Concept2 | Le wireframe prévoit le nom, le club, « Détiens 3 records club », les entraînements récents avec « show more » et « log new workout ». Le site garde cela et ajoute les réglages (thème, design) et l'import Concept2. |
| Écran du club (TV) | Records et séances récentes en grand, rafraîchis seuls | Le wireframe grand format a Records du club et Entraînements récents. Le site y ajoute « Distance du mois » et « Classement du mois », et se rafraîchit seul. |

## Ce que j'ai ajouté

1. **Le design « Régate »** : le classement est une course, un couloir par rameur, un bateau dont la longueur suit le nombre de séances. *Pourquoi :* Arthur est compétitif, voir où il en est « sur l'eau » le motive plus qu'un tableau. *Où le voir :* Accueil et Records (design D, à choisir dans Profil > Réglages ; le design par défaut est Lac).
2. **L'import CSV du Logbook Concept2** avec aperçu et détection des doublons. *Pourquoi :* Arthur fait de l'ergomètre, ses séances sont déjà dans le Logbook, il ne veut pas tout ressaisir. *Où le voir :* Profil > « Importer depuis Concept2 ».
3. **L'écran du club (TV)** : records et dernières séances en grand format, mis à jour automatiquement. *Pourquoi :* le club veut voir les performances dans le local, sans ouvrir un téléphone. *Où le voir :* menu « Club TV ».

**Alternative écartée :** comparer directement deux rameurs côte à côte. Écartée parce que le brief précise qu'Arthur ne se compare pas aux autres rameurs en détail, seulement au classement du club.

## Micro-interactions

- **Bouton qui s'enfonce** au clic (réduction de 4 %). Il dit : « Ton clic est bien pris en compte. »
- **Coche verte qui se dessine** après l'enregistrement d'une séance. Il dit : « Ta séance est enregistrée. »
- **Squelettes qui brillent, puis fondu** pendant le chargement de la liste. Il dit : « Je charge tes séances, ça arrive. »

Toutes sont coupées avec `prefers-reduced-motion`.

## Sources des icônes

| Fichier | Source | Licence |
| --- | --- | --- |
| `icones/*.svg` (logo, liste, trophée, écran, ajouter, retour, profil) | Dessinées pour ce projet en SVG (traits simples), sans bibliothèque d'icônes | CC0 (libre d'usage) |
| `icones/favicon.svg` | Dessinée pour ce projet (vague et rame sur fond bleu) | CC0 (libre d'usage) |

Aucune image de photo : le site n'utilise que ces icônes et du texte.

## Journal IA

**1. Connexion avec de vrais profils**
- Prompt : « fais le site avec des vrais profils, il faut un login, je peux avoir accès à un serveur ».
- Résultat : un petit serveur Node (`server.js`) avec comptes, mots de passe hachés et connexion.
- Problème : après une erreur, le formulaire de connexion effaçait le nom tapé.
- Correction : le nom saisi est gardé dans la variable `saisie` (fonction `vueConnexion`, `js/app.js`).

**2. Un design non conventionnel**
- Prompt : « refais un design non conventionnel ».
- Résultat : le design « Régate » (couloirs, angles coupés, bateaux en `<progress>`).
- Problème : les barres suivaient la distance alors que le rang suit le nombre de séances, et le titre « ENTRAÎNEMENTS » dépassait de l'écran à 390 px.
- Correction : les barres suivent le nombre de séances, et le titre a une taille adaptée à l'écran (`design-d.css`).

**3. Import CSV et synchro Concept2**
- Prompt : « importer le CSV et la synchro automatique du Logbook Concept2 ».
- Résultat : import CSV avec aperçu, et synchro OAuth2 côté serveur.
- Problème : la synchro n'a été testée que contre un faux serveur ; les noms de routes sont écrits d'après la doc publique.
- Correction : limite écrite dans ce README, à revérifier avec une vraie clé Concept2.

## État du projet

| Élément | État |
| --- | --- |
| Données (`data.json`, 48 fiches, `fetch`) | fait |
| Liste, filtre, tri, détail, formulaire avec `#erreurs` | fait |
| Micro-interactions, responsive 390 px, icônes SVG | fait |
| Écran du club, records, profil | fait |
| Dossier de design (persona, brief, maquettes) | en cours |
| UX.md et TESTS.md | à remplir |
| Publication sur mediamatique.ch | fait (https://fcretegny.eleves.mediamatique.ch/RowingHQ/) |
| Dossier `release/` | à faire à la dernière séance |

---

## Pour les développeurs

**Deux façons de l'utiliser**

| Mode | Comment | Comptes |
| --- | --- | --- |
| **Serveur** (vrais profils) | `node server.js` puis http://localhost:8080 | mot de passe haché (scrypt), cookie HttpOnly, données dans `db.json` |
| **Démo** (hébergement statique) | les fichiers statiques suffisent | profil local sur l'appareil, mot de passe non vérifié (indiqué à l'écran) |

L'app cherche le serveur (`/api/health`) seulement sur le port 8080 ou avec `?api` dans l'adresse. Node 18+ suffit, aucune dépendance. Membres fictifs de démo : mot de passe `aviron2026` (ex. « Arthur Metzner »). Maximum 50 membres, tous inventés.

**Quatre designs** (Profil > Réglages > Design, ou `?design=a|b|c|d`) : A Apple (clair, doux), B Compétition, C Lac (calme, serif), D Régate. Le design par défaut est C Lac (`js/theme.js`).

**Concept2.** Import CSV : Logbook Concept2 > Export CSV, puis Profil > « Importer depuis Concept2 ». Synchro automatique (serveur seulement) avec `C2_CLIENT_ID`, `C2_CLIENT_SECRET`, `C2_REDIRECT` : elle a été testée contre un faux serveur, pas contre le vrai Logbook.

**Sécurité.** Mots de passe scrypt + sel, sessions aléatoires, cookie HttpOnly SameSite=Strict, 10 essais/min, validation côté serveur, CSP stricte, jetons Concept2 gardés côté serveur. Pas de vrais noms dans les données (l'écran TV est public).
