// Phare : gestion complète des états de chargement
// Les 30 fiches sont dans data.json.
// Gestion des 4 états : vide, chargement, erreur, affichage.

const conteneur = document.getElementById("liste-cartes");
const zoneEtat = document.getElementById("etat");

// La pile de toutes les fiches. Elle est vide tant que data.json n'est pas arrivé.
let tousLesLieux = [];

// Montre une carte par fiche de la liste qu'on lui donne.
function afficherLieux(liste) {
  conteneur.textContent = "";

  if (liste && liste.length > 0) {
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
}

// ----- Votre code de la semaine 11 commence ici -----

// ÉTAT 1 : Message de chargement initial
zoneEtat.textContent = "Chargement des lieux...";

// Étape 1: Demander data.json avec fetch
fetch("data.json")
  .then(function (reponse) {
    // ÉTAT 2 : Vérifier si le fichier existe (code 404)
    if (!reponse.ok) {
      // ÉTAT 3 : Erreur - fichier introuvable
      throw new Error("Fichier introuvable : code " + reponse.status);
    }
    
    // La réponse va dans la variable donnees (pile de fiches)
    return reponse.json();
  })
  .then(function (donnees) {
    // ÉTAT 4 : Fichier reçu - vérifier s'il est valide
    // Stocker les données brutes
    const donneesBrutes = donnees;
    
    // Stocker la pile de fiches validées
    tousLesLieux = donnees;
    
    // ÉTAT 5 : Liste vide après chargement
    if (tousLesLieux.length === 0) {
      zoneEtat.textContent = "Aucun lieu pour le moment.";
      return;
    }
    
    // ÉTAT 5 : Liste vide après chargement (alternative)
    // zoneEtat.textContent = "Aucun lieu pour le moment.";
    // return;
    
    // Affichage des fiches
    afficherLieux(tousLesLieux);
  })
  .catch(function (erreur) {
    // ÉTAT 3 : Erreur - fichier cassé ou autre erreur
    console.error("Erreur lors du chargement:", erreur);
    
    // Message personnalisé pour l'utilisateur
    if (erreur.message.includes("code 404")) {
      zoneEtat.textContent = "Le fichier des lieux n'est pas disponible. Vérifiez la connexion.";
    } else if (erreur.message.includes("code 500")) {
      zoneEtat.textContent = "Le fichier est en cours de modification, revenez plus tard.";
    } else if (erreur.message.includes("virgule en trop")) {
      zoneEtat.textContent = "Données temporairement indisponibles, réessayez.";
    } else {
      zoneEtat.textContent = "Une erreur est survenue. Rechargez la page.";
    }
  });

// ÉTAT 5 : Message final après chargement réussi
// (affiché automatiquement par afficherLieux)
// Si tout se passe bien, zoneEtat reste vide ou contient le dernier message