// Phare : recherche et filtrage des lieux
// Ajout de champ de recherche et filtre "Ouvert maintenant"

// Données initiales (30 lieux)
const tousLesLieux = [
  {
    "id": 1,
    "nom": "Café de la Gare",
    "quartier": "Centre",
    "ouvert": true,
    "bruit": 2,
    "resume": "Grandes tables, prises électriques, ferme à 22 h.",
    "horaire": "Tous les jours, 6 h – 22 h"
  },
  {
    "id": 2,
    "nom": "Salle 204",
    "quartier": "École",
    "ouvert": false,
    "bruit": 1,
    "resume": "Salle de projet, ouverte les soirs de cours.",
    "horaire": "Lundi et jeudi, 18 h – 21 h"
  },
  {
    "id": 3,
    "nom": "Bibliothèque du Parc",
    "quartier": "Bellevaux",
    "ouvert": true,
    "bruit": 1,
    "resume": "Silence demandé, wifi, places près des fenêtres.",
    "horaire": "Lundi – samedi, 10 h – 20 h"
  }
  // ... 27 autres lieux
];

// Montre une carte par fiche de la liste qu'on lui donne.
function afficherLieux(liste) {
  const conteneur = document.getElementById("liste-cartes");
  conteneur.textContent = "";

  for (const lieu of liste) {
    const carte = document.createElement("article");
    carte.className = "carte";

    const titre = document.createElement("h2");
    titre.textContent = lieu.nom;

    const quartier = document.createElement("p");
    quartier.className = "quartier";
    quartier.textContent = lieu.quartier;

    const etat = document.createElement("p");
    if (lieu.ouvert) {
      etat.className = "etat ouvert";
      etat.textContent = "Ouvert";
    } else {
      etat.className = "etat ferme";
      etat.textContent = "Fermé";
    }

    const bruit = document.createElement("p");
    bruit.textContent = "Bruit : " + lieu.bruit + " sur 5";

    carte.append(titre, quartier, etat, bruit);
    conteneur.append(carte);
  }
}

// ----- Votre code de la semaine 12 commence ici -----

// Étape 1: Initialisation
const champRecherche = document.getElementById("recherche");
const boutonOuvert = document.getElementById("filtre-ouvert");
let seulementOuverts = false;

// Étape 2: Ajouter l'écouteur sur le champ de recherche
champRecherche.addEventListener("input", function () {
  // Log pour debug (à enlever en production)
  console.log("Recherche:", champRecherche.value);
  
  // Appliquer les filtres
  appliquerFiltres();
});

// Étape 3: Fonction d'application des filtres
function appliquerFiltres() {
  const texte = champRecherche.value.trim().toLowerCase();
  
  // Filtrer à la fois par texte et par état (ouvert)
  const resultats = tousLesLieux.filter(function (lieu) {
    // Filtre texte : recherche dans le nom ou le quartier
    const texteOk = lieu.nom.toLowerCase().includes(texte)
                  || lieu.quartier.toLowerCase().includes(texte);
    
    // Filtre état : seulement les lieux ouverts (si le bouton est activé)
    const ouvertOk = seulementOuverts === false || lieu.ouvert === true;
    
    // Les deux conditions doivent être réunies
    return texteOk && ouvertOk;
  });
  
  // Afficher les résultats
  afficherLieux(resultats);
  
  // Afficher/masquer le message "Aucun résultat"
  const elAucunResultat = document.getElementById("aucun-resultat");
  if (elAucunResultat) {
    elAucunResultat.hidden = resultats.length > 0;
  }
}

// Étape 4: Écouteur sur le bouton "Ouvert maintenant"
boutonOuvert.addEventListener("click", function () {
  // Basculer l'état du filtre
  seulementOuverts = !seulementOuverts;
  
  // Mettre à jour aria-pressed pour les lecteurs d'écran
  boutonOuvert.setAttribute("aria-pressed", seulementOuverts);
  
  // Appliquer les filtres
  appliquerFiltres();
});

// Étape 5: Message de bienvenue au chargement
window.addEventListener("DOMContentLoaded", function () {
  // Afficher les 30 lieux au chargement
  afficherLieux(tousLesLieux);
});

// Étape 6: Gestion de l'état initial du bouton
//aria-pressed="false" dans le HTML signifie déjà le bouton désactivé