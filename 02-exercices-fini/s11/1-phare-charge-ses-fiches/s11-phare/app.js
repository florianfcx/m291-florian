// Phare : la page qui affiche les lieux.
// Les 30 fiches sont dans data.json. Cette semaine, vous les faites venir avec fetch.

const conteneur = document.getElementById("liste-cartes");
const zoneEtat = document.getElementById("etat");

// La pile de toutes les fiches. Elle est vide tant que data.json n'est pas arrivé.
let tousLesLieux = [];

// Montre une carte par fiche de la liste qu'on lui donne.
// Elle efface d'abord les cartes déjà affichées.
function afficherLieux(liste) {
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

// ----- Votre code de la semaine 11 commence ici -----

// Étape 1: Demander data.json avec fetch
fetch("data.json")
  .then(function (reponse) {
    // Vérifier le code de statut
    console.log("Code réponse:", reponse.status);
    
    if (reponse.status !== 200) {
      zoneEtat.textContent = "Erreur: impossible de charger data.json (code " + reponse.status + ")";
      return;
    }
    
    // La réponse va dans la variable tousLesLieux
    // Pour l'instant, on affiche juste ce qu'on reçoit
    console.log("Données brutes:", reponse.text());
    
    // On attend qu'on modifie ce code plus tard pour parser le JSON
  })
  .catch(function (erreur) {
    zoneEtat.textContent = "Erreur: " + erreur.message;
  });