# Rapport d'audit — dépôt du festival de théâtre d'Yverdon (e1-11)

> Brouillon préparé avec l'aide de l'IA (Claude). À relire, comprendre et reformuler avec tes mots avant l'entretien. Voir « Journal IA » du README.

## Volet A — Historique Git (règle des 3 V : Verbe, Visible, Vrai)

Un bon message commence par un **verbe** à l'impératif (Ajoute, Corrige, Harmonise), dit ce qui est **visible** pour la personne qui lit l'historique, et reste **vrai** : il décrit ce que le commit change réellement.

| # | Message trouvé | Problème | Réécriture (3 V) |
|---|---|---|---|
| 1 | `modif css` | Pas de verbe, ne dit pas quoi ni où | `Harmonise les couleurs et les espacements de la feuille de style` |
| 2 | `ça marche enfin` | Raconte une émotion, pas un changement | `Corrige l'envoi du formulaire d'inscription` |
| 3 | `ajout bouton` | Pas de verbe conjugué, bouton non précisé | `Ajoute le bouton « Acheter » sur la fiche du spectacle` |
| 4 | `wiiip` | Aucune information | `Ajoute le brouillon de la page Programme` |
| 5 | `version finale vendredi` | Une date n'est pas un changement, et « finale » est rarement vrai | `Corrige les textes et les liens de la page d'accueil avant publication` |

Remarque : sans voir le contenu réel de chaque commit (le diff), une réécriture reste une hypothèse. Le critère « Vrai » ne peut être vérifié qu'en ouvrant le commit.

## Volet B — Refactorisation sémantique

Problèmes de l'extrait d'origine : uniquement des `<div>` (aucun repère pour un lecteur d'écran), des liens faits avec `onclick="location.href=…"` sur des `<div>` (pas atteignables au clavier, pas de lien ouvrable dans un nouvel onglet), pas de titre `<h1>`.

```html
<header>
  <p class="logo">Festival Yverdon</p>
  <nav aria-label="Navigation principale">
    <a href="index.html">Accueil</a>
    <a href="programme.html">Programme</a>
  </nav>
</header>
<main>
  <h1>Programme 2026</h1>
  <article>
    <h2>Roméo et Juliette</h2>
    <p>Représentation exceptionnelle au Château.</p>
  </article>
</main>
```

Choix : `<header>` + `<nav>` + `<a>` pour le menu, un seul `<h1>` dans `<main>`, `<h2>` pour chaque spectacle dans un `<article>` (contenu autonome), aucun gestionnaire de clic JavaScript.

À faire avant le rendu : coller ce HTML dans une page complète (`<!DOCTYPE html>`, `<html lang="fr">`, `<title>`) et passer le validateur W3C (https://validator.w3.org/#validate_by_input) pour confirmer « zéro avertissement ».

## Volet C — Diagnostic du formulaire

Un `<button type="submit">` dans un `<form>` envoie le formulaire dès qu'on clique ou qu'on appuie sur Entrée ; sans script, le navigateur recharge la page en suivant son comportement par défaut, et la saisie disparaît. En écoutant l'événement `submit` et en appelant `event.preventDefault()`, on annule ce comportement par défaut : la page reste en place. L'interface garde alors son état (les champs remplis) et le script peut afficher les erreurs dans la page.
