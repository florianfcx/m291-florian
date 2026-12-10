// Phare : formulaire de proposition de lieu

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

    const resume = document.createElement("p");
    resume.className = "resume";
    resume.textContent = lieu.resume || "Non spécifié";

    carte.append(titre, quartier, etat, bruit, resume);
    conteneur.append(carte);
  }
}

// ----- Votre code de la semaine 12 commence ici -----

// Étape 1: Initialisation
const formulaire = document.getElementById("proposer");
const zoneErreurs = document.getElementById("erreurs");

// Étape 2: Écouteur submit avec preventDefault
formulaire.addEventListener("submit", function (event) {
  // Empêcher le comportement par défaut (rechargement de page)
  event.preventDefault();
  
  console.log("Envoi du formulaire intercepté, la page reste.");
});

// Étape 3: Récupérer les valeurs des champs avec FormData
const recueillirDonnees = function (event) {
  const donnees = new FormData(formulaire);
  
  const nom = donnees.get("nom");
  const quartier = donnees.get("quartier");
  
  // Ajouter validation
  const erreurs = [];
  
  // Règle 1: Le nom doit avoir au moins 2 caractères
  if (nom.length < 2) {
    erreurs.push("Le nom doit avoir au moins 2 caractères.");
  }
  
  // Règle 2: Le quartier doit être rempli
  if (quartier.length < 1) {
    erreurs.push("Indiquez le quartier.");
  }
  
  // Afficher les erreurs
  if (erreurs.length > 0) {
    zoneErreurs.textContent = "Erreur(s) :\n" + erreurs.join("\n");
    return; // Arrêter ici, pas d'ajout
  }
  
  // zoneErreurs.textContent = "";
};

// Étape 4: Ajouter la nouvelle fiche à la liste
const ajouterLieu = function (event) {
  // Valider d'abord
  const nom = donnees.get("nom");
  const quartier = donnees.get("quartier");
  
  if (nom.length >= 2 && quartier.length >= 1) {
    // Créer la nouvelle fiche avec les valeurs saisies
    const nouveauLieu = {
      id: Date.now(), // ID unique basé sur l'heure
      nom: nom,
      quartier: quartier,
      ouvert: true, // par défaut ouvert
      bruit: 3, // par défaut
      resume: "Proposé par un visiteur, à vérifier.",
      horaire: "À confirmer"
    };
    
    // Ajouter en tête de liste (plus visible)
    tousLesLieux.unshift(nouveauLieu);
    
    // Remettre à jour l'affichage
    afficherLieux(tousLesLieux);
    
    // Vider les champs du formulaire
    formulaire.reset();
    zoneErreurs.textContent = "Lieu ajouté avec succès !";
  } else {
    zoneErreurs.textContent = "Veuillez corriger les erreurs.";
  }
};

// Étape 5: Combiner validation et ajout
formulaire.addEventListener("submit", recueillirDonnees, false);
formulaire.addEventListener("submit", ajouterLieu, false);

// Étape 6: Affichage initial
window.addEventListener("DOMContentLoaded", function () {
  afficherLieux(tousLesLieux);
  zoneErreurs.textContent = "";
});