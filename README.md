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

Projet ICT 291 (M291). **Persona :** Arthur Metzner, 15 ans, rameur très compétitif (indoor et sur l'eau).
**Tâche principale (mobile) :** enregistrer un entraînement. **Écran du club :** `#tv`.

## Deux façons de l'utiliser
| Mode | Comment | Comptes |
|------|---------|---------|
| **Serveur** (vrais profils) | `node server.js` puis http://localhost:8080 | Vrais comptes : mot de passe haché (scrypt), cookie HttpOnly, données partagées dans `db.json` |
| **Démo** (GitHub Pages, sans serveur) | Pages publie les fichiers statiques | Profil local sur l'appareil, **mot de passe non vérifié** (indiqué dans l'écran de connexion) |

L'app détecte seule le serveur (`/api/health`). Le dossier doit rester à la racine du dépôt : `index.html`, `style.css`, `js/`, `data.json`.
Node 18+ suffit, **aucune dépendance** (`npm install` inutile).

Membres de démonstration (fictifs, dans `data.json`) : mot de passe `aviron2026`, par ex. « Arthur Metzner ». Maximum 50 membres.

## Trois designs
A « Apple » (défaut), B « Compétition » (tableau de score, pour Arthur), C « Lac » (calme, pour tout le club). Choix dans Profil > Réglages > Design, ou `?design=b`.

## Écrans (selon les wireframes)
Connexion · Accueil (podium « Le meilleur du club », nouveaux records, entraînements récents) · Entraînements (avec « Modifier ») · Records (personnels / club) · Profil (bandeau « Détient N records », réglages, apparence auto/clair/sombre) · Formulaire unique indoor/outdoor · Détail · Écran TV (rafraîchi toutes les 30 s).

## Sécurité côté serveur
Mots de passe scrypt + sel, sessions aléatoires (hash en base), cookie HttpOnly + SameSite=Strict, limite de 10 essais/min, validation de chaque champ côté serveur, JSON seulement, corps limité à 20 Ko, seuls ses propres entraînements sont modifiables, CSP stricte. **Vie privée :** la lecture des séances est publique (écran TV du club), n'utilise donc pas de vrais noms sans l'accord des membres. Pour un vrai déploiement : HTTPS et sauvegarde de `db.json`.

## Vérifications faites
- Parcours testé dans Chromium (mobile 390 px, TV 1920 px, clair/sombre) : connexion, mauvais mot de passe, inscription, ajout, modification, suppression, états vide/erreur, mode démo.
- Audit maison : contraste AA calculé sur tous les textes (hors fond dégradé du podium, calculé à la main : ≥ 5:1), cibles tactiles ≥ 44 px, noms accessibles, `lang`, `main`, un `h1` par page, pas de défilement horizontal, aucune erreur console.
- **Lighthouse n'a pas pu être lancé ici (pas de réseau). À faire par toi :** Chrome > F12 > Lighthouse > Mobile > Accessibilité + Bonnes pratiques + Performance, sur la page servie (`node server.js`), puis note les scores ici : `____`.

## Checklist du cours
- [x] HTML/CSS/JS vanilla, `fetch()`, 4 états (squelette, succès, vide, erreur), tri, séances similaires, formulaire validé (`#erreurs`, pas d'`alert()`), micro-interactions + `prefers-reduced-motion`, responsive, icônes SVG
- [ ] Lighthouse (voir ci-dessus) · [ ] commits parlants (règle des 3 V) · [ ] Journal IA ci-dessous

## Journal IA
*À remplir honnêtement : 3 prompts réellement utilisés et les corrections faites à la main.*

| # | Prompt | Ce que l'IA a produit | Ce que j'ai corrigé à la main |
|---|--------|----------------------|-------------------------------|
| 1 | | | |
| 2 | | | |
| 3 | | | |
