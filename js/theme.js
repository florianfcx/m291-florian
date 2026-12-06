/* Appliqué avant l'affichage : thème (clair/sombre) et design (A, B, C ou D).
   Sans choix enregistré : thème du système et design D (Régate). On peut aussi forcer un design avec ?design=b */
(function () {
  var racine = document.documentElement;
  try {
    var t = JSON.parse(localStorage.getItem("avironlog-theme"));
    if (t === "light" || t === "dark") racine.dataset.theme = t;
  } catch (e) { /* stockage indisponible */ }
  var d = "d";
  try {
    var q = new URLSearchParams(location.search).get("design");
    if (q && /^[abcd]$/.test(q)) localStorage.setItem("avironlog-design", JSON.stringify(q));
    var v = JSON.parse(localStorage.getItem("avironlog-design"));
    if (v && /^[abcd]$/.test(v)) d = v;
  } catch (e) { var m = /[?&]design=([abcd])/.exec(location.search); if (m) d = m[1]; }
  racine.dataset.design = d;
  if (d !== "a") {
    var l = document.createElement("link"); l.rel = "stylesheet"; l.id = "design-css"; l.href = "design-" + d + ".css";
    document.head.appendChild(l);
  }
})();
