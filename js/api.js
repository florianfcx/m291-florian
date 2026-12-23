/* Accès aux données. Deux modes avec la même interface :
   - "serveur" : comptes réels, mots de passe vérifiés, données partagées (server.js)
   - "demo"    : sans serveur (GitHub Pages) : data.json en lecture + profils/séances dans localStorage */
"use strict";
const api = (() => {
  const CLES = { user: "avironlog-user", profils: "avironlog-profils", seances: "avironlog-seances" };
  let mode = "demo";
  const lire = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } };
  const ecrire = (k, v) => {
    try { localStorage.setItem(k, JSON.stringify(v)); }
    catch (e) { throw new Error("Impossible d'enregistrer les données sur cet appareil. Vérifie l'espace disponible et les autorisations du navigateur."); }
  };

  async function req(methode, url, corps) {
    const r = await fetch(url, { method: methode, headers: corps ? { "Content-Type": "application/json" } : {}, body: corps ? JSON.stringify(corps) : undefined, credentials: "same-origin" });
    let data = null; try { data = await r.json(); } catch (e) { /* pas de JSON */ }
    if (!r.ok) throw Object.assign(new Error((data && data.erreur) || "Erreur " + r.status), { status: r.status, champs: data && data.champs });
    return data;
  }
  async function donneesStatiques() {
    const r = await fetch("data.json", { cache: "no-store" });
    if (!r.ok) throw new Error("data.json introuvable (HTTP " + r.status + ")");
    const j = await r.json();
    if (!Array.isArray(j)) throw new Error("Format de data.json invalide");
    return j;
  }
  function construire(b, user) {
    const outdoor = b.categorie === "outdoor";
    return {
      membre: user.nom, niveau: user.niveau, categorie: b.categorie, type: b.type, date: b.date, dureeSec: b.dureeSec, distanceM: b.distanceM, cadence: b.cadence,
      splitSec: Math.round((b.dureeSec / b.distanceM) * 500 * 10) / 10, meteo: outdoor ? b.meteo || "Non précisée" : "Intérieur",
      parcours: outdoor ? b.parcours : "Salle d'ergomètres", bateau: outdoor ? b.bateau : "Ergomètre", notes: b.notes || "",
    };
  }

  const serveur = {
    me: () => req("GET", "/api/me"),
    login: (nom, motdepasse) => req("POST", "/api/login", { nom, motdepasse }),
    register: (o) => req("POST", "/api/register", o),
    logout: () => req("POST", "/api/logout", {}),
    seances: () => req("GET", "/api/seances"),
    ajouter: (b) => req("POST", "/api/seances", b),
    modifier: (id, b) => req("PUT", "/api/seances/" + id, b),
    supprimer: (id) => req("DELETE", "/api/seances/" + id),
    importer: (liste) => req("POST", "/api/seances/import", { seances: liste }),
    c2Statut: () => req("GET", "/api/concept2/status"),
    c2Sync: () => req("POST", "/api/concept2/sync", {}),
    c2Deconnecter: () => req("POST", "/api/concept2/disconnect", {}),
  };

  const demo = {
    async me() { return lire(CLES.user, null); },
    async login(nom) {
      const base = await donneesStatiques();
      const connu = base.find((s) => s.membre === nom) || lire(CLES.profils, []).find((p) => p.nom === nom);
      if (!connu) throw Object.assign(new Error("Profil inconnu : crée d'abord un compte."), { status: 401 });
      const u = { nom, niveau: connu.niveau, club: connu.club || "Club de démonstration" };
      ecrire(CLES.user, u); return u;
    },
    async register(o) {
      const base = await donneesStatiques(), profils = lire(CLES.profils, []);
      if (base.some((s) => s.membre.toLowerCase() === o.nom.toLowerCase()) || profils.some((p) => p.nom.toLowerCase() === o.nom.toLowerCase()))
        throw Object.assign(new Error("Ce nom d'utilisateur est déjà pris."), { status: 409, champs: { nom: "Déjà pris." } });
      const u = { nom: o.nom, niveau: o.niveau, club: o.club || "Mon club" };
      profils.push(u); ecrire(CLES.profils, profils); ecrire(CLES.user, u); return u;
    },
    async logout() { ecrire(CLES.user, null); return { ok: true }; },
    async seances() { return (await donneesStatiques()).concat(lire(CLES.seances, [])); },
    async ajouter(b) {
      const u = lire(CLES.user, null), liste = lire(CLES.seances, []);
      const s = { id: "L" + Date.now(), ...construire(b, u) }; liste.push(s); ecrire(CLES.seances, liste); return s;
    },
    async modifier(id, b) {
      const u = lire(CLES.user, null), liste = lire(CLES.seances, []), i = liste.findIndex((s) => String(s.id) === String(id));
      if (i < 0) throw Object.assign(new Error("Seules tes séances créées sur cet appareil sont modifiables en mode démo."), { status: 403 });
      liste[i] = { id: liste[i].id, ...construire(b, u) }; ecrire(CLES.seances, liste); return liste[i];
    },
    async importer(liste) {
      const u = lire(CLES.user, null), base = await donneesStatiques(), locales = lire(CLES.seances, []);
      let ajoutees = 0, doublons = 0; const refusees = [];
      liste.forEach((b, i) => {
        const s = { id: "L" + Date.now() + "-" + i, ...construire(b, u), c2id: b.c2id };
        const existe = base.concat(locales).some((x) => x.membre === u.nom && ((s.c2id && x.c2id === s.c2id) || (x.date === s.date && x.dureeSec === s.dureeSec && x.distanceM === s.distanceM)));
        if (existe) { doublons++; return; }
        locales.push(s); ajoutees++;
      });
      ecrire(CLES.seances, locales); return { ajoutees, doublons, refusees };
    },
    async c2Statut() { return { configure: false, lie: false, derniere: null }; },
    async c2Sync() { throw new Error("La synchro Concept2 demande le serveur."); },
    async c2Deconnecter() { return { ok: true }; },
    async supprimer(id) {
      const liste = lire(CLES.seances, []).filter((s) => String(s.id) !== String(id)); ecrire(CLES.seances, liste); return { ok: true };
    },
  };

  let impl = demo;
  return {
    get mode() { return mode; },
    async init() {
      // Sur un hébergement statique (mediamatique.ch), il n'y a pas de serveur : on ne cherche
      // /api/health que sur le port du serveur local (node server.js, port 8080) ou si l'adresse contient ?api, pour éviter un 404 inutile.
      const peutAvoirServeur = location.port === "8080" || new URLSearchParams(location.search).has("api");
      if (!peutAvoirServeur) { mode = "demo"; impl = demo; return mode; }
      try {
        const r = await fetch("/api/health", { signal: AbortSignal.timeout(2500), cache: "no-store" });
        const ct = r.headers.get("content-type") || "";
        if (r.ok && ct.includes("json")) { mode = "serveur"; impl = serveur; return mode; }
      } catch (e) { /* pas de serveur : mode démo */ }
      mode = "demo"; impl = demo; return mode;
    },
    me: () => impl.me(), login: (...a) => impl.login(...a), register: (...a) => impl.register(...a), logout: () => impl.logout(),
    importer: (l) => impl.importer(l), c2Statut: () => impl.c2Statut(), c2Sync: () => impl.c2Sync(), c2Deconnecter: () => impl.c2Deconnecter(),
    seances: () => impl.seances(), ajouter: (b) => impl.ajouter(b), modifier: (id, b) => impl.modifier(id, b), supprimer: (id) => impl.supprimer(id),
  };
})();
