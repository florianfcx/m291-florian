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
function lireCorps(req) {
  return new Promise((ok, ko) => {
    let n = 0; const morceaux = [];
    req.on("data", (c) => { n += c.length; if (n > 20000) { ko(Object.assign(new Error("Requête trop grande"), { code: 413 })); req.destroy(); } else morceaux.push(c); });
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
  const today = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
  if (typeof b.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(b.date) || isNaN(Date.parse(b.date)) || b.date > today) e.push("date");
  const duree = int(b.dureeSec), dist = int(b.distanceM), cad = int(b.cadence);
  if (!(duree >= 1 && duree <= 36000)) e.push("min");
  if (!(dist >= 100 && dist <= 60000)) e.push("dist");
  if (!(cad >= 10 && cad <= 60)) e.push("cad");
  const outdoor = b.categorie === "outdoor";
  if (outdoor) {
    if (typeof b.parcours !== "string" || b.parcours.trim().length < 3 || b.parcours.length > 60) e.push("parcours");
    if (!BATEAUX.includes(b.bateau)) e.push("bateau");
    if (b.meteo && !METEOS.includes(b.meteo)) e.push("meteo");
  }
  if (b.notes != null && (typeof b.notes !== "string" || b.notes.length > 200)) e.push("notes");
  if (e.length) return { e };
  Object.assign(c, {
    membre: nom, niveau, categorie: b.categorie, type: b.type, date: b.date, dureeSec: Math.round(duree), distanceM: Math.round(dist), cadence: Math.round(cad),
    splitSec: Math.round((duree / dist) * 500 * 10) / 10,
    meteo: outdoor ? b.meteo || "Non précisée" : "Intérieur", parcours: outdoor ? b.parcours.trim() : "Salle d'ergomètres",
    bateau: outdoor ? b.bateau : "Ergomètre", notes: (b.notes || "").trim(),
  });
  return { c };
}

/* ---------- API ---------- */
async function api(req, res, url) {
  const { pathname } = url; const m = req.method;
  if (pathname === "/api/health" && m === "GET") return json(res, 200, { ok: true, membres: db.users.length, max: MAX_MEMBRES });
  if (pathname === "/api/seances" && m === "GET") return json(res, 200, db.seances); // lecture publique : écran TV du club
  if (pathname === "/api/me" && m === "GET") { const u = utilisateur(req); return json(res, 200, u ? publicUser(u) : null); } // 200 + null : pas d'erreur 401 dans la console au chargement
  if (m !== "POST" && m !== "PUT" && m !== "DELETE") return erreur(res, 405, "Méthode non autorisée");
  if (m !== "DELETE" && !/^application\/json/.test(req.headers["content-type"] || "")) return erreur(res, 415, "JSON attendu");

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
const AUTORISES = /^\/(index\.html|style\.css|design-[abc]\.css|favicon\.svg|data\.json|js\/[\w-]+\.js)$/;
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
