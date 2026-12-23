/* AvironLog – interface (JavaScript vanilla). Données via js/api.js.
   Flux : api -> mémoire (etat) -> cartes DOM -> écran. */
"use strict";

const NIVEAUX = ["Débutant", "Intermédiaire", "Avancé"];
const TYPES = ["Endurance", "Sprint", "Intervalles", "Récupération"];
const BATEAUX = ["Skiff", "Double", "Quatre", "Huit"];
const METEOS = ["Soleil", "Nuageux", "Pluie", "Vent faible", "Vent fort"];
const REFRESH_MS = 30000;
const CLE_THEME = "avironlog-theme";
const etat = { user: null, seances: [], tri: "recent", filtre: "tous", voirPlus: false, voirPlusAccueil: false, mode: "demo", categorie: "indoor", majTv: null };
let minuteurTv = null;

/* ---------- Utilitaires DOM ---------- */
const SVGNS = "http://www.w3.org/2000/svg";
function el(tag, attrs, ...enfants) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === false || v == null) continue;
    if (k === "class") n.className = v;
    else if (k === "text") n.textContent = v;
    else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v === true ? "" : v);
  }
  for (const e of enfants.flat()) if (e != null && e !== false) n.append(e.nodeType ? e : document.createTextNode(e));
  return n;
}
function icone(id) {
  const s = document.createElementNS(SVGNS, "svg"); s.setAttribute("class", "i"); s.setAttribute("aria-hidden", "true");
  const u = document.createElementNS(SVGNS, "use"); u.setAttribute("href", "#i-" + id); s.append(u); return s;
}
function coche() {
  const s = document.createElementNS(SVGNS, "svg"); s.setAttribute("class", "coche"); s.setAttribute("viewBox", "0 0 56 56"); s.setAttribute("aria-hidden", "true");
  const c = document.createElementNS(SVGNS, "circle"); c.setAttribute("cx", 28); c.setAttribute("cy", 28); c.setAttribute("r", 26);
  const p = document.createElementNS(SVGNS, "path"); p.setAttribute("d", "M16 29l8 8 16-17"); s.append(c, p); return s;
}
function lire(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
function ecrire(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignoré */ } }
function sansStockage(k) { try { localStorage.removeItem(k); } catch (e) { /* ignoré */ } }

/* ---------- Formats ---------- */
const pad = (n) => String(n).padStart(2, "0");
const dateISO = (date = new Date()) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
function fmtTemps(sec) { sec = Math.round(sec); const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60; return h ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`; }
function fmtSplit(sec) { const m = Math.floor(sec / 60), s = sec - m * 60; return `${m}:${s.toFixed(1).padStart(4, "0")}`; }
const fmtDist = (m) => new Intl.NumberFormat("fr-CH").format(m) + " m";
const fmtDateCourte = (d) => d.split("-").reverse().join(".");
const fmtDateLongue = (d) => new Date(d + "T00:00:00").toLocaleDateString("fr-CH", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const initiales = (n) => n.split(/\s+/).map((x) => x[0]).slice(0, 2).join("").toUpperCase();
const libCat = (c) => (c === "indoor" ? "Indoor" : "Sur l'eau");
const teinte = (n) => [...n].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 7);
const parDateDesc = (a, b) => b.date.localeCompare(a.date) || String(b.id).localeCompare(String(a.id), undefined, { numeric: true });
const nomSeance = (s) => `${s.type} · ${s.categorie === "indoor" ? "Ergomètre" : s.parcours}`;
function avatar(nom, taille) {
  const a = el("span", { class: "avatar " + (taille || ""), "aria-hidden": "true", text: initiales(nom) });
  a.style.setProperty("--h", teinte(nom)); // via CSSOM : compatible avec la CSP sans style inline
  return a;
}

/* ---------- Records, classement ---------- */
const RECORDS = [
  { cle: "2000", titre: "2 000 m ergomètre", sens: "min", f: (s) => s.categorie === "indoor" && s.distanceM === 2000, v: (s) => s.dureeSec, fmt: fmtTemps },
  { cle: "6000", titre: "6 000 m ergomètre", sens: "min", f: (s) => s.categorie === "indoor" && s.distanceM === 6000, v: (s) => s.dureeSec, fmt: fmtTemps },
  { cle: "30min", titre: "30 minutes ergomètre", sens: "max", f: (s) => s.categorie === "indoor" && s.dureeSec === 1800, v: (s) => s.distanceM, fmt: fmtDist },
  { cle: "eau", titre: "Plus longue sortie", sens: "max", f: (s) => s.categorie === "outdoor", v: (s) => s.distanceM, fmt: fmtDist },
  { cle: "splitIn", titre: "Meilleur split ergo", sens: "min", f: (s) => s.categorie === "indoor" && s.distanceM >= 2000, v: (s) => s.splitSec, fmt: fmtSplit },
  { cle: "splitEau", titre: "Meilleur split sur l'eau", sens: "min", f: (s) => s.categorie === "outdoor", v: (s) => s.splitSec, fmt: fmtSplit },
];
const meilleur = (d, a, b) => (d.sens === "min" ? d.v(a) < d.v(b) : d.v(a) > d.v(b));
function calculerRecords(liste) {
  return RECORDS.map((d) => {
    let best = null;
    for (const s of liste) if (d.f(s) && (!best || meilleur(d, s, best))) best = s;
    return { def: d, seance: best, texte: best ? d.fmt(d.v(best)) : "—" };
  });
}
function nouveauxRecords(liste, n) {
  const ev = [];
  for (const d of RECORDS) {
    let best = null;
    for (const s of liste.filter(d.f).sort((a, b) => a.date.localeCompare(b.date) || String(a.id).localeCompare(String(b.id), undefined, { numeric: true }))) {
      if (!best || meilleur(d, s, best)) { best = s; ev.push({ def: d, seance: s, texte: d.fmt(d.v(s)) }); }
    }
  }
  return ev.sort((a, b) => parDateDesc(a.seance, b.seance)).slice(0, n);
}
function seancesDes30Jours(l) {
  const maintenant = new Date();
  const fin = dateISO(maintenant);
  const debut = new Date(Date.UTC(maintenant.getFullYear(), maintenant.getMonth(), maintenant.getDate() - 29)).toISOString().slice(0, 10);
  return l.filter((s) => s.date >= debut && s.date <= fin);
}
function classement(l) {
  const map = new Map();
  for (const s of seancesDes30Jours(l)) {
    const m = map.get(s.membre) || { nom: s.membre, niveau: s.niveau, n: 0, dist: 0 }; m.n++; m.dist += s.distanceM; map.set(s.membre, m);
  }
  return [...map.values()].sort((a, b) => b.n - a.n || b.dist - a.dist);
}

/* ---------- Composants ---------- */
function tuileRecord(r, opts = {}) {
  const s = r.seance;
  if (!s) return el("div", { class: "tuile vide-t" }, el("span", { class: "titre", text: r.def.titre }), el("span", { class: "valeur", text: "Pas encore de record" }));
  const infos = [opts.sansNom ? null : s.membre, fmtDateCourte(s.date)].filter(Boolean).join(" · ");
  if (opts.avatar) {
    return el("div", { class: "tuile avec-avatar" }, avatar(s.membre, "moyen"),
      el("div", { class: "corps" }, el("span", { class: "titre", text: r.def.titre }), el("span", { class: "valeur", text: r.texte }), el("span", { class: "qui", text: infos })));
  }
  return el("div", { class: "tuile" }, el("span", { class: "titre", text: r.def.titre }), el("span", { class: "valeur", text: r.texte }), el("span", { class: "qui", text: infos }));
}
function ligneSeance(s, opts = {}) {
  const propre = etat.user && s.membre === etat.user.nom;
  return el("li", { class: "ligne" },
    el("div", { class: "ligne-tete" },
      el("div", {}, el("h3", {}, el("a", { href: "#seance/" + s.id, text: nomSeance(s) })),
        opts.nom ? el("div", { class: "qui", text: `${s.membre} · ${fmtDateCourte(s.date)}` }) : el("div", { class: "qui", text: fmtDateCourte(s.date) })),
      opts.modifier && propre ? el("a", { class: "lien-bouton", href: "#modifier/" + s.id, "aria-label": "Modifier " + nomSeance(s) }, "Modifier") : null),
    el("dl", { class: "stats-ligne" },
      el("div", {}, el("dt", { text: "Distance" }), el("dd", { text: fmtDist(s.distanceM) })),
      el("div", {}, el("dt", { text: "Temps" }), el("dd", { text: fmtTemps(s.dureeSec) })),
      el("div", {}, el("dt", { text: "Allure" }), el("dd", { text: fmtSplit(s.splitSec) + " /500 m" }))));
}
const stat = (v, l) => el("div", { class: "tuile" }, el("span", { class: "valeur", text: v }), el("span", { class: "titre", text: l }));
const boutonNouvelle = () => el("a", { class: "btn plein", href: "#ajouter" }, icone("plus"), "Nouvel entraînement");
function podium() {
  const c = classement(etat.seances).slice(0, 3);
  if (!c.length) return el("p", { class: "sous", text: "Aucune séance ces 30 derniers jours." });
  const marche = (m, i) => el("li", { class: "marche p" + (i + 1) }, el("span", { class: "rang", text: i === 0 ? "Le meilleur du club" : (i + 1) + "ème place" }),
    avatar(m.nom, i === 0 ? "grand" : "moyen"), el("span", { class: "nom", text: m.nom }), el("span", { class: "score", text: `${m.n} séance${m.n > 1 ? "s" : ""} · ${fmtDist(m.dist)}` }));
  const ordre = [c[1] && [c[1], 1], [c[0], 0], c[2] && [c[2], 2]].filter(Boolean);
  return el("ol", { class: "podium liste", "aria-label": "Podium des 30 derniers jours" }, ordre.map(([m, i]) => marche(m, i)));
}

/* Régate : un couloir par rameur. <progress> natif = sémantique et lecteurs d'écran gratuits. */
function regate(max) {
  const c = classement(etat.seances).slice(0, max);
  if (!c.length) return el("p", { class: "sous", text: "Aucune séance ces 30 derniers jours." });
  const top = c[0].n || 1; // classement par nombre de séances : la longueur du bateau suit le même critère
  return el("ol", { class: "regate", "aria-label": "Régate : nombre de séances sur les 30 derniers jours" }, c.map((m, i) => {
    const pid = "reg-" + i + "-" + Math.random().toString(36).slice(2, 6);
    return el("li", { class: "couloir" },
      el("span", { class: "rang-n", "aria-hidden": "true", text: i + 1 }),
      el("div", { class: "couloir-corps" },
        el("div", { class: "couloir-tete" }, el("label", { for: pid, class: "nom", text: m.nom }), el("span", { class: "score", text: `${m.n} séance${m.n > 1 ? "s" : ""} · ${fmtDist(m.dist)}` })),
        el("progress", { id: pid, max: top, value: m.n, "aria-valuetext": `${m.n} séance${m.n > 1 ? "s" : ""}, ${fmtDist(m.dist)}` })));
  }));
}

/* ---------- Routage ---------- */
const racine = () => document.getElementById("vue");
function afficher(noeud, titre) {
  const r = racine(); r.replaceChildren(noeud); r.removeAttribute("aria-busy");
  document.title = (titre ? titre + " – " : "") + "AvironLog";
}
function aller(hash) { if (location.hash === hash) route(); else location.hash = hash; }
function majNav(nom) {
  const parent = ["seance", "ajouter", "modifier"].includes(nom) ? "entrainements" : nom === "importer" ? "profil" : nom;
  document.querySelectorAll("#nav a").forEach((a) => (a.dataset.vue === parent ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
  const p = document.getElementById("nav-profil");
  if (etat.user) {
    const a = avatar(etat.user.nom, "petit"); a.removeAttribute("aria-hidden"); p.replaceChildren(a);
    p.setAttribute("aria-label", "Profil de " + etat.user.nom); p.setAttribute("href", "#profil");
  } else { p.replaceChildren(icone("user")); p.setAttribute("aria-label", "Se connecter"); p.setAttribute("href", "#connexion"); }
}
function route() {
  const brut = location.hash.replace(/^#/, "") || "accueil";
  const [nom, param] = brut.split("/");
  clearInterval(minuteurTv);
  const tv = nom === "tv";
  document.body.classList.toggle("tv", tv);
  const protege = !["tv", "connexion"].includes(nom);
  const vues = { accueil: vueAccueil, entrainements: vueEntrainements, records: vueRecords, profil: vueProfil, importer: vueImporter, ajouter: () => vueFormulaire(null), modifier: () => vueFormulaire(param), seance: () => vueDetail(param), tv: vueTv, connexion: vueConnexion };
  let vue = vues[nom] || vueAccueil;
  if (protege && !etat.user) vue = vueConnexion;
  const rendre = () => { vue(); majNav(protege && !etat.user ? "connexion" : nom); racine().focus({ preventScroll: true }); window.scrollTo(0, 0); };
  const sansAnim = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (document.startViewTransition && !sansAnim) document.startViewTransition(rendre); else rendre();
  if (tv) minuteurTv = setInterval(rafraichirTv, REFRESH_MS);
}
function vueDans(noeud, titre) { noeud.classList.add("vue", "apparait"); afficher(noeud, titre); }

/* ---------- Connexion / inscription ---------- */
function vueConnexion() {
  let inscription = false;
  const saisie = { nom: "", club: "", niveau: NIVEAUX[0] }; // conservé quand le formulaire est redessiné après une erreur
  const conteneur = el("div", { class: "connexion" });
  function dessiner(msgErr) {
    const nom = el("input", { id: "nom", name: "username", type: "text", autocomplete: "username", required: true, maxlength: "30", autocapitalize: "words", value: saisie.nom });
    const mdp = el("input", { id: "mdp", name: "password", type: "password", autocomplete: inscription ? "new-password" : "current-password", required: etat.mode === "serveur", minlength: inscription ? "8" : null });
    const club = el("input", { id: "club", type: "text", maxlength: "40", autocomplete: "organization", placeholder: "ex. Société nautique de Morges", value: saisie.club });
    const niveau = el("select", { id: "niveau" }, NIVEAUX.map((n) => el("option", { value: n, text: n, selected: n === saisie.niveau })));
    const erreurs = el("div", { class: "erreurs", id: "erreurs", role: "alert", tabindex: "-1", hidden: !msgErr }, msgErr || "");
    const btn = el("button", { type: "submit", class: "btn plein", text: inscription ? "Créer mon compte" : "Se connecter" });
    const form = el("form", { novalidate: true, "aria-describedby": "erreurs", onsubmit: async (e) => {
      e.preventDefault();
      saisie.nom = nom.value; saisie.club = club.value; saisie.niveau = niveau.value;
      if (nom.value.trim().length < 2) return dessiner("Entre ton nom d'utilisateur (2 caractères minimum).");
      if (etat.mode === "serveur" && (inscription ? mdp.value.length < 8 : !mdp.value)) return dessiner(inscription ? "Le mot de passe doit contenir au moins 8 caractères." : "Entre ton mot de passe.");
      btn.disabled = true; btn.textContent = "Un instant…";
      try {
        etat.user = inscription ? await api.register({ nom: nom.value.trim(), motdepasse: mdp.value, club: club.value.trim(), niveau: niveau.value }) : await api.login(nom.value.trim(), mdp.value);
        etat.seances = await api.seances(); aller("#accueil");
      } catch (er) { dessiner(er.message); }
    } },
      el("div", { class: "champ" }, el("label", { for: "nom", text: "Nom d'utilisateur" }), nom),
      el("div", { class: "champ" }, el("label", { for: "mdp", text: "Mot de passe" }), mdp, inscription ? el("span", { class: "aide", text: "8 caractères minimum." }) : null),
      inscription ? el("div", { class: "champ" }, el("label", { for: "club", text: "Club" }), club) : null,
      inscription ? el("div", { class: "champ" }, el("label", { for: "niveau", text: "Niveau" }), niveau) : null,
      erreurs, btn);
    conteneur.replaceChildren(
      el("div", { class: "carte" },
        el("div", { class: "centre" }, el("span", { class: "avatar grand" }, icone("user")), el("h1", { text: inscription ? "Créer un compte" : "Connexion" }),
          el("p", { class: "sous", text: inscription ? "Rejoins ton club sur AvironLog." : "Retrouve ton carnet et ton classement." })),
        form,
        el("button", { type: "button", class: "lien-bouton", text: inscription ? "J'ai déjà un compte" : "Créer un compte", onclick: () => { saisie.nom = nom.value; inscription = !inscription; dessiner(); } }),
        etat.mode === "demo" ? el("p", { class: "aide", text: "Mode démo (aucun serveur détecté) : le mot de passe n'est pas vérifié, les données restent sur cet appareil." }) : null));
    if (msgErr) erreurs.focus();
  }
  dessiner();
  vueDans(conteneur, "Connexion");
}

/* ---------- Accueil ---------- */
function vueAccueil() {
  const recents = etat.seances.slice().sort(parDateDesc).slice(0, 4);
  // Le testeur s'attend à aller directement à la liste complète : « Voir plus » ouvre la page Entraînements.
  const lienTous = el("a", { class: "btn sec", href: "#entrainements", text: "Voir tous les entraînements" });
  vueDans(el("div", { class: "vue" },
    el("div", { class: "entete-page" }, el("h1", { text: "Le club" }), el("p", { class: "sous", text: `Salut ${etat.user.nom.split(" ")[0]}, qui va battre un record aujourd'hui ?` })),
    el("section", { class: "section podium-bloc", "aria-labelledby": "t-pod" }, el("h2", { id: "t-pod", text: "Classement des 30 derniers jours" }), podium()),
    el("section", { class: "section regate-bloc", "aria-labelledby": "t-reg2" }, el("h2", { id: "t-reg2", text: "Régate des 30 derniers jours" }), regate(5)),
    el("section", { class: "section", "aria-labelledby": "t-new" }, el("h2", { id: "t-new", text: "Nouveaux records" }),
      el("div", { class: "grille-2" }, nouveauxRecords(etat.seances, 6).map((r) => tuileRecord(r)))),
    el("section", { class: "carte", "aria-labelledby": "t-rec" }, el("h2", { id: "t-rec", text: "Entraînements récents" }),
      recents.length ? el("ul", { class: "liste" }, recents.map((s) => ligneSeance(s, { nom: true }))) : el("p", { class: "sous", text: "Aucun entraînement pour l'instant." }),
      el("div", { class: "rangee-actions" }, lienTous)),
    boutonNouvelle()), "Le club");
}

/* ---------- Mes entraînements ---------- */
const TRIS = {
  recent: ["Plus récents", parDateDesc],
  distance: ["Distance", (a, b) => b.distanceM - a.distanceM],
  split: ["Meilleure allure", (a, b) => a.splitSec - b.splitSec],
  duree: ["Durée", (a, b) => b.dureeSec - a.dureeSec],
};
function vueEntrainements() {
  const mes = etat.seances.filter((s) => s.membre === etat.user.nom);
  if (!mes.length) {
    return vueDans(el("div", { class: "vue" }, el("h1", { text: "Entraînements" }),
      el("div", { class: "carte vide" }, icone("list"), el("h2", { text: "Ton carnet est vide" }),
        el("p", { class: "sous", text: "Enregistre ta première séance pour suivre tes progrès et te comparer au club." }), boutonNouvelle())), "Entraînements");
  }
  const liste = el("ul", { class: "liste" });
  const compte = el("p", { class: "aide", role: "status" });
  const select = el("select", { id: "tri", onchange: (e) => { etat.tri = e.target.value; dessiner(); } }, Object.entries(TRIS).map(([k, [l]]) => el("option", { value: k, text: l, selected: k === etat.tri })));
  const filtre = el("select", { id: "filtre", onchange: (e) => { etat.filtre = e.target.value; dessiner(); } },
    el("option", { value: "tous", text: "Toutes", selected: etat.filtre === "tous" }),
    el("optgroup", { label: "Catégorie" }, ["indoor", "outdoor"].map((c) => el("option", { value: "cat:" + c, text: libCat(c), selected: etat.filtre === "cat:" + c }))),
    el("optgroup", { label: "Type" }, TYPES.map((t) => el("option", { value: "type:" + t, text: t, selected: etat.filtre === "type:" + t }))));
  const passe = (x) => etat.filtre === "tous" || (etat.filtre.startsWith("cat:") ? x.categorie === etat.filtre.slice(4) : x.type === etat.filtre.slice(5));
  function dessiner() {
    const l = mes.filter(passe).sort(TRIS[etat.tri][1]);
    compte.textContent = `${l.length} séance${l.length > 1 ? "s" : ""} affichée${l.length > 1 ? "s" : ""} sur ${mes.length}`;
    liste.replaceChildren(...(l.length ? l.map((x) => ligneSeance(x, { modifier: true })) : [el("li", { class: "sous", text: "Aucune séance ne correspond à ce filtre." })]));
  }
  dessiner();
  vueDans(el("div", { class: "vue" },
    el("div", { class: "entete-page" }, el("h1", { text: "Entraînements" }), el("p", { class: "sous", text: `${mes.length} séance${mes.length > 1 ? "s" : ""} · ${fmtDist(mes.reduce((t, x) => t + x.distanceM, 0))} au total` })),
    el("section", { class: "carte", "aria-labelledby": "t-ent" },
      el("div", { class: "carte-tete" }, el("h2", { id: "t-ent", text: "Entraînements récents" })),
      el("div", { class: "deux" }, el("div", { class: "champ" }, el("label", { for: "filtre", text: "Filtrer" }), filtre), el("div", { class: "champ" }, el("label", { for: "tri", text: "Trier par" }), select)),
      compte, liste),
    boutonNouvelle()), "Entraînements");
}

/* ---------- Records ---------- */
function vueRecords() {
  const perso = calculerRecords(etat.seances.filter((s) => s.membre === etat.user.nom));
  const club = calculerRecords(etat.seances);
  vueDans(el("div", { class: "vue" }, el("h1", { text: "Records" }),
    el("section", { class: "section", "aria-labelledby": "t-perso" }, el("h2", { id: "t-perso", text: "Records personnels" }), el("div", { class: "grille-2 large" }, perso.map((r) => tuileRecord(r, { sansNom: true })))),
    el("section", { class: "section", "aria-labelledby": "t-club" }, el("h2", { id: "t-club", text: "Records du club" }), el("div", { class: "grille-2 large" }, club.map((r) => tuileRecord(r, { avatar: true }))))), "Records");
}

/* ---------- Profil ---------- */
function appliquerTheme(choix) {
  if (choix === "auto") { delete document.documentElement.dataset.theme; sansStockage(CLE_THEME); }
  else { document.documentElement.dataset.theme = choix; ecrire(CLE_THEME, choix); }
}
const DESIGNS = [["d", "D · Régate"], ["a", "A · Apple"], ["b", "B · Compétition"], ["c", "C · Lac"]];
function appliquerDesign(d) {
  ecrire("avironlog-design", d); document.documentElement.dataset.design = d;
  let l = document.getElementById("design-css");
  if (d === "a") { if (l) l.remove(); return; }
  if (!l) { l = document.createElement("link"); l.rel = "stylesheet"; l.id = "design-css"; document.head.append(l); }
  l.href = "design-" + d + ".css";
}
function vueProfil() {
  const u = etat.user;
  const mes = etat.seances.filter((s) => s.membre === u.nom).sort(parDateDesc);
  const detenus = calculerRecords(etat.seances).filter((r) => r.seance && r.seance.membre === u.nom);
  const recents = mes.slice(0, etat.voirPlus ? 20 : 4);
  const themeActuel = lire(CLE_THEME, "auto");
  const seg = el("div", { class: "segment", role: "group", "aria-label": "Apparence" }, [["auto", "Auto"], ["light", "Clair"], ["dark", "Sombre"]].map(([k, l]) =>
    el("button", { type: "button", "aria-pressed": String(k === themeActuel), text: l, onclick: () => { appliquerTheme(k); seg.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.textContent === l))); } })));
  vueDans(el("div", { class: "vue" },
    el("div", { class: "carte" },
      el("div", { class: "carte-tete" }, avatar(u.nom, "grand"),
        el("div", {}, el("h1", { text: u.nom }), el("p", { class: "sous", text: `${u.club || "Club"} · ${u.niveau}` }))),
      el("div", { class: "bandeau" }, detenus.length ? el("span", { class: "pile", "aria-hidden": "true" }, detenus.slice(0, 3).map(() => el("span", { class: "avatar" }, icone("trophy")))) : null,
        el("span", { text: detenus.length ? `Détient ${detenus.length} record${detenus.length > 1 ? "s" : ""} du club` : "Aucun record du club pour l'instant" }))),
    el("section", { class: "carte", "aria-labelledby": "t-pr" },
      el("div", { class: "carte-tete" }, el("h2", { id: "t-pr", text: "Entraînements récents" }), el("a", { class: "lien-bouton", href: "#entrainements", text: "Modifier" })),
      recents.length ? el("ul", { class: "liste" }, recents.map((s) => ligneSeance(s))) : el("p", { class: "sous", text: "Aucun entraînement enregistré." }),
      mes.length > 4 ? el("div", { class: "rangee-actions" }, el("button", { type: "button", class: "btn sec", text: etat.voirPlus ? "Afficher moins" : "Afficher plus", onclick: () => { etat.voirPlus = !etat.voirPlus; vueProfil(); } })) : null,
      boutonNouvelle()),
    el("section", { class: "carte", "aria-labelledby": "t-reg" }, el("h2", { id: "t-reg", text: "Réglages" }),
      el("div", { class: "rangee-reglage" }, el("span", { class: "etiquette", text: "Apparence" }), seg),
      el("div", { class: "rangee-reglage" }, el("span", { class: "etiquette", id: "l-design", text: "Design" }), el("div", { class: "segment", role: "group", "aria-labelledby": "l-design" }, DESIGNS.map(([k, l]) =>
        el("button", { type: "button", "aria-pressed": String(document.documentElement.dataset.design === k), text: l, onclick: (e) => { appliquerDesign(k); e.target.parentElement.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === e.target))); } })))),
      el("a", { class: "btn sec plein", href: "#importer" }, "Importer depuis Concept2"),
      el("p", { class: "aide", text: etat.mode === "serveur" ? "Connecté au serveur du club." : "Mode démo : les données de ton profil restent sur cet appareil." }),
      el("button", { type: "button", class: "btn sec plein", text: "Se déconnecter", onclick: async () => { try { await api.logout(); } catch (e) { /* on déconnecte quand même côté écran */ } etat.user = null; aller("#connexion"); } }))), "Profil");
}


/* ---------- Import Concept2 : CSV du Logbook + synchro automatique ---------- */
function parseCsv(texte) {
  texte = texte.replace(/^﻿/, "");
  const premiere = texte.split(/\r?\n/, 1)[0] || "";
  const sep = (premiere.match(/;/g) || []).length > (premiere.match(/,/g) || []).length ? ";" : ",";
  const lignes = []; let ligne = [], champ = "", guillemets = false;
  for (let i = 0; i < texte.length; i++) {
    const c = texte[i];
    if (guillemets) { if (c === '"') { if (texte[i + 1] === '"') { champ += '"'; i++; } else guillemets = false; } else champ += c; }
    else if (c === '"') guillemets = true;
    else if (c === sep) { ligne.push(champ); champ = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && texte[i + 1] === "\n") i++; ligne.push(champ); champ = ""; if (ligne.some((x) => x.trim())) lignes.push(ligne); ligne = []; }
    else champ += c;
  }
  ligne.push(champ); if (ligne.some((x) => x.trim())) lignes.push(ligne);
  return lignes;
}
const norm = (t) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ").trim();
function dureeTexte(t) {
  const p = String(t || "").trim().split(":").map(Number);
  if (!p.length || p.some((x) => Number.isNaN(x))) return NaN;
  return p.reduce((a, x) => a * 60 + x, 0);
}
function lignesVersSeances(lignes, typeDefaut) {
  if (lignes.length < 2) return { items: [], erreur: "Le fichier est vide ou n'a pas d'en-tête." };
  const ent = lignes[0].map(norm);
  const col = (...noms) => { for (const n of noms) { const i = ent.indexOf(n); if (i >= 0) return i; } return -1; };
  const c = { date: col("date"), desc: col("description"), tS: col("work time (seconds)"), tF: col("work time (formatted)"), dist: col("work distance"),
    rate: col("stroke rate/cadence", "stroke rate", "cadence"), type: col("type"), com: col("comments", "comment"), id: col("log id", "id") };
  if (c.date < 0 || c.dist < 0 || (c.tS < 0 && c.tF < 0)) return { items: [], erreur: "Colonnes introuvables (Date, Work Time, Work Distance) : est-ce bien un export du Logbook Concept2 ?" };
  const items = lignes.slice(1).map((l, i) => {
    const v = (k) => (k >= 0 ? (l[k] || "").trim() : "");
    const it = { ligne: i + 2, ok: true, raison: "" };
    if (c.type >= 0 && v(c.type) && !/row/i.test(v(c.type))) { it.ok = false; it.raison = "Pas de l'aviron (" + v(c.type) + ")"; }
    let d = v(c.date).slice(0, 10);
    if (/^\d{1,2}[./]\d{1,2}[./]\d{4}$/.test(d)) { const [a, b, y] = d.split(/[./]/); d = `${y}-${b.padStart(2, "0")}-${a.padStart(2, "0")}`; }
    const duree = Math.round(c.tS >= 0 && v(c.tS) !== "" ? Number(v(c.tS).replace(",", ".")) : dureeTexte(v(c.tF)));
    const dist = Math.round(Number(v(c.dist).replace(/[\s'’]/g, "").replace(",", ".")));
    const cad = Number(v(c.rate)) || null;
    if (it.ok && !/^\d{4}-\d{2}-\d{2}$/.test(d)) { it.ok = false; it.raison = "Date illisible"; }
    if (it.ok && !(dist >= 100 && dist <= 60000)) { it.ok = false; it.raison = "Distance hors limites"; }
    if (it.ok && !(duree >= 1 && duree <= 36000)) { it.ok = false; it.raison = "Durée hors limites"; }
    const desc = v(c.desc), type = typeDefaut === "auto" ? (/\d\s*x\s*\d|interval/i.test(desc) ? "Intervalles" : dist <= 2000 ? "Sprint" : "Endurance") : typeDefaut;
    it.seance = { c2id: /^\d{1,20}$/.test(v(c.id)) ? v(c.id) : undefined, categorie: "indoor", type, date: d, dureeSec: duree, distanceM: dist, cadence: cad && cad >= 10 && cad <= 60 ? cad : null,
      notes: ["Concept2", desc, v(c.com)].filter(Boolean).join(" · ").slice(0, 200) };
    return it;
  });
  return { items };
}
function vueImporter() {
  const sorties = el("div", { "aria-live": "polite" });
  const typeDefaut = el("select", { id: "type-defaut" }, el("option", { value: "auto", text: "Automatique (selon la distance)" }), TYPES.map((t) => el("option", { value: t, text: t })));
  const avis = el("p", { class: "aide", role: "status" });
  const fichier = el("input", { id: "fichier", type: "file", accept: ".csv,text/csv" });
  let analyse = null;
  const dejaLa = (x) => etat.seances.some((y) => y.membre === etat.user.nom && y.date === x.date && y.dureeSec === x.dureeSec && y.distanceM === x.distanceM);

  async function lireFichier() {
    sorties.replaceChildren(); avis.textContent = "";
    const f = fichier.files[0]; if (!f) return;
    if (f.size > 1000000) { avis.textContent = "Fichier trop gros (1 Mo maximum)."; return; }
    const r = lignesVersSeances(parseCsv(await f.text()), typeDefaut.value);
    if (r.erreur) { avis.textContent = r.erreur; return; }
    analyse = r.items.slice(0, 500);
    const cases = [];
    const liste = el("ul", { class: "liste" }, analyse.map((it) => {
      const doublon = it.ok && dejaLa(it.seance);
      const cb = el("input", { type: "checkbox", id: "imp-" + it.ligne, checked: it.ok && !doublon, disabled: !it.ok || doublon }); cases.push([it, cb]);
      return el("li", { class: "ligne" }, el("div", { class: "ligne-tete" },
        el("label", { for: "imp-" + it.ligne, class: "imp-lib" }, it.ok ? `${fmtDateCourte(it.seance.date)} · ${fmtDist(it.seance.distanceM)} · ${fmtTemps(it.seance.dureeSec)}` : `Ligne ${it.ligne}`),
        cb), it.ok ? el("div", { class: "qui", text: doublon ? "Déjà dans ton carnet" : it.seance.type }) : el("div", { class: "msg-champ", text: "Ignorée : " + it.raison }));
    }));
    const btn = el("button", { type: "button", class: "btn plein", text: "Importer la sélection", onclick: async () => {
      const choix = cases.filter(([it, cb]) => cb.checked && !cb.disabled).map(([it]) => it.seance);
      if (!choix.length) { avis.textContent = "Aucune séance sélectionnée."; return; }
      btn.disabled = true; btn.textContent = "Import en cours…";
      try {
        const res = await api.importer(choix); etat.seances = await api.seances();
        sorties.replaceChildren(el("div", { class: "carte succes", role: "status" }, coche(), el("h2", { text: `${res.ajoutees} séance${res.ajoutees > 1 ? "s" : ""} importée${res.ajoutees > 1 ? "s" : ""}` }),
          el("p", { class: "sous", text: `${res.doublons} déjà présente${res.doublons > 1 ? "s" : ""}, ${res.refusees.length} refusée${res.refusees.length > 1 ? "s" : ""}.` }), el("a", { class: "btn", href: "#entrainements", text: "Voir mes entraînements" })));
      } catch (er) { btn.disabled = false; btn.textContent = "Importer la sélection"; avis.textContent = er.message; }
    } });
    const ok = analyse.filter((x) => x.ok).length;
    sorties.replaceChildren(el("p", { class: "sous", text: `${ok} séance${ok > 1 ? "s" : ""} lisible${ok > 1 ? "s" : ""} sur ${analyse.length} ligne${analyse.length > 1 ? "s" : ""}.` }), liste, btn);
  }
  fichier.addEventListener("change", lireFichier); typeDefaut.addEventListener("change", () => fichier.files[0] && lireFichier());

  /* Synchro automatique (serveur) */
  const zoneC2 = el("div", { class: "champ" });
  async function dessinerC2(msg) {
    zoneC2.replaceChildren(el("p", { class: "sous", text: "Chargement…" }));
    if (etat.mode !== "serveur") { zoneC2.replaceChildren(el("p", { class: "aide", text: "La synchro automatique demande le serveur (node server.js). En mode démo, utilise l'import CSV ci-dessous." })); return; }
    let st; try { st = await api.c2Statut(); } catch (e) { zoneC2.replaceChildren(el("p", { class: "msg-champ", text: e.message })); return; }
    const info = el("p", { class: "aide", role: "status", text: msg || (st.derniere ? "Dernière synchro : " + new Date(st.derniere).toLocaleString("fr-CH") : "") });
    if (!st.configure) return zoneC2.replaceChildren(el("p", { class: "aide", text: "Le serveur n'a pas encore de clé Concept2 (C2_CLIENT_ID et C2_CLIENT_SECRET, voir le README)." }));
    if (!st.lie) return zoneC2.replaceChildren(el("a", { class: "btn plein", href: "/api/concept2/connect" }, "Relier mon compte Concept2"), info);
    const go = el("button", { type: "button", class: "btn plein", text: "Synchroniser maintenant", onclick: async () => {
      go.disabled = true; go.textContent = "Synchronisation…";
      try { const r = await api.c2Sync(); etat.seances = await api.seances(); dessinerC2(`${r.ajoutees} nouvelle${r.ajoutees > 1 ? "s" : ""} séance${r.ajoutees > 1 ? "s" : ""}, ${r.doublons} déjà présente${r.doublons > 1 ? "s" : ""} (${r.total} lues sur Concept2).`); }
      catch (e) { go.disabled = false; go.textContent = "Synchroniser maintenant"; info.textContent = e.message; }
    } });
    zoneC2.replaceChildren(go, info, el("button", { type: "button", class: "lien-bouton", text: "Délier mon compte Concept2", onclick: async () => { await api.c2Deconnecter(); dessinerC2("Compte délié."); } }));
  }
  const retour = new URLSearchParams(location.search).get("c2");
  if (retour) history.replaceState(null, "", location.pathname + "#importer");
  dessinerC2(retour === "ok" ? "Compte Concept2 relié. Lance la synchro." : retour === "erreur" ? "La liaison avec Concept2 a échoué, réessaie." : "");
  vueDans(el("div", { class: "vue" },
    el("button", { type: "button", class: "lien-retour", onclick: () => history.back() }, icone("back"), "Retour"),
    el("div", { class: "entete-page" }, el("h1", { text: "Concept2" }), el("p", { class: "sous", text: "Récupère tes séances d'ergomètre depuis le Logbook Concept2." })),
    el("section", { class: "carte", "aria-labelledby": "t-sync" }, el("h2", { id: "t-sync", text: "Synchro automatique" }), zoneC2),
    el("section", { class: "carte", "aria-labelledby": "t-csv" }, el("h2", { id: "t-csv", text: "Importer un fichier CSV" }),
      el("p", { class: "aide", text: "Sur log.concept2.com : Logbook > Export (CSV). Seules les séances d'aviron (RowErg) sont importées." }),
      el("div", { class: "champ" }, el("label", { for: "type-defaut", text: "Type de séance" }), typeDefaut),
      el("div", { class: "champ" }, el("label", { for: "fichier", text: "Fichier CSV" }), fichier), avis, sorties)), "Concept2");
}

/* ---------- Détail ---------- */
function vueDetail(id) {
  const s = etat.seances.find((x) => String(x.id) === String(id));
  if (!s) return vueDans(el("div", { class: "carte vide" }, el("h1", { text: "Séance introuvable" }), el("a", { class: "btn", href: "#accueil", text: "Retour à l'accueil" })), "Introuvable");
  const memes = etat.seances.filter((x) => x.categorie === s.categorie && x.type === s.type);
  const moy = memes.reduce((t, x) => t + x.splitSec, 0) / memes.length, diff = s.splitSec - moy;
  const l = (k, v) => el("div", {}, el("dt", { text: k }), el("dd", { text: v }));
  const lignes = [l("Date", fmtDateLongue(s.date)), l("Rameur", `${s.membre} (${s.niveau})`), l("Type", `${s.type} · ${libCat(s.categorie)}`), l("Durée", fmtTemps(s.dureeSec)), l("Distance", fmtDist(s.distanceM)),
    l("Cadence", s.cadence ? s.cadence + " c/min" : "—"), l("Allure", fmtSplit(s.splitSec) + " /500 m"), l("Parcours", s.parcours), l("Bateau", s.bateau)];
  if (s.categorie === "outdoor") lignes.push(l("Météo", s.meteo));
  if (s.notes) lignes.push(l("Notes", s.notes));
  const sim = memes.filter((x) => x.id !== s.id).sort(parDateDesc).slice(0, 3);
  vueDans(el("div", { class: "vue" },
    el("button", { type: "button", class: "lien-retour", onclick: () => history.back() }, icone("back"), "Retour"),
    el("h1", { text: `${s.type} · ${fmtDist(s.distanceM)}` }),
    el("section", { class: "carte" }, el("dl", { class: "detail" }, lignes)),
    el("section", { class: "carte", "aria-labelledby": "t-cmp" }, el("h2", { id: "t-cmp", text: "Comparaison" }),
      el("p", { text: Math.abs(diff) < 0.05 ? "Pile dans la moyenne du club pour ce type de séance." : `${Math.abs(diff).toFixed(1)} s ${diff < 0 ? "plus rapide" : "plus lent"} /500 m que la moyenne du club (${fmtSplit(moy)}).` })),
    sim.length ? el("section", { class: "carte", "aria-labelledby": "t-sim" }, el("h2", { id: "t-sim", text: "Séances similaires" }), el("ul", { class: "liste" }, sim.map((x) => ligneSeance(x, { nom: true })))) : null), "Séance");
}

/* ---------- Formulaire (ajout et modification) ---------- */
function vueFormulaire(id) {
  const ex = id ? etat.seances.find((s) => String(s.id) === String(id) && s.membre === etat.user.nom) : null;
  if (id && !ex) return vueDans(el("div", { class: "carte vide" }, el("h1", { text: "Séance introuvable" }), el("a", { class: "btn", href: "#entrainements", text: "Mes entraînements" })), "Introuvable");
  const aujourdhui = dateISO();
  let cat = ex ? ex.categorie : "indoor";
  const champ = (cid, lib, input, aide) => el("div", { class: "champ" }, el("label", { for: cid, text: lib }), input, aide ? el("span", { class: "aide", text: aide }) : null);
  const f = {
    type: el("select", { id: "type" }, TYPES.map((t) => el("option", { value: t, text: t, selected: ex && ex.type === t }))),
    date: el("input", { id: "date", type: "date", max: aujourdhui, value: ex ? ex.date : aujourdhui }),
    min: el("input", { id: "min", type: "number", inputmode: "numeric", min: "0", max: "600", placeholder: "ex. 7", value: ex ? Math.floor(ex.dureeSec / 60) : null }),
    sec: el("input", { id: "sec", type: "number", inputmode: "numeric", min: "0", max: "59", value: ex ? ex.dureeSec % 60 : "0" }),
    dist: el("input", { id: "dist", type: "number", inputmode: "numeric", min: "100", max: "60000", step: "10", placeholder: "ex. 2000", value: ex ? ex.distanceM : null }),
    cad: el("input", { id: "cad", type: "number", inputmode: "numeric", min: "10", max: "60", placeholder: "ex. 28", value: ex ? ex.cadence : null }),
    parcours: el("input", { id: "parcours", type: "text", maxlength: "60", placeholder: "ex. Lac Léman : Morges – Saint-Prex", value: ex && ex.categorie === "outdoor" ? ex.parcours : null }),
    bateau: el("select", { id: "bateau" }, BATEAUX.map((t) => el("option", { value: t, text: t, selected: ex && ex.bateau === t }))),
    meteo: el("select", { id: "meteo" }, el("option", { value: "", text: "Non précisée" }), METEOS.map((t) => el("option", { value: t, text: t, selected: ex && ex.meteo === t }))),
    notes: el("textarea", { id: "notes", maxlength: "200", placeholder: "Comment s'est passée la séance ?", text: ex ? ex.notes : "" }),
  };
  const eau = el("fieldset", { hidden: cat === "indoor" }, el("legend", { class: "etiquette", text: "Sur l'eau" }), champ("parcours", "Parcours / destination", f.parcours), el("div", { class: "deux" }, champ("bateau", "Bateau", f.bateau), champ("meteo", "Météo (facultatif)", f.meteo)));
  const erreurs = el("div", { class: "erreurs", id: "erreurs", tabindex: "-1", hidden: true });
  const sugg = el("section", { class: "section", "aria-live": "polite" });
  const bIn = el("button", { type: "button", role: "radio", "aria-checked": String(cat === "indoor"), tabindex: cat === "indoor" ? "0" : "-1", text: "Indoor", onclick: () => choisir("indoor") });
  const bOut = el("button", { type: "button", role: "radio", "aria-checked": String(cat === "outdoor"), tabindex: cat === "outdoor" ? "0" : "-1", text: "Sur l'eau", onclick: () => choisir("outdoor") });
  function choisir(c) {
    cat = c;
    bIn.setAttribute("aria-checked", String(c === "indoor")); bOut.setAttribute("aria-checked", String(c === "outdoor"));
    bIn.tabIndex = c === "indoor" ? 0 : -1; bOut.tabIndex = c === "outdoor" ? 0 : -1;
    eau.hidden = c === "indoor"; majSugg();
  }
  function clavierCategorie(e) {
    let cible = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") cible = e.currentTarget === bIn ? "outdoor" : "indoor";
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") cible = e.currentTarget === bOut ? "indoor" : "outdoor";
    if (e.key === "Home") cible = "indoor";
    if (e.key === "End") cible = "outdoor";
    if (!cible) return;
    e.preventDefault(); choisir(cible); (cible === "indoor" ? bIn : bOut).focus();
  }
  bIn.addEventListener("keydown", clavierCategorie); bOut.addEventListener("keydown", clavierCategorie);
  function majSugg() {
    const l = etat.seances.filter((s) => s.categorie === cat && s.type === f.type.value && (!ex || s.id !== ex.id)).sort((a, b) => (b.membre === etat.user.nom) - (a.membre === etat.user.nom) || parDateDesc(a, b)).slice(0, 3);
    sugg.replaceChildren(l.length ? el("div", { class: "carte" }, el("h2", { text: "Séances similaires" }), el("ul", { class: "liste" }, l.map((s) => ligneSeance(s, { nom: true })))) : el("p", { class: "sous", text: "Aucune séance similaire pour l'instant." }));
  }
  f.type.addEventListener("change", majSugg);
  function valider() {
    const e = [], dm = Number(f.min.value || 0), ds = Number(f.sec.value || 0), dist = Number(f.dist.value), cad = Number(f.cad.value);
    if (!f.date.value || f.date.value > aujourdhui) e.push(["date", "La date est obligatoire et ne peut pas être dans le futur."]);
    if (!(dm * 60 + ds >= 1 && dm * 60 + ds <= 36000) || ds > 59 || dm < 0 || ds < 0) e.push(["min", "La durée doit être comprise entre 1 seconde et 10 heures (secondes entre 0 et 59)."]);
    if (!(dist >= 100 && dist <= 60000)) e.push(["dist", "La distance doit être comprise entre 100 et 60 000 m."]);
    if (!(cad >= 10 && cad <= 60)) e.push(["cad", "La cadence doit être comprise entre 10 et 60 coups/min."]);
    if (cat === "outdoor" && f.parcours.value.trim().length < 3) e.push(["parcours", "Indique le parcours ou la destination."]);
    return e;
  }
  function montrer(e) {
    erreurs.hidden = false;
    erreurs.replaceChildren(el("b", { text: `${e.length} point${e.length > 1 ? "s" : ""} à corriger :` }), el("ul", {}, e.map(([cid, msg]) => el("li", {}, el("a", { href: "#" + cid, text: msg, onclick: (c) => { c.preventDefault(); const n = document.getElementById(cid); if (n) n.focus(); } })))));
    e.forEach(([cid]) => { const n = document.getElementById(cid); if (n) n.setAttribute("aria-invalid", "true"); });
    erreurs.focus();
  }
  const envoyer = el("button", { type: "submit", class: "btn plein", text: ex ? "Enregistrer les modifications" : "Enregistrer la séance" });
  const form = el("form", { novalidate: true, "aria-describedby": "erreurs", onsubmit: async (ev) => {
    ev.preventDefault();
    Object.values(f).forEach((x) => x.removeAttribute("aria-invalid"));
    const e = valider(); if (e.length) return montrer(e);
    erreurs.hidden = true;
    const out = cat === "outdoor";
    const payload = { categorie: cat, type: f.type.value, date: f.date.value, dureeSec: Number(f.min.value || 0) * 60 + Number(f.sec.value || 0), distanceM: Number(f.dist.value), cadence: Number(f.cad.value),
      parcours: out ? f.parcours.value.trim() : undefined, bateau: out ? f.bateau.value : undefined, meteo: out ? f.meteo.value : undefined, notes: f.notes.value.trim() };
    envoyer.disabled = true; envoyer.textContent = "Enregistrement…";
    const avant = calculerRecords(etat.seances);
    try {
      const s = ex ? await api.modifier(ex.id, payload) : await api.ajouter(payload);
      etat.seances = await api.seances();
      const apres = calculerRecords(etat.seances);
      const battus = apres.filter((r, i) => r.seance && String(r.seance.id) === String(s.id) && (!avant[i].seance || String(avant[i].seance.id) !== String(s.id)));
      vueSucces(s, battus, !!ex);
    } catch (er) {
      envoyer.disabled = false; envoyer.textContent = ex ? "Enregistrer les modifications" : "Enregistrer la séance";
      if (er.status === 401) { etat.user = null; return aller("#connexion"); }
      montrer(er.champs ? Object.entries(er.champs).map(([k, v]) => [k, er.message + " (" + v + ")"]) : [["", er.message]]);
    }
  } },
    erreurs,
    el("div", { class: "champ" }, el("span", { class: "etiquette", id: "l-cat", text: "Catégorie" }), el("div", { class: "segment", role: "radiogroup", "aria-labelledby": "l-cat" }, bIn, bOut)),
    el("div", { class: "deux" }, champ("type", "Type de séance", f.type), champ("date", "Date", f.date)),
    el("fieldset", {}, el("legend", { class: "etiquette", text: "Durée" }), el("div", { class: "deux" }, champ("min", "Minutes", f.min), champ("sec", "Secondes", f.sec))),
    el("div", { class: "deux" }, champ("dist", "Distance (m)", f.dist), champ("cad", "Cadence (coups/min)", f.cad)),
    eau, champ("notes", "Notes (facultatif)", f.notes),
    el("p", { class: "aide", text: "L'allure /500 m est calculée automatiquement." }), envoyer);
  const dialogue = ex ? el("dialog", { "aria-labelledby": "t-sup" },
    el("form", { method: "dialog", onsubmit: (e) => e.preventDefault() },
      el("h2", { id: "t-sup", text: "Supprimer cette séance ?" }), el("p", { class: "sous", text: "Cette action est définitive." }),
      el("button", { type: "button", class: "btn danger plein", text: "Supprimer", onclick: async () => {
        try { await api.supprimer(ex.id); etat.seances = await api.seances(); dialogue.close(); aller("#entrainements"); } catch (er) { dialogue.close(); montrer([["", er.message]]); }
      } }),
      el("button", { type: "button", class: "btn sec plein", text: "Annuler", onclick: () => dialogue.close() }))) : null;
  vueDans(el("div", { class: "vue" },
    el("button", { type: "button", class: "lien-retour", onclick: () => history.back() }, icone("back"), "Retour"),
    el("h1", { text: ex ? "Modifier la séance" : "Nouvel entraînement" }),
    el("section", { class: "carte" }, form),
    ex ? el("button", { type: "button", class: "btn danger plein", text: "Supprimer la séance", onclick: () => dialogue.showModal() }) : null,
    dialogue, sugg), ex ? "Modifier" : "Nouvel entraînement");
  choisir(cat);
}
function vueSucces(s, battus, modif) {
  vueDans(el("div", { class: "vue" }, el("section", { class: "carte succes", role: "status" }, coche(), el("h1", { text: modif ? "Séance modifiée" : "Séance enregistrée !" }),
    el("p", { class: "sous", text: `${s.type} · ${fmtDist(s.distanceM)} · ${fmtSplit(s.splitSec)} /500 m` }),
    battus.map((r) => el("span", { class: "etiquette-record", text: "Nouveau record du club : " + r.def.titre })),
    el("div", { class: "rangee-actions" }, el("a", { class: "btn", href: "#seance/" + s.id, text: "Voir le détail" }), el("a", { class: "btn sec", href: "#entrainements", text: "Mes entraînements" })))), "Enregistré");
}

/* ---------- Écran TV (public, pas de connexion) ---------- */
function vueTv() {
  const l = etat.seances, m = seancesDes30Jours(l), dist = m.reduce((t, s) => t + s.distanceM, 0);
  const heure = (etat.majTv || new Date()).toLocaleTimeString("fr-CH", { hour: "2-digit", minute: "2-digit" });
  const clas = classement(l).slice(0, 5);
  vueDans(el("div", { class: "vue" },
    el("div", { class: "tv-haut" }, el("h1", { text: "Club d'aviron" }), el("span", { class: "sous", text: "Mis à jour à " + heure })),
    el("div", { class: "tv-grille" },
      el("div", { class: "tv-col" },
        el("section", { class: "section", "aria-labelledby": "tv-r" }, el("h2", { id: "tv-r", text: "Records du club" }), el("div", { class: "liste" }, calculerRecords(l).slice(0, 5).map((r) => tuileRecord(r, { avatar: true })))),
        el("section", { class: "carte", "aria-labelledby": "tv-e" }, el("h2", { id: "tv-e", text: "Entraînements récents" }), el("ul", { class: "liste" }, l.slice().sort(parDateDesc).slice(0, 4).map((s) => ligneSeance(s, { nom: true }))))),
      el("div", { class: "tv-col" },
        el("section", { class: "carte", "aria-labelledby": "tv-d" }, el("h2", { id: "tv-d", text: "Distance des 30 derniers jours" }), el("p", { class: "grand-chiffre", text: fmtDist(dist) }), el("p", { class: "sous", text: `${m.length} séances sur 30 jours` })),
        el("section", { class: "carte", "aria-labelledby": "tv-c" }, el("h2", { id: "tv-c", text: "Classement des 30 derniers jours" }),
          clas.length ? regate(5) : el("p", { class: "sous", text: "Aucune séance sur les 30 derniers jours." }))))), "Écran du club");
}
async function rafraichirTv() {
  try { etat.seances = await api.seances(); etat.majTv = new Date(); if (location.hash === "#tv") { vueTv(); } } catch (e) { /* on garde l'affichage précédent */ }
}

/* ---------- Démarrage ---------- */
function vueErreur(msg) {
  const r = racine(); r.replaceChildren(el("div", { class: "carte carte-erreur vue", role: "alert" }, el("h2", { text: "Impossible de charger les séances" }), el("p", { class: "sous", text: msg }), el("button", { type: "button", class: "btn", text: "Réessayer", onclick: demarrer })));
  r.removeAttribute("aria-busy");
}
async function demarrer() {
  racine().setAttribute("aria-busy", "true");
  try {
    etat.mode = await api.init();
    etat.user = await api.me();
    etat.seances = await api.seances();
  } catch (e) { return vueErreur("Vérifie ta connexion puis réessaie. (" + e.message + ")"); }
  etat.majTv = new Date();
  route();
}
window.addEventListener("hashchange", () => { if (etat.seances.length || etat.user) route(); });
demarrer();
