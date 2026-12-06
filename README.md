# M291 — Florian
Je m'appelle florian j'étudie la Médiamatique au CPNV je suis en 3ème année (2026-7) 
Mes passions sont l'aviron et la photo,

## Ce que je veux apprendre
- Une compétence d’interface
- Ce que je dois apprendre

## Mon projet (idée en une phrase)
jsp encore mais surement dans l'événementielle

## Comment me trouver
- Github : florianfcx
- instagram: floriancretegny

---

## Projet : AvironLog

**Persona :** Arthur Metzner, 15 ans, rameur très compétitif (indoor et sur l'eau). **Tâche principale (mobile) :** enregistrer un entraînement. **Écran du club :** `#tv`.

### Deux façons de l'utiliser
| Mode | Comment | Comptes |
|------|---------|---------|
| **Serveur** (vrais profils) | `node server.js` puis http://localhost:8080 | Vrais comptes : mot de passe haché (scrypt), cookie HttpOnly, données partagées dans `db.json` |
| **Démo** (GitHub Pages, sans serveur) | Pages publie les fichiers statiques | Profil local sur l'appareil, **mot de passe non vérifié** (indiqué à l'écran) |

L'app détecte seule le serveur (`/api/health`). Node 18+ suffit, **aucune dépendance**. Membres fictifs de démo : mot de passe `aviron2026` (ex. « Arthur Metzner »). Maximum 50 membres.

### Quatre designs
Choix dans Profil > Réglages > Design, ou avec `?design=a|b|c|d`.
- **D · Régate (défaut), non conventionnel :** la page est un plan d'eau balisé. Lignes de bouées entre les sections, angles coupés comme une étrave, et le classement est une vraie régate : un couloir par rameur, un bateau (`<progress>` natif à proue pointue) dont la longueur suit le nombre de séances. Pensé pour Arthur et lisible de loin sur la TV.
- **A · Apple** (clair, doux), **B · Compétition** (tableau de score), **C · Lac** (calme, serif, pour tout le club).

### Concept2
- **Import CSV** (marche aussi en mode démo) : Logbook Concept2 > Export CSV, puis Profil > « Importer depuis Concept2 ». Aperçu ligne par ligne, séances d'autres machines (BikeErg, SkiErg) ignorées, doublons repérés (même date, distance et durée, ou même `Log ID`).
- **Synchro automatique** (serveur seulement) : liaison OAuth2 avec le Logbook, puis bouton « Synchroniser » (on peut le relancer sans créer de doublons). Il faut une clé développeur Concept2, puis :
  `C2_CLIENT_ID=... C2_CLIENT_SECRET=... C2_REDIRECT=https://ton-site/api/concept2/callback node server.js`
- **Honnêteté :** la synchro a été testée contre un **faux serveur Concept2** écrit pour le test, pas contre le vrai Logbook (pas de clé ici). Les noms de routes et de champs de l'API sont écrits d'après la documentation publique : à revérifier avec ta clé. Si quelque chose diffère, tout est dans `server.js` (fonctions `synchroniserC2` et `jetonC2`).

### Modern Web Guidance (guides appliqués)
`<progress>` natif stylé pour la régate, transitions de vue avec focus replacé et `prefers-reduced-motion`, `<meta name="text-scale">` + tailles en `rem` (le texte suit la taille de police du système), `<dialog>` natif pour la suppression.

### Sécurité côté serveur
Mots de passe scrypt + sel, sessions aléatoires, cookie HttpOnly + SameSite=Strict, 10 essais/min, validation de chaque champ côté serveur, JSON seulement, corps limité, seules ses propres séances sont modifiables, CSP stricte, jetons Concept2 gardés côté serveur. **Vie privée :** la lecture des séances est publique (écran TV) : pas de vrais noms sans l'accord des membres. Pour un vrai déploiement : HTTPS et sauvegarde de `db.json`.

### Vérifications faites
- Parcours testé dans Chromium (mobile 390 px, TV 1920 px, clair/sombre) : connexion, mauvais mot de passe, inscription, ajout, modification, suppression, filtre, import CSV (aperçu, doublons), synchro Concept2 (faux serveur), mode démo.
- Audit maison : contraste AA calculé, cibles tactiles ≥ 44 px, noms accessibles, pas de défilement horizontal, aucune erreur console. Les chiffres de rang « creux » du design D sont décoratifs (`aria-hidden`).
- **Lighthouse non lancé ici : à faire par toi** (Chrome > F12 > Lighthouse > Mobile). Scores : `____`.

### Checklist du cours
- [x] HTML/CSS/JS vanilla, `fetch()`, 48 fiches, 4 états, tri **et filtre**, séances similaires, formulaire validé (`#erreurs`), micro-interactions + `prefers-reduced-motion`, responsive, icônes SVG
- [ ] Lighthouse · [ ] commits parlants

