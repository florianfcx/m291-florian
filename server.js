/* AvironLog – serveur Node sans dépendance (Node 18+).
   Lancer :  node server.js   puis ouvrir http://localhost:8080
   - comptes réels : mots de passe hachés (scrypt), sessions par cookie HttpOnly
   - données : db.json (créé au premier lancement à partir de data.json)
   - sert aussi les fichiers statiques du site */
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const zlib = require("zlib");

const ROOT = __dirname;
const DB_FILE = path.join(ROOT, "db.json");
const PORT = Number(process.env.PORT) || 8080;
const MAX_MEMBRES = 50;
const MDP_DEMO = "aviron2026"; // mot de passe des membres fictifs de démonstration
const NIVEAUX = ["Débutant", "Intermédiaire", "Avancé"];
const TYPES = ["Endurance", "Sprint", "Intervalles", "Récupération"];
const BATEAUX = ["Skiff", "Double", "Quatre", "Huit"];
const METEOS = ["Soleil", "Nuageux", "Pluie", "Vent faible", "Vent fort"];

/* ---------- Base de données (fichier JSON) ---------- */
let db;
const hacher = (mdp, sel = crypto.randomBytes(16).toString("hex")) => ({ sel, hash: crypto.scryptSync(mdp, sel, 64).toString("hex") });
function verifier(mdp, u) {
  const a = crypto.scryptSync(mdp, u.sel, 64), b = Buffer.from(u.hash, "hex");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
const sha = (t) => crypto.createHash("sha256").update(t).digest("hex");
function sauver() {
  const tmp = DB_FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(db));
  fs.renameSync(tmp, DB_FILE);
}
function charger() {
  if (fs.existsSync(DB_FILE)) { db = JSON.parse(fs.readFileSync(DB_FILE, "utf8")); return; }
  const graine = JSON.parse(fs.readFileSync(path.join(ROOT, "data.json"), "utf8"));
  db = { users: [], sessions: {}, seances: graine.map((s) => ({ ...s })), prochainId: graine.length + 1 };
  const vus = new Map();
  for (const s of graine) if (!vus.has(s.membre)) vus.set(s.membre, s.niveau);
  for (const [nom, niveau] of vus) db.users.push({ id: crypto.randomUUID(), nom, niveau, club: "Club de démonstration", ...hacher(MDP_DEMO) });
  sauver();
}
charger();

/* ---------- Utilitaires HTTP ---------- */
const EN_TETES = {
  "Content-Security-Policy": "default-src 'self'; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'; form-action 'self'",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "Cross-Origin-Opener-Policy": "same-origin",
};
function json(res, code, obj, extra = {}) {
  const corps = JSON.stringify(obj);
  res.writeHead(code, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...EN_TETES, ...extra });
  res.end(corps);
}
const erreur = (res, code, msg, champs) => json(res, code, { erreur: msg, champs });
function lireCorps(req, limite = 20000) {
  return new Promise((ok, ko) => {
    let n = 0; const morceaux = [];
    req.on("data", (c) => { n += c.length; if (n > limite) { ko(Object.assign(new Error("Requête trop grande"), { code: 413 })); req.destroy(); } else morceaux.push(c); });
    req.on("end", () => { try { ok(JSON.parse(Buffer.concat(morceaux).toString() || "{}")); } catch (e) { ko(Object.assign(new Error("JSON invalide"), { code: 400 })); } });
    req.on("error", ko);
  });
}
function cookie(req, nom) {
  const m = (req.headers.cookie || "").split(";").map((c) => c.trim()).find((c) => c.startsWith(nom + "="));
  return m ? m.slice(nom.length + 1) : null;
}
function utilisateur(req) {
  const t = cookie(req, "sid"); if (!t) return null;
  const s = db.sessions[sha(t)];
  if (!s || s.exp < Date.now()) return null;
  return db.users.find((u) => u.id === s.uid) || null;
}
const publicUser = (u) => ({ id: u.id, nom: u.nom, club: u.club, niveau: u.niveau });
function ouvrirSession(req, res, u) {
  const t = crypto.randomBytes(32).toString("hex");
  db.sessions[sha(t)] = { uid: u.id, exp: Date.now() + 30 * 86400000 };
  for (const [k, v] of Object.entries(db.sessions)) if (v.exp < Date.now()) delete db.sessions[k];
  sauver();
  const secure = req.headers["x-forwarded-proto"] === "https" ? "; Secure" : "";
  return { "Set-Cookie": `sid=${t}; HttpOnly; SameSite=Strict; Path=/; Max-Age=2592000${secure}` };
}
const essais = new Map();
function trop(req) {
  const ip = req.socket.remoteAddress, now = Date.now();
  const l = (essais.get(ip) || []).filter((t) => now - t < 60000); l.push(now); essais.set(ip, l);
  return l.length > 10;
}

/* ---------- Validation ---------- */
function validerSeance(b, nom, niveau) {
  const c = {};
  const e = [];
  const int = (v) => (typeof v === "number" && Number.isFinite(v) ? v : NaN);
  if (!["indoor", "outdoor"].includes(b.categorie)) e.push("categorie");
  if (!TYPES.includes(b.type)) e.push("type");
  const maintenant = new Date();
  const today = `${maintenant.getFullYear()}-${String(maintenant.getMonth() + 1).padStart(2, "0")}-${String(maintenant.getDate()).padStart(2, "0")}`;
  const dateSeance = typeof b.date === "string" ? new Date(`${b.date}T00:00:00Z`) : null;
  const dateValide = typeof b.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(b.date)
    && dateSeance && !Number.isNaN(dateSeance.getTime()) && dateSeance.toISOString().slice(0, 10) === b.date;
  if (!dateValide || b.date > today) e.push("date");
  const duree = int(b.dureeSec), dist = int(b.distanceM), cad = int(b.cadence);
  if (!(duree >= 1 && duree <= 36000)) e.push("min");
  if (!(dist >= 100 && dist <= 60000)) e.push("dist");
  if (b.cadence != null && !(cad >= 10 && cad <= 60)) e.push("cad");
  const outdoor = b.categorie === "outdoor";
  if (outdoor) {
    if (typeof b.parcours !== "string" || b.parcours.trim().length < 3 || b.parcours.length > 60) e.push("parcours");
    if (!BATEAUX.includes(b.bateau)) e.push("bateau");
    if (b.meteo && !METEOS.includes(b.meteo)) e.push("meteo");
  }
  if (b.notes != null && (typeof b.notes !== "string" || b.notes.length > 200)) e.push("notes");
  if (b.c2id != null && !/^\d{1,20}$/.test(String(b.c2id))) e.push("c2id");
  if (e.length) return { e };
  Object.assign(c, {
    membre: nom, niveau, categorie: b.categorie, type: b.type, date: b.date, dureeSec: Math.round(duree), distanceM: Math.round(dist), cadence: b.cadence == null ? null : Math.round(cad),
    splitSec: Math.round((duree / dist) * 500 * 10) / 10,
    meteo: outdoor ? b.meteo || "Non précisée" : "Intérieur", parcours: outdoor ? b.parcours.trim() : "Salle d'ergomètres",
    bateau: outdoor ? b.bateau : "Ergomètre", notes: (b.notes || "").trim(),
  });
  if (b.c2id != null) c.c2id = String(b.c2id);
  return { c };
}


/* ---------- Ajout en lot (import CSV et synchro Concept2) ---------- */
function ajouterSeances(u, liste) {
  let ajoutees = 0, doublons = 0; const refusees = [];
  liste.forEach((b, i) => {
    const r = validerSeance(b || {}, u.nom, u.niveau);
    if (r.e) { refusees.push({ ligne: i + 1, champs: r.e }); return; }
    const s = r.c;
    const existe = db.seances.some((x) => x.membre === u.nom && ((s.c2id && x.c2id === s.c2id) || (x.date === s.date && x.dureeSec === s.dureeSec && x.distanceM === s.distanceM)));
    if (existe) { doublons++; return; }
    db.seances.push({ id: db.prochainId++, ...s }); ajoutees++;
  });
  if (ajoutees) sauver();
  return { ajoutees, doublons, refusees };
}

/* ---------- Logbook Concept2 (OAuth2). Variables d'environnement :
   C2_CLIENT_ID, C2_CLIENT_SECRET (clés à demander à Concept2), C2_BASE (défaut https://log.concept2.com), C2_REDIRECT.
   Les noms de routes et de champs de l'API sont écrits d'après la documentation publique : à revérifier avec ta clé. ---------- */
const C2 = {
  id: process.env.C2_CLIENT_ID || "", secret: process.env.C2_CLIENT_SECRET || "",
  base: (process.env.C2_BASE || "https://log.concept2.com").replace(/\/$/, ""),
  redirect: process.env.C2_REDIRECT || `http://localhost:${PORT}/api/concept2/callback`,
};
C2.configure = !!(C2.id && C2.secret);
const etatsOAuth = new Map();
async function jetonC2(params) {
  const r = await fetch(`${C2.base}/oauth/access_token`, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" },
    body: new URLSearchParams({ client_id: C2.id, client_secret: C2.secret, ...params }), signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw new Error("échange de jeton refusé (HTTP " + r.status + ")");
  const j = await r.json();
  return { access: j.access_token, refresh: j.refresh_token, exp: Date.now() + (Number(j.expires_in) || 3600) * 1000 - 60000 };
}
async function callbackC2(req, res, url) {
  const fin = (ok) => { res.writeHead(302, { Location: `/?c2=${ok ? "ok" : "erreur"}#importer`, ...EN_TETES }); res.end(); };
  const st = etatsOAuth.get(url.searchParams.get("state") || ""); etatsOAuth.delete(url.searchParams.get("state") || "");
  const code = url.searchParams.get("code");
  if (!st || st.exp < Date.now() || !code) return fin(false);
  const u = db.users.find((x) => x.id === st.uid); if (!u) return fin(false);
  try { u.c2 = { ...(await jetonC2({ grant_type: "authorization_code", code, redirect_uri: C2.redirect })), derniere: null }; sauver(); return fin(true); }
  catch (e) { console.error("Concept2 :", e.message); return fin(false); }
}
async function synchroniserC2(u) {
  if (u.c2.exp < Date.now()) { const n = await jetonC2({ grant_type: "refresh_token", refresh_token: u.c2.refresh }); u.c2 = { ...u.c2, ...n }; }
  const bruts = [];
  for (let page = 1; page <= 20; page++) {
    const r = await fetch(`${C2.base}/api/users/me/results?type=rower&number=250&page=${page}`, { headers: { Authorization: "Bearer " + u.c2.access, Accept: "application/vnd.c2logbook.v1+json" }, signal: AbortSignal.timeout(15000) });
    if (!r.ok) throw new Error("lecture des résultats refusée (HTTP " + r.status + ")");
    const j = await r.json(); bruts.push(...(j.data || []));
    const tp = j.meta && j.meta.pagination && j.meta.pagination.total_pages;
    if (!tp || page >= tp) break;
  }
  const liste = bruts.map((x) => {
    const dist = Number(x.distance), dur = Math.round(Number(x.time) / 10);
    return { c2id: x.id, categorie: "indoor", type: /interval/i.test(x.workout_type || "") ? "Intervalles" : dist <= 2000 ? "Sprint" : "Endurance",
      date: String(x.date || "").slice(0, 10), dureeSec: dur, distanceM: dist, cadence: x.stroke_rate || null,
      notes: ["Concept2", x.comments].filter(Boolean).join(" · ").slice(0, 200) };
  });
  const r = ajouterSeances(u, liste);
  u.c2.derniere = new Date().toISOString(); sauver();
  return { ...r, total: bruts.length };
}

/* ---------- API ---------- */
async function api(req, res, url) {
  const { pathname } = url; const m = req.method;
  if (pathname === "/api/health" && m === "GET") return json(res, 200, { ok: true, membres: db.users.length, max: MAX_MEMBRES });
  if (pathname === "/api/seances" && m === "GET") return json(res, 200, db.seances.map(({ c2id, ...s }) => s)); // lecture publique : écran TV du club
  if (pathname === "/api/me" && m === "GET") { const u = utilisateur(req); return json(res, 200, u ? publicUser(u) : null); } // 200 + null : pas d'erreur 401 dans la console au chargement
  if (pathname === "/api/concept2/callback" && m === "GET") return await callbackC2(req, res, url);
  if (pathname === "/api/concept2/status" || pathname === "/api/concept2/connect") { /* GET connectés : traités plus bas */ }
  else if (m !== "POST" && m !== "PUT" && m !== "DELETE") return erreur(res, 405, "Méthode non autorisée");
  if (m !== "DELETE" && m !== "GET" && !/^application\/json/.test(req.headers["content-type"] || "")) return erreur(res, 415, "JSON attendu");

  if (pathname === "/api/register" && m === "POST") {
    if (trop(req)) return erreur(res, 429, "Trop d'essais, réessaie dans une minute.");
    const b = await lireCorps(req);
    const nom = String(b.nom || "").trim(), mdp = String(b.motdepasse || ""), club = String(b.club || "").trim() || "Mon club";
    const champs = {};
    if (nom.length < 2 || nom.length > 30 || !/^[\p{L}\p{N} .'_-]+$/u.test(nom)) champs.nom = "2 à 30 caractères : lettres, chiffres, espace, . ' _ -";
    if (mdp.length < 8 || mdp.length > 100) champs.motdepasse = "Au moins 8 caractères.";
    if (club.length > 40) champs.club = "40 caractères au maximum.";
    if (!NIVEAUX.includes(b.niveau)) champs.niveau = "Choisis un niveau.";
    if (Object.keys(champs).length) return erreur(res, 400, "Vérifie les champs.", champs);
    if (db.users.some((u) => u.nom.toLowerCase() === nom.toLowerCase())) return erreur(res, 409, "Ce nom d'utilisateur est déjà pris.", { nom: "Déjà pris." });
    if (db.users.length >= MAX_MEMBRES) return erreur(res, 403, `Le club est complet (${MAX_MEMBRES} membres au maximum).`);
    const u = { id: crypto.randomUUID(), nom, niveau: b.niveau, club, ...hacher(mdp) };
    db.users.push(u);
    return json(res, 201, publicUser(u), ouvrirSession(req, res, u));
  }
  if (pathname === "/api/login" && m === "POST") {
    if (trop(req)) return erreur(res, 429, "Trop d'essais, réessaie dans une minute.");
    const b = await lireCorps(req);
    const u = db.users.find((x) => x.nom.toLowerCase() === String(b.nom || "").trim().toLowerCase());
    const bon = u && typeof b.motdepasse === "string" && verifier(b.motdepasse, u);
    if (!bon) return erreur(res, 401, "Nom d'utilisateur ou mot de passe incorrect.");
    return json(res, 200, publicUser(u), ouvrirSession(req, res, u));
  }
  if (pathname === "/api/logout" && m === "POST") {
    const t = cookie(req, "sid"); if (t) { delete db.sessions[sha(t)]; sauver(); }
    return json(res, 200, { ok: true }, { "Set-Cookie": "sid=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0" });
  }

  const u = utilisateur(req);
  if (!u) return erreur(res, 401, "Connecte-toi pour continuer.");
  if (pathname === "/api/seances" && m === "POST") {
    const r = validerSeance(await lireCorps(req), u.nom, u.niveau);
    if (r.e) return erreur(res, 400, "Séance invalide.", Object.fromEntries(r.e.map((k) => [k, "Valeur invalide."])));
    const s = { id: db.prochainId++, ...r.c }; db.seances.push(s); sauver();
    return json(res, 201, s);
  }

  if (pathname === "/api/seances/import" && m === "POST") {
    const b = await lireCorps(req, 300000);
    if (!Array.isArray(b.seances) || b.seances.length < 1 || b.seances.length > 500) return erreur(res, 400, "Entre 1 et 500 séances par import.");
    const r = ajouterSeances(u, b.seances);
    return json(res, 200, r);
  }
  if (pathname === "/api/concept2/status" && m === "GET") return json(res, 200, { configure: C2.configure, lie: !!u.c2, derniere: (u.c2 && u.c2.derniere) || null });
  if (pathname === "/api/concept2/connect" && m === "GET") {
    if (!C2.configure) return erreur(res, 503, "Le serveur n'a pas de clé Concept2 (voir README).");
    const state = crypto.randomBytes(16).toString("hex");
    etatsOAuth.set(state, { uid: u.id, exp: Date.now() + 600000 });
    const q = new URLSearchParams({ client_id: C2.id, scope: "user:read,results:read", response_type: "code", redirect_uri: C2.redirect, state });
    res.writeHead(302, { Location: `${C2.base}/oauth/authorize?${q}`, ...EN_TETES }); return res.end();
  }
  if (pathname === "/api/concept2/sync" && m === "POST") {
    if (!u.c2) return erreur(res, 409, "Compte Concept2 non relié.");
    try { return json(res, 200, await synchroniserC2(u)); }
    catch (er) { return erreur(res, 502, "Concept2 : " + er.message); }
  }
  if (pathname === "/api/concept2/disconnect" && m === "POST") { delete u.c2; sauver(); return json(res, 200, { ok: true }); }
  const mm = pathname.match(/^\/api\/seances\/(\d+)$/);
  if (mm && (m === "PUT" || m === "DELETE")) {
    const i = db.seances.findIndex((s) => String(s.id) === mm[1]);
    if (i < 0) return erreur(res, 404, "Séance introuvable.");
    if (db.seances[i].membre !== u.nom) return erreur(res, 403, "Tu ne peux modifier que tes propres séances.");
    if (m === "DELETE") { db.seances.splice(i, 1); sauver(); return json(res, 200, { ok: true }); }
    const r = validerSeance(await lireCorps(req), u.nom, u.niveau);
    if (r.e) return erreur(res, 400, "Séance invalide.", Object.fromEntries(r.e.map((k) => [k, "Valeur invalide."])));
    db.seances[i] = { id: db.seances[i].id, ...r.c }; sauver();
    return json(res, 200, db.seances[i]);
  }
  return erreur(res, 404, "Route inconnue");
}

/* ---------- Fichiers statiques ---------- */
const TYPES_MIME = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml" };
const AUTORISES = /^\/(index\.html|style\.css|design-[bcd]\.css|icones\/[\w-]+\.svg|data\.json|js\/[\w-]+\.js)$/;
const cacheGz = new Map();
function statique(req, res, pathname) {
  if (pathname === "/") pathname = "/index.html";
  if (!AUTORISES.test(pathname)) { res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8", ...EN_TETES }); return res.end("Introuvable"); }
  const f = path.join(ROOT, pathname);
  let st; try { st = fs.statSync(f); } catch (e) { res.writeHead(404, EN_TETES); return res.end("Introuvable"); }
  const etag = `"${st.mtimeMs.toString(36)}-${st.size}"`;
  const h = { "Content-Type": TYPES_MIME[path.extname(f)] || "application/octet-stream", "Cache-Control": "no-cache", ETag: etag, Vary: "Accept-Encoding", ...EN_TETES };
  if (req.headers["if-none-match"] === etag) { res.writeHead(304, h); return res.end(); }
  let corps = fs.readFileSync(f);
  if (/gzip/.test(req.headers["accept-encoding"] || "")) {
    const k = pathname + etag; if (!cacheGz.has(k)) cacheGz.set(k, zlib.gzipSync(corps));
    corps = cacheGz.get(k); h["Content-Encoding"] = "gzip";
  }
  res.writeHead(200, h); res.end(corps);
}

http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://x");
    if (url.pathname.startsWith("/api/")) return await api(req, res, url);
    if (req.method !== "GET" && req.method !== "HEAD") { res.writeHead(405, EN_TETES); return res.end(); }
    statique(req, res, url.pathname);
  } catch (e) {
    if (!res.headersSent) erreur(res, e.code === 413 || e.code === 400 ? e.code : 500, e.code ? e.message : "Erreur serveur");
    else res.end();
    if (!e.code) console.error(e);
  }
}).listen(PORT, () => console.log(`AvironLog sur http://localhost:${PORT}  (membres de démo : mot de passe « ${MDP_DEMO} »)`));
