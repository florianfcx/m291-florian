// AvironLog : intégration recherche + formulaire
// Version du sprint 2 - avec les ajouts de la semaine 12

// Données initiales (sessions depuis data.json)
const tousLesSessions = [];

// ================================
// PARTIE 1 : CHAMP DE RECHERCHE
// ================================

// Étiquettes à rechercher (à adapter selon vos fiches)
const etiquettesRecherche = ["titre", "type"];

// Fonction de filtrage des sessions
function filtrerSessions(texte, filtresActifs) {
  const recherche = texte.toLowerCase().trim();
  
  // Filtrer selon les étiquettes choisies
  const resultats = tousLesSessions.filter(function (session) {
    // Texte dans les étiquettes choisies
    const texteOk = etiquettesRecherche.some(function (etiquette) {
      const valeur = session[etiquette];
      return valeur && valeur.toString().toLowerCase().includes(recherche);
    });
    
    // Conditions du bouton (ex: onlyIndoor = true pour montrer que seul indoor)
    const indoorOk = filtresActifs.onlyIndoor === false || session.type === "indoor";
    const outdoorOk = filtresActifs.onlyOutdoor === false || session.type === "outdoor";
    
    // Les deux doivent passer
    return texteOk && (indoorOk || outdoorOk);
  });
  
  return resultats;
}

// Écouteur de recherche
const champRecherche = document.getElementById("recherche");

champRecherche.addEventListener("input", function () {
  // Log pour debug
  console.log("Recherche:", champRecherche.value);
  
  // Appliquer tous les filtres (recherche + boutons)
  appliquerFiltres();
});

// ================================
// PARTIE 2 : FORMULAIRE AJOUT SESSION
// ================================

const formulaire = document.getElementById("ajouter-session");
const zoneErreurs = document.getElementById("erreurs");

// État des filtres (pour les boutons)
const filtresActifs = {
  onlyIndoor: false,
  onlyOutdoor: false
};

// Écouteur de recherche
formulaire.addEventListener("submit", function (event) {
  // Empêcher le rechargement de page
  event.preventDefault();
  
  // Récupérer les données du formulaire
  const donnees = new FormData(formulaire);
  
  const duree = donnees.get("duree");
  const distance = donnees.get("distance");
  const type = donnees.get("type");
  const strokeRate = donnees.get("strokeRate");
  const split = donnees.get("split");
  
  // Validation des champs (les deux règles min)
  const erreurs = [];
  
  if (duree === "" || duree.length < 3) {
    erreurs.push("La durée doit avoir au moins 3 caractères.");
  }
  
  if (distance === "" || isNaN(distance)) {
    erreurs.push("La distance doit être un nombre.");
  }
  
  // Afficher les erreurs
  if (erreurs.length > 0) {
    zoneErreurs.textContent = "Erreur(s) :\n" + erreurs.join("\n");
    return; // Arrêter, pas d'ajout
  }
  
  // Créer la nouvelle session
  const id = Date.now();
  const now = new Date();
  const dateStr = now.toLocaleDateString("fr-FR") + " à " + now.toLocaleTimeString("fr-FR", {hour: "2-digit", minute: "2-digit"});
  
  const nouveau = {
    id: id,
    titre: "Session ajoutée – " + new Date().toLocaleDateString("fr-FR", {day: "2-digit", month: "2-digit"}),
    type: type,
    duree: duree,
    distance: distance,
    strokeRate: strokeRate || "",
    split: split || "",
    lieu: "", // le formulaire n'a pas de champ lieu : reste vide pour une session ajoutée
    weather: "", // pas de champ météo non plus
    notes: "", // pas de champ notes non plus
    date: dateStr
  };
  
  // Ajouter en tête de liste
  tousLesSessions.unshift(nouveau);
  
  zoneErreurs.textContent = "Session ajoutée avec succès !\nID: " + id;
  
  // Remettre à jour l'affichage
  afficherSessions(tousLesSessions);
  
  // Vider le formulaire
  formulaire.reset();
  
  // Reset des filtres
  filtresActifs.onlyIndoor = false;
  filtresActifs.onlyOutdoor = false;
  applyFiltreBoutons();
});

// Écouteur pour le bouton "Seulement Indoor"
const boutonIndoor = document.getElementById("btn-indoor");
boutonIndoor.addEventListener("click", function () {
  filtresActifs.onlyIndoor = !filtresActifs.onlyIndoor;
  applyFiltreBoutons();
});

// Écouteur pour le bouton "Seulement Outdoor"
const boutonOutdoor = document.getElementById("btn-outdoor");
boutonOutdoor.addEventListener("click", function () {
  filtresActifs.onlyOutdoor = !filtresActifs.onlyOutdoor;
  applyFiltreBoutons();
});

// Appliquer les boutons
function applyFiltreBoutons() {
  boutonIndoor.setAttribute("aria-pressed", filtresActifs.onlyIndoor);
  boutonOutdoor.setAttribute("aria-pressed", filtresActifs.onlyOutdoor);
}

// ================================
// PARTIE 3 : AFFICHAGE DES SESSIONS
// ================================

// Appliquer tous les filtres
function appliquerFiltres() {
  const resultats = filtrerSessions(champRecherche.value, filtresActifs);
  
  afficherSessions(resultats);
}

// Affiche une liste de sessions
function afficherSessions(liste) {
  const conteneur = document.getElementById("liste-cartes");
  
  conteneur.innerHTML = ""; // Réinitialiser
  conteneur.appendChild(enteteSection());
  
  if (liste && liste.length > 0) {
    for (const session of liste) {
      const carte = afficherCarte(session);
      conteneur.appendChild(carte);
    }
    
    // Message si résultats
    const elAucunResultat = document.getElementById("aucun-resultat");
    if (elAucunResultat) {
      elAucunResultat.style.display = liste.length === 0 ? "" : "none";
    }
  } else {
    // Message de recherche vide
    const elAucunResultat = document.getElementById("aucun-resultat");
    if (elAucunResultat) {
      elAucunResultat.style.display = "block";
    }
    
    const elRechercheVide = document.getElementById("recherche-vide");
    if (elRechercheVide) {
      elRechercheVide.style.display = "block";
    }
  }
}

// ================================
// PARTIE 4 : MESSAGES
// ================================

// Header section
function enteteSection() {
  const section = document.createElement("section");
  section.className = "entete";
  
  const titre = document.createElement("h2");
  titre.textContent = "Sessions récentes";
  
  const paragraphe = document.createElement("p");
  paragraphe.className = "infos";
  paragraphe.textContent = "Dernières sessions enregistrées.";
  
  section.append(titre, paragraphe);
  return section;
}

// Carte individuelle
function afficherCarte(session) {
  const carte = document.createElement("article");
  carte.className = "carte";
  carte.setAttribute("data-id", session.id);
  
  // En-tête
  const entete = document.createElement("div");
  entete.className = "entete-cartes";
  
  const titre = document.createElement("h3");
  titre.textContent = session.titre;
  titre.id = "titre-" + session.id;
  
  const date = document.createElement("p");
  date.className = "date";
  date.textContent = session.date;
  
  entete.append(titre, date);
  carte.append(entete);
  
  // Détails
  const details = document.createElement("div");
  details.className = "details";
  
  // Type
  const typeEl = document.createElement("p");
  typeEl.className = "type";
  typeEl.textContent = session.type === "indoor" ? "Indoor" : "Outdoor";
  details.append(typeEl);
  
  // Durée
  const dureeEl = document.createElement("p");
  dureeEl.className = "duree";
  dureeEl.textContent = session.duree + " min";
  details.append(dureeEl);
  
  // Distance
  const distanceEl = document.createElement("p");
  distanceEl.className = "distance";
  distanceEl.textContent = session.distance + " m";
  details.append(distanceEl);
  
  // SPM
  if (session.strokeRate) {
    const spm = document.createElement("p");
    spm.className = "spm";
    spm.textContent = session.strokeRate + " br/min";
    details.append(spm);
  }
  
  // Split
  if (session.split) {
    const splitEl = document.createElement("p");
    splitEl.className = "split";
    splitEl.textContent = session.split + " min/km";
    details.append(splitEl);
  }
  
  // Lieu (si présent)
  if (session.lieu) {
    const lieuEl = document.createElement("p");
    lieuEl.className = "lieu";
    lieuEl.textContent = "📍 " + session.lieu;
    details.append(lieuEl);
  }
  
  carte.append(details);
  
  return carte;
}

// ================================
// PARTIE 5 : AFFICHAGE INITIAL
// ================================

// Charger data.json et afficher les sessions
async function initApp() {
  try {
    // Message de chargement
    const elChargement = document.getElementById("etat");
    if (elChargement) {
      elChargement.textContent = "Chargement des sessions...";
    }
    
    // Fetch des données
    const response = await fetch("data.json");
    
    if (!response.ok) {
      throw new Error("Fichier introuvable : code " + response.status);
    }
    
    const donnees = await response.json();
    
    // Vérifier que c'est une pile
    if (Array.isArray(donnees)) {
      tousLesSessions = donnees;
    } else {
      // Si c'est une fiche seule, mettre dans une pile
      tousLesSessions = [donnees];
    }
    
    // Affichage
    afficherSessions(tousLesSessions);
    
    // Message success
    const elEtat = document.getElementById("etat");
    if (elEtat) {
      elEtat.textContent = "Sessions chargées : " + tousLesSessions.length + " sessions au total.";
    }
    
  } catch (erreur) {
    // Gestion des erreurs
    const elEtat = document.getElementById("etat");
    if (erreur.message.includes("404")) {
      elEtat.textContent = "Le fichier des sessions n'est pas disponible. Vérifiez la connexion.";
    } else if (erreur.message.includes("500")) {
      elEtat.textContent = "Le fichier est en cours de modification, revenez plus tard.";
    } else {
      elEtat.textContent = "Une erreur est survenue. Rechargez la page.";
    }
    
    console.error("Erreur init:", erreur);
  }
}

// Démarrer l'app
window.addEventListener("DOMContentLoaded", initApp);