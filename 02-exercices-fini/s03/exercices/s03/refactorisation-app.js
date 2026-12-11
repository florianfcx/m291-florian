// S03-AV2 — Refactorisation vers un patron simple : État (state) / Rendu (render) / Événements (handlers).
// Exemple : un petit panier avec calcul du prix. Avant : DOM, calcul et écouteurs mélangés.
// Après : ci-dessous. HTML attendu :
//   <ul id="liste"></ul> <p id="total"></p>
//   <button id="ajouter-cafe">Café 4.50</button> <button id="ajouter-croissant">Croissant 2.20</button>
//   <button id="vider">Vider</button>

// ---------- 1. ÉTAT : la seule source de vérité ----------
const state = {
  lignes: [],          // { nom: string, prixCentimes: number }
  tvaPourcent: 8.1,
};

// ---------- 2. LOGIQUE PURE : aucun accès au DOM ----------
function totalCentimes(lignes) {
  return lignes.reduce((somme, ligne) => somme + ligne.prixCentimes, 0);
}

function formaterFrancs(centimes) {
  return (centimes / 100).toFixed(2) + " CHF";
}

// ---------- 3. RENDU : fabrique l'interface à partir de l'état ----------
function render() {
  const liste = document.getElementById("liste");
  const total = document.getElementById("total");

  liste.textContent = "";
  for (const ligne of state.lignes) {
    const item = document.createElement("li");
    item.textContent = ligne.nom + " : " + formaterFrancs(ligne.prixCentimes);
    liste.append(item);
  }

  total.textContent = state.lignes.length === 0
    ? "Le panier est vide."
    : "Total : " + formaterFrancs(totalCentimes(state.lignes));
}

// ---------- 4. ÉVÉNEMENTS : chaque geste modifie l'état, puis rappelle render() ----------
function ajouterLigne(nom, prixCentimes) {
  state.lignes.push({ nom: nom, prixCentimes: prixCentimes });
  render();
}

function viderPanier() {
  state.lignes = [];
  render();
}

function surClicAjouterCafe() { ajouterLigne("Café", 450); }
function surClicAjouterCroissant() { ajouterLigne("Croissant", 220); }
function surClicVider() { viderPanier(); }

function brancherEvenements() {
  document.getElementById("ajouter-cafe").addEventListener("click", surClicAjouterCafe);
  document.getElementById("ajouter-croissant").addEventListener("click", surClicAjouterCroissant);
  document.getElementById("vider").addEventListener("click", surClicVider);
}

// ---------- 5. DÉMARRAGE ----------
brancherEvenements();
render();
