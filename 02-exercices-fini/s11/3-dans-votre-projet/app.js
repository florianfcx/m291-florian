// AvironLog : chargement des sessions depuis data.json
// Gestion complète des 4 états : vide, chargement, erreur, affichage

const conteneur = document.getElementById("liste-cartes");
const zoneEtat = document.getElementById("etat");

// La pile de toutes les fiches. Elle est vide tant que data.json n'est pas arrivé.
let tousLesSessions = [];

// Traduction des étiquettes Phare → AvironLog
const etiquettes = {
  "nom": "titre",
  "quartier": "lieu",
  "ouvert": "etat",
  "bruit": "com fort",
  "resume": "notes"
};

// Montre une carte par fiche de la liste qu'on lui donne.
function afficherSession(session) {
  const carte = document.createElement("article");
  carte.className = "carte";

  // Type de session
  const type = document.createElement("p");
  type.className = "type";
  type.textContent = session.type || "Entraînement";
  carte.prepend(type);

  // En-tête : titre + date
  const entete = document.createElement("div");
  entete.className = "entete";
  
  const titre = document.createElement("h2");
  titre.textContent = session.titre;
  titre.id = "carte-titre-" + session.id;
  
  const date = document.createElement("p");
  date.className = "date";
  date.textContent = session.date;
  
  entete.append(titre, date);
  carte.prepend(entete);

  // Détails
  const details = document.createElement("div");
  details.className = "details";

  // Durée
  const duree = document.createElement("p");
  duree.className = "duree";
  duree.textContent = session.duree + " min";
  details.append(duree);

  // Distance
  const distance = document.createElement("p");
  distance.className = "distance";
  distance.textContent = session.distance + " m";
  details.append(distance);

  // Stroke Rate (SRM)
  const strokeRate = document.createElement("p");
  strokeRate.className = "stroke-rate";
  strokeRate.textContent = (session.strokeRate || 0) + " br/min";
  details.append(strokeRate);

  // Split
  const split = document.createElement("p");
  split.className = "split";
  split.textContent = session.split ? session.split + " min/km" : "—";
  details.append(split);

  // Localisation / parcours
  if (session.parcours) {
    const parcours = document.createElement("p");
    parcours.className = "parcours";
    parcours.textContent = session.parcours;
    details.append(parcours);
  }

  // Commentaires
  if (session.notes && session.notes.trim()) {
    const notesEl = document.createElement("p");
    notesEl.className = "notes";
    notesEl.textContent = session.notes;
    details.append(notesEl);
  }

  // Type indoor/outdoor
  const typeEl = document.createElement("p");
  typeEl.className = "type-session";
  typeEl.textContent = (session.type === "indoor" ? "Indoor" : "Outdoor") + " ";
  details.prepend(typeEl);

  // État (ouvert/fermé pour comparaison club)
  const state = document.createElement("span");
  state.className = "etat-club";
  state.textContent = "●";
  details.append(state);

  carte.append(details);

  return carte;
}

// ----- Votre code de la semaine 11 commence ici -----

// ÉTAT 1 : Message de chargement initial
zoneEtat.textContent = "Chargement des sessions...";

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
    // ÉTAT 4 : Fichier reçu - vérifier si c'est une pile valide
    // On suppose que c'est une pile [ { ... }, { ... } ]
    
    // ÉTAT 5 : Liste vide après chargement
    if (donnees && Array.isArray(donnees) && donnees.length === 0) {
      zoneEtat.textContent = "Aucune session pour le moment.";
      return;
    }
    
    // Filtrer si c'est une fiche seule { ... } au lieu d'une pile [ { ... } ]
    if (donnees && !Array.isArray(donnees)) {
      donnees = [donnees];
    }
    
    // Stocker la pile de sessions
    tousLesSessions = donnees;
    
    // Affichage des sessions
    afficherSessions(tousLesSessions);
  })
  .catch(function (erreur) {
    // ÉTAT 3 : Erreur - fichier cassé ou autre erreur
    console.error("Erreur lors du chargement:", erreur);
    
    // Message personnalisé pour l'utilisateur
    if (erreur.message.includes("code 404")) {
      zoneEtat.textContent = "Le fichier des sessions n'est pas disponible. Vérifiez votre connexion et essayez de nouveau.";
    } else if (erreur.message.includes("code 500")) {
      zoneEtat.textContent = "Le fichier est en cours de modification, revenez dans quelques minutes.";
    } else if (erreur.message.includes("virgule en trop") || erreur.message.includes("JSON")) {
      zoneEtat.textContent = "Données temporairement indisponibles, veuillez rafraîchir la page.";
    } else {
      zoneEtat.textContent = "Une erreur est survenue. Rechargez la page dans un moment.";
    }
  });

// Affiche plusieurs sessions avec leurs cartes
function afficherSessions(liste) {
  conteneur.textContent = "";

  if (liste && liste.length > 0) {
    for (const session of liste) {
      // Adapter la fiche à nos cartes d'AvironLog
      const sessionAdaptee = {
        id: session.id || Date.now(),
        titre: session.nom,
        date: session.date || "Inconnu",
        type: session.type,
        duree: session.duree || 0,
        distance: session.distance || 0,
        strokeRate: session.strokeRate,
        split: session.split,
        parcours: session.parcours,
        notes: session.resume || session.notes,
        club: session.club || "Club AvironLog",
        record: session.record
      };
      
      const carte = afficherSession(sessionAdaptee);
      conteneur.append(carte);
    }
    
    // ÉTAT 5 : Message de succès
    zoneEtat.textContent = "Sessions chargées avec succès ! (" + liste.length + " sessions)";
  } else {
    zoneEtat.textContent = "Aucune session pour le moment.";
  }
}