/* Solo para la demo: lo guardado en el panel queda en este navegador (en la versión final viene de /api/datos). */
(function () {
  "use strict";
  var K = "loy_demo", IMG = "loy_demo_img", MAX = 6;
  var leer = function (k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  var usa = function (o, n) { return JSON.stringify(o).indexOf("demo-img:" + n + '"') > -1; };
  // Las fotos subidas se guardan una sola vez, aunque estén en varias versiones del historial
  function conFotos(c) { var im = leer(IMG, {}); return c && JSON.parse(JSON.stringify(c), function (k, v) { return typeof v === "string" && v.slice(0, 9) === "demo-img:" ? im[v.slice(9)] || "" : v; }); }
  function sinFotos(c, im) {
    return JSON.parse(JSON.stringify(c), function (k, v) {
      if (typeof v !== "string" || v.slice(0, 11) !== "data:image/") return v;
      for (var n in im) if (im[n] === v) return "demo-img:" + n;
      n = Date.now().toString(36) + Math.random().toString(36).slice(2, 7); im[n] = v; return "demo-img:" + n;
    });
  }
  window.LOY_DEMO_DATOS = {
    leer: function () { return leer(K, { v: { v: "0" }, hist: [], vers: {}, users: [] }); },
    contenido: function (d, v) { return conFotos(d.vers[v || d.v.v] || null); },
    guardar: function (d, content, meta) {
      var im = leer(IMG, {}); d.v = meta;
      if (content) d.vers[meta.v] = sinFotos(content, im);
      d.hist.unshift(meta); d.hist = d.hist.slice(0, MAX);
      for (var v in d.vers) if (!d.hist.some(function (h) { return h.v === v; })) delete d.vers[v];
      for (var n in im) if (!usa(d.vers, n)) delete im[n];
      try { localStorage.setItem(IMG, JSON.stringify(im)); localStorage.setItem(K, JSON.stringify(d)); }
      catch (e) { throw new Error("En la demo entran pocas fotos porque se guardan en este navegador. Probá con menos."); }
    },
    otros: function (d) { localStorage.setItem(K, JSON.stringify(d)); },
    borrar: function () { Object.keys(localStorage).forEach(function (k) { if (/^loy_/.test(k)) localStorage.removeItem(k); }); }
  };
  var d = window.LOY_DEMO_DATOS.leer(), c = window.LOY_DEMO_DATOS.contenido(d);
  if (c) window.LOY_SAVED = c;
})();
