/* Solo para la demo: hace de servidor del panel dentro del navegador. */
(function () {
  "use strict";
  var X = window.LOY_DEMO_DATOS, YO = { u: "demo", n: "Loytravel", main: true };
  var error = function (m) { throw new Error(m); };
  var meta = function (v, c) { return { v: v, at: Date.now(), q: YO.n, c: c }; };
  var usuarios = function (d) { return { users: [YO].concat(d.users) }; };
  var R = {
    "GET /api/content": function (d) { return { content: X.contenido(d), meta: d.v, user: YO }; },
    "PUT /api/content": function (d, b) {
      if (b.base !== d.v.v) { var e = new Error("Se guardaron cambios en otra pestaña."); e.status = 409; e.d = { content: X.contenido(d), meta: d.v }; throw e; }
      var m = meta(Math.random().toString(36).slice(2, 14), b.cambios); X.guardar(d, b.content, m); return { meta: m };
    },
    "GET /api/historial": function (d) { return { hist: d.hist }; },
    "POST /api/historial": function (d, b) {
      var c = b.v === "0" ? null : X.contenido(d, b.v), m; if (b.v !== "0" && !c) error("Esa versión ya no está guardada.");
      m = meta(c ? Math.random().toString(36).slice(2, 14) : "0", c ? "Volvió a una versión anterior" : "Volvió al contenido original"); X.guardar(d, c, m); return { content: c, meta: m };
    },
    "GET /api/usuarios": usuarios,
    "POST /api/usuarios": function (d, b) {
      var u = String(b.u).trim().toLowerCase(); if (!/^[a-z0-9._@+-]{3,60}$/.test(u)) error("El usuario va sin espacios ni acentos, con 3 letras o más. También puede ser un mail.");
      if (String(b.pass).length < 10) error("La contraseña tiene que tener 10 caracteres o más.");
      d.users = d.users.filter(function (x) { return x.u !== u; }).concat({ u: u, n: String(b.n).trim() }); X.otros(d); return usuarios(d); // la contraseña no se guarda
    },
    "DELETE /api/usuarios": function (d, b) { d.users = d.users.filter(function (x) { return x.u !== b.u; }); X.otros(d); return usuarios(d); },
    "POST /api/clave": function () { error("En la demo no hay contraseñas. En la versión final se cambia desde acá."); },
    "POST /api/logout": function () { sessionStorage.removeItem("loy_demo"); return {}; }
  };
  window.LOY_DEMO = {
    api: function (m, url, b) {
      if (url === "/api/upload") return new Promise(function (ok, mal) { var r = new FileReader(); r.onload = function () { ok({ url: r.result }); }; r.onerror = function () { mal(new Error("No se pudo leer la foto.")); }; r.readAsDataURL(b); });
      return new Promise(function (ok) { ok(R[m + " " + url](X.leer(), b)); });
    },
    inicio: function (abrir) {
      document.getElementById("demoEntrar").addEventListener("click", function () { sessionStorage.setItem("loy_demo", "1"); abrir(); });
      document.getElementById("demoBorrar").addEventListener("click", function () { if (confirm("¿Volver la demo al contenido original? Se borran los cambios hechos en este navegador.")) { X.borrar(); window.LOY_DEMO_LISTO = true; location.reload(); } });
      if (sessionStorage.getItem("loy_demo")) abrir();
    }
  };
})();
