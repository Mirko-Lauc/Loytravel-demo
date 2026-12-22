/* Panel de Loytravel. C = lo que se está editando · B = lo publicado · meta = versión publicada.
   En la demo, js/demo-api.js define LOY_DEMO y todo queda en el navegador. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var clone = function (o) { return JSON.parse(JSON.stringify(o)); };
  var same = function (a, b) { return JSON.stringify(a) === JSON.stringify(b); };
  var esc = function (v) { return String(v == null ? "" : v).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var norm = function (s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); };
  var DEMO = window.LOY_DEMO, LISTAS = ["DESTINOS", "PROMOS", "PORTAL", "OPINIONES", "EQUIPO", "FAQ", "GALERIA"];
  var DEF = { textos: clone(window.LOY_TEXTOS), WA: window.LOY_WA };
  LISTAS.forEach(function (k) { DEF[k] = clone(window["LOY_" + k]); });
  var B = clone(DEF), C = clone(DEF), meta = { v: "0" }, yo = null, hist = [], tab = "inicio", abierto = null, busca = "", region = "", errores = {}, ocupado = false;
  var cont = $("content"), hoy = window.LOY_hoy();
  // Contenido guardado sobre el original: así, si la web suma un texto nuevo, aparece solo
  function completo(s) {
    var o = clone(DEF);
    if (s) { Object.assign(o.textos, s.textos || {}); LISTAS.concat("WA").forEach(function (k) { if (s[k] != null) o[k] = clone(s[k]); }); }
    return o;
  }

  /* ---------- Íconos ---------- */
  var IC = { inicio: "M4 11l8-7 8 7v9h-5v-6H9v6H4z", portada: "M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4", destinos: "M12 21s7-6.500 7-11.500a7 7 0 0 0-14 0C5 14.500 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z",
    clubes: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 8l4 3-1.500 4.500h-5L8 11zM12 3v5M20.500 10l-4.500 1M17.500 19l-3-3.500M6.500 19l3-3.500M3.500 10 8 11", promos: "M4 12V4h8l8 8-8 8zM8.500 8.500h.01", galeria: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
    portal: "M4 6h16v12H4zM10 9.500v5l4.500-2.500z", nosotros: "M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM3 20c0-3.500 2.500-6 6-6s6 2.500 6 6M16 4.500a3.500 3.500 0 0 1 0 6.500M17.500 14.500c2.200.8 3.500 2.800 3.500 5.500", equipo: "M5 12a7 7 0 0 1 14 0M4 12h3v6H4zM17 12h3v6h-3zM19 18c0 2-2 3-5 3",
    opiniones: "M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12h5", faq: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.400-1 .8-1 1.700M12 16.500h.01", secciones: "M4 6h10M18 6h2M4 12h3M11 12h9M4 18h9M17 18h3M16 4v4M9 10v4M15 16v4",
    contacto: "M5 4h4l1.500 5-2.500 1.500a12 12 0 0 0 5.500 5.500L15 13.500l5 1.500v4c0 .5-.5 1-1 1C10.500 20 4 13.500 4 5c0-.5.5-1 1-1z", historial: "M4 12a8 8 0 1 0 2.500-5.800L4 8.500M4 4v4.500h4.500M12 8v4.500l3 2", usuarios: "M15 9a4 4 0 1 0-4.500 4L4 19.500V21h3v-2h2v-2h2l1.500-4A4 4 0 0 0 15 9zM12 8.500h.01",
    sube: "M12 19V6M6 11l6-6 6 6", baja: "M12 5v13M6 13l6 6 6-6", ve: "M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", nove: "M4 4l16 16M9.500 6c.8-.3 1.600-.5 2.500-.5 6 0 9.500 6.500 9.500 6.500a17 17 0 0 1-3 3.700M6 8a16 16 0 0 0-3.500 4S6 18.500 12 18.500c1.200 0 2.300-.2 3.200-.6M10 10a3 3 0 0 0 4 4", x: "M6 6l12 12M18 6 6 18", abre: "M7 10l5 5 5-5" };
  var ico = function (n) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + IC[n] + '"/></svg>'; };

  /* ---------- Menú ---------- */
  var TABS = [["inicio", "Resumen"], ["", "Contenido"], ["portada", "Portada"], ["destinos", "Destinos"], ["clubes", "Clubes"], ["promos", "Promociones"], ["galeria", "Galería"], ["portal", "Portal digital"], ["nosotros", "Quiénes somos"], ["equipo", "Equipo de ventas"], ["opiniones", "Opiniones"], ["faq", "Preguntas y pagos"],
    ["", "General"], ["secciones", "Secciones y textos"], ["contacto", "Contacto y WhatsApp"], ["historial", "Historial"], ["usuarios", "Usuarios y contraseña"]];
  var TIT = {}; TABS.forEach(function (t) { TIT[t[0]] = t[1]; });
  // Dónde queda cada sección en la web (para la vista previa)
  var ANCLA = { portada: "inicio", destinos: "destinos", clubes: "clubes", promos: "promos", galeria: "galeria", portal: "portal", nosotros: "nosotros", equipo: "equipo", opiniones: "opiniones", faq: "faq", secciones: "como", contacto: "contacto" };
  $("tabs").innerHTML = TABS.map(function (t) { return t[0] ? '<a href="#' + t[0] + '" data-t="' + t[0] + '">' + ico(t[0]) + "<span>" + t[1] + "</span><em hidden></em></a>" : "<h2>" + t[1] + "</h2>"; }).join("");

  /* ---------- Servidor ---------- */
  function api(method, url, body) {
    if (DEMO) return DEMO.api(method, url, body);
    var opt = { method: method, credentials: "same-origin", headers: { "X-Loy": "1" } }, foto = body instanceof Blob;
    if (body !== undefined) { opt.headers["Content-Type"] = foto ? body.type : "application/json"; opt.body = foto ? body : JSON.stringify(body); }
    return fetch(url, opt).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (r.ok) return d;
        var e = new Error(d.error || "No se pudo conectar. Probá de nuevo en un rato."); e.status = r.status; e.d = d;
        if (r.status === 401 && url !== "/api/login") ingreso("Tu sesión terminó. Entrá de nuevo: lo que estabas cambiando sigue acá.");
        throw e;
      });
    }, function () { throw new Error("No hay conexión. Revisá internet y probá de nuevo."); });
  }

  /* ---------- Avisos ---------- */
  var toast = $("toast");
  function decir(msg, boton, fn) {
    toast.innerHTML = "<span>" + esc(msg) + "</span>" + (boton ? '<button type="button">' + boton + "</button>" : "");
    if (boton) toast.querySelector("button").onclick = function () { toast.classList.remove("is-on"); fn(); };
    toast.classList.add("is-on"); clearTimeout(decir.t); decir.t = setTimeout(function () { toast.classList.remove("is-on"); }, boton ? 8000 : 4200);
  }
  // Pregunta con botones: devuelve el valor del botón tocado, o null si se cierra
  function preguntar(t, x, botones) {
    return new Promise(function (ok) {
      var d = $("dlg"), r = null;
      $("dlgT").textContent = t; $("dlgX").textContent = x;
      $("dlgB").innerHTML = botones.map(function (b, i) { return '<button type="button" class="b' + (i ? "" : " b--main") + '" data-v="' + b[0] + '">' + esc(b[1]) + "</button>"; }).join("");
      $("dlgB").onclick = function (e) { var b = e.target.closest("[data-v]"); if (b) { r = b.dataset.v; d.close(); ok(r); } };
      d.onclose = function () { ok(r); };
      d.showModal();
    });
  }
  function cuando(ms) {
    var f = new Date(ms), h = f.toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit", hour12: false }), dias = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(ms).setHours(0, 0, 0, 0)) / 864e5);
    return (dias === 0 ? "Hoy" : dias === 1 ? "Ayer" : "El " + f.toLocaleDateString("es-AR", { day: "numeric", month: "long" })) + " a las " + h;
  }

  /* ---------- Qué cambió ---------- */
  var DE = { hero: "portada", banner: "portada", dest: "destinos", clubes: "clubes", incl: "clubes", promos: "promos", gal: "galeria", portal: "portal", nos: "nosotros", pilar: "nosotros", equipo: "equipo", op: "opiniones", faq: "faq", pagos: "faq", contacto: "contacto", legal: "contacto" };
  var DEL = { DESTINOS: "destinos", PROMOS: "promos", PORTAL: "portal", OPINIONES: "opiniones", EQUIPO: "equipo", FAQ: "faq", GALERIA: "galeria", WA: "contacto" };
  function partes(a, b) { // unidades que difieren: listas enteras y texto por texto
    var r = LISTAS.concat("WA").filter(function (k) { return !same(a[k], b[k]); });
    Object.keys(Object.assign({}, a.textos, b.textos)).forEach(function (k) { if ((a.textos[k] || "") !== (b.textos[k] || "")) r.push("t:" + k); });
    return r;
  }
  function tabDe(p) {
    if (p === "DESTINOS") { // clubes y destinos comparten la lista
      var f = function (x) { return x.filter(function (d) { return d.region === "deportes"; }); };
      return same(f(B.DESTINOS), f(C.DESTINOS)) ? "destinos" : same(B.DESTINOS.filter(function (d) { return d.region !== "deportes"; }), C.DESTINOS.filter(function (d) { return d.region !== "deportes"; })) ? "clubes" : "destinos";
    }
    return DEL[p] || DE[p.slice(2).replace(/^foco\./, "").split(".")[0]] || "secciones";
  }
  function tabsCambiadas(l) { var r = []; l.forEach(function (p) { var t = tabDe(p); if (r.indexOf(t) < 0) r.push(t); }); return r; }
  var nombres = function (l) { return tabsCambiadas(l).map(function (t) { return TIT[t]; }); };
  var pend = [];
  function estado() {
    pend = partes(B, C); var ts = tabsCambiadas(pend), hay = pend.length > 0;
    $("save").disabled = !hay || ocupado; $("save").textContent = ocupado ? "Guardando…" : hay ? "Guardar cambios •" : "Guardar cambios";
    $("estado").textContent = hay ? "Sin guardar: " + nombres(pend).join(", ") : meta.at ? "Todo publicado. Último guardado: " + cuando(meta.at).toLowerCase() : "Todo publicado";
    $("estado").classList.toggle("is-on", hay);
    document.querySelectorAll("#tabs a").forEach(function (a) { var on = ts.indexOf(a.dataset.t) > -1; a.classList.toggle("is-mod", on); a.title = on ? "Tiene cambios sin guardar" : ""; });
  }
  // Borrador: si se corta internet, se cierra la pestaña o vence la sesión, no se pierde nada
  var clave = function () { return "loy_borrador:" + (yo ? yo.u : ""); };
  function guardarBorrador() {
    try { if (pend.length) localStorage.setItem(clave(), JSON.stringify({ at: Date.now(), B: B, C: C })); else localStorage.removeItem(clave()); } catch (e) { /* sin lugar: el aviso al cerrar la pestaña sigue */ }
  }
  function toco() { clearTimeout(toco.t); toco.t = setTimeout(function () { estado(); guardarBorrador(); }, 250); if (!pend.length) { $("save").disabled = ocupado; } }
  function yaToco() { clearTimeout(toco.t); estado(); guardarBorrador(); }

  /* ---------- Juntar cambios de dos personas ----------
     Lo que cambió uno solo se conserva. Si los dos tocaron lo mismo, se pregunta. */
  function juntar(base, mio, suyo, quien) {
    var mios = partes(base, mio), suyos = partes(base, suyo), out = clone(suyo);
    var choque = mios.filter(function (p) { return suyos.indexOf(p) > -1 && partes(mio, suyo).indexOf(p) > -1; });
    function poner(l) { l.forEach(function (p) { if (p.slice(0, 2) === "t:") out.textos[p.slice(2)] = mio.textos[p.slice(2)] || ""; else out[p] = clone(mio[p]); }); }
    poner(mios.filter(function (p) { return choque.indexOf(p) < 0; }));
    if (!choque.length) return Promise.resolve(out);
    return preguntar("Dos personas cambiaron lo mismo", "Mientras editabas, " + (quien || "otra persona") + " guardó cambios en: " + nombres(choque).join(", ") + ". ¿Qué versión dejamos en esa parte? El resto de los cambios se conserva.", [["mio", "La mía"], ["suyo", "La de " + (quien || "la otra persona")]]).then(function (r) {
      if (!r) return null;
      if (r === "mio") poner(choque);
      return out;
    });
  }

  /* ---------- Ingreso ---------- */
  function ingreso(msg) {
    document.querySelectorAll("dialog[open]").forEach(function (d) { d.close(); });
    $("app").hidden = true; $("login").hidden = false; $("loginMsg").textContent = msg || ""; $("pass").value = ""; $("user").focus();
  }
  function entrar(d) { // d: respuesta de /api/content
    var antes = yo; yo = d.user;
    $("login").hidden = true; $("app").hidden = false;
    $("quien").textContent = yo.n; document.querySelector('[data-t="usuarios"] span').textContent = yo.main ? "Usuarios y contraseña" : "Mi contraseña"; TIT.usuarios = yo.main ? "Usuarios y contraseña" : "Mi contraseña";
    var pub = completo(d.content), bor = null;
    if (antes && antes.u === yo.u && partes(B, C).length) bor = { B: B, C: C, sigue: true };
    else try { bor = JSON.parse(localStorage.getItem(clave()) || "null"); } catch (e) {}
    meta = d.meta;
    api("GET", "/api/historial").then(function (h) { hist = h.hist; pieMenu(); if (tab === "historial" || tab === "inicio") dibujar(); }).catch(function () {});
    if (!bor || !bor.C || !bor.B) { B = pub; C = clone(pub); return ruta(); }
    return juntar(completo(bor.B), completo(bor.C), pub, meta.q).then(function (r) {
      B = pub; C = r || clone(pub); ruta();
      if (r && !bor.sigue && pend.length) decir("Recuperamos cambios que no habías guardado (" + cuando(bor.at).toLowerCase() + ").", "Descartarlos", function () { C = clone(B); yaToco(); dibujar(); });
    });
  }
  function abrir() { return api("GET", "/api/content").then(entrar); }
  $("loginForm").addEventListener("submit", function (e) {
    e.preventDefault(); var b = $("enter"); b.disabled = true; b.textContent = "Entrando…"; $("loginMsg").textContent = "";
    api("POST", "/api/login", { user: $("user").value, pass: $("pass").value }).then(abrir)
      .catch(function (x) { $("loginMsg").textContent = x.message; }).then(function () { b.disabled = false; b.textContent = "Entrar"; $("pass").value = ""; });
  });
  $("verPass").addEventListener("change", function () { $("pass").type = this.checked ? "text" : "password"; });
  $("logout").addEventListener("click", function () {
    (pend.length ? preguntar("Tenés cambios sin guardar", "Si salís ahora no se publican. Quedan guardados en este dispositivo para cuando vuelvas a entrar.", [["sale", "Salir igual"], ["", "Seguir editando"]]) : Promise.resolve("sale")).then(function (r) {
      if (r !== "sale") return;
      guardarBorrador(); pend = [];
      api("POST", "/api/logout", {}).catch(function () {}).then(function () { yo = null; B = clone(DEF); C = clone(DEF); ingreso(""); });
    });
  });
  (DEMO ? DEMO.inicio(abrir) : fetch("/api/me", { credentials: "same-origin" }).then(function (r) { return r.json(); }).then(function (d) { if (d.logged) return abrir(); }).catch(function () {}));

  /* ---------- Rutas: textos "t:hero.t1", listas "DESTINOS.3.nombre", "WA" ---------- */
  function get(p) { return p.slice(0, 2) === "t:" ? C.textos[p.slice(2)] : p.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, C); }
  function set(p, v) {
    if (p.slice(0, 2) === "t:") C.textos[p.slice(2)] = v;
    else { var ks = p.split("."), u = ks.pop(); ks.reduce(function (o, k) { return o[k]; }, C)[u] = v; }
    delete errores[p]; toco();
  }
  var pFoco = function (p) { return p.slice(0, 2) === "t:" ? "t:foco." + p.slice(2) : p.replace(/\.\w+$/, ".foco"); };

  /* ---------- Campos ---------- */
  var nid = 0;
  function F(p, label, o) { // o: area, max, ph, help, tipo
    o = o || {}; var v = get(p) || "", id = "f" + ++nid, er = errores[p]; if (o.tipo === "wa" && /^\d{11,15}$/.test(v)) v = lindoWa(v);
    var at = ' id="' + id + '" data-p="' + p + '"' + (o.max ? ' maxlength="' + o.max + '"' : "") + (o.ph ? ' placeholder="' + esc(o.ph) + '"' : "") + (o.tipo ? ' data-tipo="' + o.tipo + '"' : "") + (er ? ' aria-invalid="true"' : "") + ' aria-describedby="' + id + 'h"';
    return '<div class="f"><label class="f__l" for="' + id + '">' + label + (o.max ? '<small data-cuenta="' + id + '">' + v.length + " de " + o.max + "</small>" : "") + "</label>" +
      (o.area ? "<textarea rows=\"" + o.area + '"' + at + ">" + esc(v) + "</textarea>" : '<input type="' + (o.tipo === "fecha" ? "date" : o.tipo === "mail" ? "email" : o.tipo === "tel" || o.tipo === "wa" ? "tel" : "text") + '"' + at + ' value="' + esc(v) + '">') +
      '<p class="f__h' + (er ? " is-bad" : "") + '" id="' + id + 'h">' + (er ? esc(er) : o.tipo === "wa" ? pintaWa(v, o.help) : o.help || "") + "</p></div>";
  }
  function Sel(p, label, ops, help) {
    var v = get(p), id = "f" + ++nid;
    return '<div class="f"><label class="f__l" for="' + id + '">' + label + '</label><select id="' + id + '" data-p="' + p + '">' + ops.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (o[0] === v ? " selected" : "") + ">" + esc(o[1]) + "</option>"; }).join("") + "</select>" + (help ? '<p class="f__h">' + help + "</p>" : "") + "</div>";
  }
  function Sw(p, label) { return '<label class="sw"><input type="checkbox" data-b="' + p + '"' + (get(p) ? " checked" : "") + "><i></i>" + label + "</label>"; }
  function Ver(s, label) { return '<label class="sw"><input type="checkbox" data-ver="' + s + '"' + (C.textos[s === "portal" ? "portal.ver" : "ver." + s] === "no" ? "" : " checked") + "><i></i>" + (label || "Mostrar esta sección en la web") + "</label>"; }
  function Foto(p, label, o) {
    o = o || {}; var v = get(p), f = (get(pFoco(p)) || "50% 50%").split(" ");
    return '<div class="f foto" data-foto="' + p + '" data-min="' + (o.min || 700) + '" data-vacia="' + esc(o.vacia || "Sin foto") + '"><span class="f__l">' + label + '</span><div class="foto__caja">' +
      (v ? '<div class="foto__p" tabindex="0" role="group" aria-label="Parte importante de la foto. Tocá un punto o movelo con las flechas."><img src="' + esc(v) + '" alt="" draggable="false"><i style="left:' + f[0] + ";top:" + f[1] + '"></i></div>' : '<p class="foto__n">' + (o.vacia || "Sin foto") + "</p>") + "</div>" +
      '<div class="foto__b"><button type="button" class="b b--s" data-cambiar="' + p + '">' + (v ? "Cambiar foto" : "Elegir foto") + "</button>" + (v && !o.fija ? '<button type="button" class="b b--s b--txt" data-sacar="' + p + '">Quitar</button>' : "") + "</div>" +
      '<p class="f__h' + (errores[p] ? " is-bad" : "") + '">' + (errores[p] ? esc(errores[p]) : v ? "Tocá en la foto la parte que siempre se tiene que ver." : "") + "</p></div>";
  }
  function Caja(t, h, sub) { return '<section class="caja">' + (t ? "<h2>" + t + "</h2>" : "") + (sub ? '<p class="nota">' + sub + "</p>" : "") + h + "</section>"; }
  var dos = function () { return '<div class="dos">' + [].join.call(arguments, "") + "</div>"; };

  /* ---------- WhatsApp: acepta el número como lo escriban ---------- */
  function normWa(v) {
    var mas = /^\s*(\+|00)/.test(v), d = String(v).replace(/\D/g, "").replace(/^00/, "");
    if (!d) return "";
    if (/^54/.test(d) && (mas || d.length > 11)) d = d.slice(2); else if (mas) return d;
    d = d.replace(/^9(?=\d{10})/, "").replace(/^0/, "");
    if (d.length === 12) d = d.replace(/^(11)15/, "$1").replace(/^(\d{3})15(?=\d{7}$)/, "$1").replace(/^(\d{4})15(?=\d{6}$)/, "$1");
    return d.length === 10 ? "549" + d : d;
  }
  function lindoWa(d) { var m = /^549(11|\d{3})(\d{3,4})(\d{4})$/.exec(d); return m ? "+54 9 " + m[1] + " " + m[2] + "-" + m[3] : "+" + d; }
  function pintaWa(v, help) {
    var d = normWa(v || ""); if (!d) return help || "";
    if (d.length < 11 || d.length > 15) return "Faltan o sobran números. Escribilo con la característica, por ejemplo 351 226 5069.";
    return "Queda así: <b>" + lindoWa(d) + '</b>. <a href="https://wa.me/' + d + '" target="_blank" rel="noopener">Probarlo</a>';
  }

  /* ---------- Listas ---------- */
  var REG = [["nacionales", "Nacionales (Argentina)"], ["brasil", "Brasil"], ["caribe", "Caribe"], ["latam", "Latinoamérica"], ["eeuu", "Estados Unidos"], ["europa", "Europa"], ["asia", "Asia"], ["cruceros", "Cruceros"], ["mundo", "África y Oceanía"], ["eventos", "Eventos (Fórmula 1, recitales…)"]];
  var reg = function (r) { var x = REG.filter(function (g) { return g[0] === r; })[0]; return x ? x[1].split(" (")[0] : ""; };
  var TEST = [["Con quién", [["pareja", "Pareja"], ["familia", "Familia"], ["amigos", "Amigos"], ["solo", "Solo/a"]]], ["Qué ofrece", [["playa", "Playa"], ["ciudad", "Ciudad y cultura"], ["all", "Todo incluido"], ["natural", "Naturaleza"]]], ["Cuántos días", [["corto", "3 a 5"], ["semana", "Una semana"], ["largo", "10 o más"]]], ["Cuándo", [["verano", "Verano"], ["invierno", "Otoño o invierno"], ["primavera", "Primavera"]]]];
  function mapaTxt(d) { var l = window.LOY_lugar(d); return d.region === "eventos" || d.region === "cruceros" ? "Los eventos y cruceros no se marcan en el mapa." : l ? "Se marca en el mapa, a " + window.LOY_km(l) + " de Córdoba." : d.nombre ? "No reconocemos este lugar: se publica igual, sin punto en el mapa." : ""; }
  var L = {
    destinos: { k: "DESTINOS", uno: "destino", nuevo: "Agregar destino", si: function (d) { return d.region !== "deportes"; }, blanco: { region: "nacionales", nombre: "", zona: "", img: "", tags: [], txt: "", test: [] },
      t: function (d) { return d.nombre; }, s: function (d) { return [reg(d.region), d.zona].filter(Boolean).join(" · "); }, foto: "img",
      cuerpo: function (d, p, i) {
        var pj = d.test || Object.keys(window.LOY_puntaje(d));
        return '<div class="con-foto">' + Foto(p + "img", "Foto", { vacia: "Sin foto se ve un dibujo de la región" }) + "<div>" + dos(F(p + "nombre", "Nombre", { max: 60, ph: "Bariloche" }), F(p + "zona", "Zona o país", { max: 60, ph: "Patagonia" })) +
          Sel(p + "region", "Región (es el filtro de la web)", REG) + '<p class="nota" data-mapa="' + i + '">' + mapaTxt(d) + "</p>" + F(p + "txt", "Descripción corta", { area: 2, max: 160, ph: "En una línea, por qué conviene este destino" }) +
          dos(F(p + "epoca", "Mejor época (opcional)", { max: 80, ph: "Diciembre a marzo" }), F(p + "incluye", "Qué incluye (opcional)", { max: 160, ph: "Aéreo, 7 noches y traslados" })) + "</div></div>" +
          '<details class="mas"><summary>Test “¿Qué viaje es para vos?”</summary><p class="nota">Marcá para quién va este destino. Si no marcás nada, el test no lo recomienda.</p><div class="tst">' + TEST.map(function (g) {
            return "<fieldset><legend>" + g[0] + "</legend>" + g[1].map(function (x) { return '<label class="ch"><input type="checkbox" data-test="' + i + '" value="' + x[0] + '"' + (pj.indexOf(x[0]) > -1 ? " checked" : "") + "><span>" + x[1] + "</span></label>"; }).join("") + "</fieldset>";
          }).join("") + "</div></details>" + '<div class="sws">' + Sw(p + "destacado", "Destacado de la temporada (tarjeta grande)") + Sw(p + "ejemplo", "Mostrar la etiqueta “Ejemplo”") + "</div>";
      } },
    clubes: { k: "DESTINOS", uno: "salida", nuevo: "Agregar salida para clubes", si: function (d) { return d.region === "deportes"; }, blanco: { region: "deportes", nombre: "", zona: "", img: "", tags: [], txt: "" },
      t: function (d) { return d.nombre; }, s: function (d) { return d.zona; }, foto: "img",
      cuerpo: function (d, p) { return '<div class="con-foto">' + Foto(p + "img", "Foto", { vacia: "Sin foto se ve un dibujo" }) + "<div>" + dos(F(p + "nombre", "Nombre", { max: 60, ph: "Giras de clubes" }), F(p + "zona", "Deporte o detalle", { max: 60, ph: "Hockey y rugby" })) + F(p + "txt", "Descripción corta", { area: 2, max: 160 }) + '<div class="sws">' + Sw(p + "ejemplo", "Mostrar la etiqueta “Ejemplo”") + "</div></div></div>"; } },
    promos: { k: "PROMOS", uno: "promoción", nuevo: "Agregar promoción", blanco: { titulo: "", detalle: "", etiqueta: "", img: "", vence: "" }, t: function (d) { return d.titulo; }, s: function (d) { return d.detalle; }, foto: "img",
      cuerpo: function (d, p) { return '<div class="con-foto">' + Foto(p + "img", "Foto", { fija: true }) + "<div>" + F(p + "titulo", "Título", { max: 60, ph: "Florianópolis en verano" }) + F(p + "detalle", "Qué incluye", { area: 2, max: 160, ph: "Aéreo desde Córdoba, 7 noches y traslados" }) +
        dos(F(p + "etiqueta", "Etiqueta (opcional)", { max: 30, ph: "Últimos cupos" }), F(p + "vence", "Vale hasta (opcional)", { tipo: "fecha", help: "Al día siguiente se oculta sola." })) + '<p class="nota">El botón “Consultar precio” lleva a WhatsApp con la promo ya escrita.</p><div class="sws">' + Sw(p + "ejemplo", "Es de ejemplo") + "</div></div></div>"; } },
    galeria: { k: "GALERIA", uno: "foto", nuevo: "Agregar foto", blanco: { img: "", pie: "", destino: "" }, t: function (d) { return d.pie; }, s: function (d) { return d.destino ? "Abre " + d.destino : "Lleva a la lista de destinos"; }, foto: "img",
      cuerpo: function (d, p) { var ds = C.DESTINOS.filter(function (x) { return x.region !== "deportes" && x.nombre; }).map(function (x) { return [x.nombre, x.nombre]; }); if (d.destino && !ds.some(function (x) { return x[0] === d.destino; })) ds.unshift([d.destino, d.destino + " (ya no está en la lista)"]);
        return '<div class="con-foto">' + Foto(p + "img", "Foto", { fija: true }) + "<div>" + F(p + "pie", "Lugar de la foto", { max: 60, ph: "Purmamarca, Jujuy" }) + Sel(p + "destino", "Al tocarla se abre", [["", "La lista de destinos"]].concat(ds)) + "</div></div>"; } },
    portal: { k: "PORTAL", uno: "destino", nuevo: "Agregar destino al portal", blanco: { titulo: "", sub: "", img: "", fotos: [], videos: [] }, t: function (d) { return d.titulo; }, s: function (d) { var f = (d.fotos || []).length, v = (d.videos || []).length; return f + (f === 1 ? " foto" : " fotos") + " y " + v + (v === 1 ? " video" : " videos"); }, foto: "img",
      cuerpo: function (d, p, i) { return '<div class="con-foto">' + Foto(p + "img", "Foto de la tarjeta") + "<div>" + dos(F(p + "titulo", "Destino", { max: 60 }), F(p + "sub", "Texto chico (opcional)", { max: 60, ph: "Nordeste" })) +
        '<div class="f"><span class="f__l">Fotos de la galería</span><div class="min">' + (d.fotos || []).map(function (f, j) { return '<div class="min__f"><img src="' + esc(f) + '" alt="Foto ' + (j + 1) + '" loading="lazy"><button type="button" class="ico" data-delph="' + i + "," + j + '" aria-label="Quitar la foto ' + (j + 1) + '">' + ico("x") + "</button></div>"; }).join("") + '<button type="button" class="min__mas" data-addph="' + i + '">Agregar fotos</button></div></div>' +
        '<div class="f"><label class="f__l" for="v' + i + '">Videos de YouTube</label><textarea rows="3" id="v' + i + '" data-vids="' + i + '" placeholder="https://youtu.be/…">' + esc((d.videos || []).map(function (x) { return "https://youtu.be/" + x; }).join("\n")) + '</textarea><p class="f__h">Pegá un link por renglón.</p></div><div class="sws">' + Sw(p + "ejemplo", "Mostrar la etiqueta “Ejemplo”") + "</div></div></div>"; } },
    equipo: { k: "EQUIPO", uno: "asesor", nuevo: "Agregar asesor", blanco: { nombre: "", rol: "Asesor de viajes", esp: "", wa: "", foto: "", opiniones: [] }, t: function (d) { return d.nombre; }, s: function (d) { return [d.rol, d.esp].filter(Boolean).join(" · "); }, foto: "foto",
      cuerpo: function (d, p, i) { return '<div class="con-foto">' + Foto(p + "foto", "Foto (opcional)", { min: 240 }) + "<div>" + dos(F(p + "nombre", "Nombre y apellido", { max: 60 }), F(p + "rol", "Puesto", { max: 60 })) + F(p + "esp", "Especialidad", { max: 90, ph: "Brasil y playas del Nordeste" }) + F(p + "wa", "WhatsApp (opcional)", { tipo: "wa", ph: "351 123 4567", help: "Si queda vacío, el botón va al WhatsApp de la agencia." }) +
        '<div class="f"><span class="f__l">Lo que dicen sus clientes (solo opiniones reales)</span>' + (d.opiniones || []).map(function (o, j) { return '<div class="sub">' + F(p + "opiniones." + j + ".texto", "Opinión", { area: 2, max: 240 }) + F(p + "opiniones." + j + ".autor", "Nombre del cliente", { max: 60 }) + '<button type="button" class="b b--s b--txt" data-delop="' + i + "," + j + '">Quitar opinión</button></div>'; }).join("") + '<button type="button" class="b b--s" data-addop="' + i + '">Agregar opinión</button></div><div class="sws">' + Sw(p + "ejemplo", "Mostrar la etiqueta “Ejemplo”") + "</div></div></div>"; } },
    opiniones: { k: "OPINIONES", uno: "opinión", nuevo: "Agregar opinión", blanco: { texto: "", nombre: "", destino: "" }, t: function (d) { return d.nombre; }, s: function (d) { return d.texto; },
      cuerpo: function (d, p) { return F(p + "texto", "Opinión", { area: 3, max: 400 }) + dos(F(p + "nombre", "Nombre del viajero", { max: 60 }), F(p + "destino", "Destino (opcional)", { max: 60 })); } },
    faq: { k: "FAQ", uno: "pregunta", nuevo: "Agregar pregunta", blanco: { p: "", r: "" }, t: function (d) { return d.p; }, s: function (d) { return d.r; }, cuerpo: function (d, p) { return F(p + "p", "Pregunta", { max: 120 }) + F(p + "r", "Respuesta", { area: 5, max: 900 }); } }
  };
  function sellos(d, falla) {
    var r = [];
    if (falla) r.push(["mal", "Falta completar"]);
    if (d.oculto) r.push(["", "Oculto"]);
    if (d.vence && d.vence < hoy) r.push(["mal", "Vencida"]); else if (d.vence) r.push(["", "Hasta el " + d.vence.split("-").reverse().slice(0, 2).map(Number).join("/")]);
    if (d.destacado) r.push(["ok", "Destacado"]);
    if (d.ejemplo) r.push(["ej", "Ejemplo"]);
    return r.map(function (x) { return '<em class="se se--' + x[0] + '">' + x[1] + "</em>"; }).join("");
  }
  function cab(c, d) { return "<b>" + (esc(c.t(d)) || "<i>Sin nombre</i>") + "</b><small>" + esc(c.s(d)) + '</small><span class="ses">' + sellos(d, Object.keys(errores).some(function (p) { return p.indexOf(c.k + "." + C[c.k].indexOf(d) + ".") === 0; })) + "</span>"; }
  function visibles(c) { // índices que se están mostrando
    return C[c.k].map(function (d, i) { return i; }).filter(function (i) { var d = C[c.k][i]; return (!c.si || c.si(d)) && (tab !== "destinos" || ((!region || d.region === region) && (!busca || norm(d.nombre + " " + d.zona + " " + reg(d.region)).indexOf(norm(busca)) > -1)) || d === abierto); });
  }
  function Lista(id) {
    var c = L[id], v = visibles(c);
    return '<div class="lis__cab"><button type="button" class="b b--main" data-add="' + id + '">' + c.nuevo + "</button></div>" + (v.length ? '<ul class="lis">' + v.map(function (i, n) {
      var d = C[c.k][i], on = d === abierto, nom = esc(c.t(d) || c.uno);
      return '<li class="it' + (d.oculto ? " is-off" : "") + (on ? " is-on" : "") + '" data-i="' + i + '"><div class="it__f"><button type="button" class="it__t" data-abre="' + i + '" aria-expanded="' + on + '">' + (c.foto ? '<span class="it__m">' + (d[c.foto] ? '<img src="' + esc(d[c.foto]) + '" alt="" loading="lazy">' : "") + "</span>" : "") + '<span class="it__x">' + cab(c, d) + "</span>" + ico("abre") + "</button>" +
        '<div class="it__b"><button type="button" class="ico" data-mv="-1" aria-label="Subir ' + nom + '"' + (n ? "" : " disabled") + ">" + ico("sube") + '</button><button type="button" class="ico" data-mv="1" aria-label="Bajar ' + nom + '"' + (n < v.length - 1 ? "" : " disabled") + ">" + ico("baja") + '</button><button type="button" class="ico" data-ojo aria-pressed="' + !d.oculto + '" aria-label="Mostrar ' + nom + ' en la web" title="' + (d.oculto ? "Oculto: tocá para mostrarlo" : "Se ve en la web: tocá para ocultarlo") + '">' + ico(d.oculto ? "nove" : "ve") + "</button></div></div>" +
        (on ? '<div class="it__c">' + c.cuerpo(d, c.k + "." + i + ".", i) + '<div class="it__p"><button type="button" class="b b--s" data-primero>Poner primero</button><button type="button" class="b b--s" data-dup>Duplicar</button><button type="button" class="b b--s b--mal" data-del>Eliminar</button><button type="button" class="b b--s b--neg" data-abre="' + i + '">Listo</button></div></div>' : "") + "</li>";
    }).join("") + "</ul>" : '<p class="vacio">' + (busca || region ? "No hay destinos con esa búsqueda." : "Todavía no hay nada cargado.") + "</p>");
  }

  /* ---------- Pantallas ---------- */
  function faltan() {
    var r = [], ej = function (k, t, uno, n) { var x = C[k].filter(function (d) { return d.ejemplo && !d.oculto; }).length; if (x) r.push([t, (x === 1 ? uno : x + " " + n) + " de ejemplo", "Cargá los datos reales y sacá la etiqueta “Ejemplo”."]); };
    var v = C.PROMOS.filter(function (p) { return p.vence && p.vence < hoy; }).length;
    if (v) r.push(["promos", v === 1 ? "Una promoción venció" : v + " promociones vencieron", "Ya no se ven en la web. Poneles otra fecha o eliminalas."]);
    ej("DESTINOS", "destinos", "Un destino", "destinos"); ej("PROMOS", "promos", "Una promoción", "promociones"); ej("EQUIPO", "equipo", "Un asesor", "asesores");
    if (C.textos["portal.ver"] !== "no") ej("PORTAL", "portal", "Una tarjeta del portal", "tarjetas del portal");
    if (C.textos["nos.foto"] === "img/nosotros.jpg") r.push(["nosotros", "La foto de Quiénes somos es de ejemplo", "Subí una del equipo o de la oficina."]);
    var l = [["legal.razon", "razón social"], ["legal.cuit", "CUIT"], ["legal.categoria", "categoría"], ["legal.mail", "mail"]].filter(function (x) { return !C.textos[x[0]]; }).map(function (x) { return x[1]; });
    if (l.length) r.push(["contacto", "Faltan datos legales", "Falta cargar: " + l.join(", ") + "."]);
    if (!C.textos["legal.fiscal"]) r.push(["contacto", "Falta el link de Data Fiscal", "Es obligatorio en las webs de empresas argentinas."]);
    return r;
  }
  var V = {
    inicio: function () {
      var f = faltan(), n = function (k, si) { return C[k].filter(function (d) { return !d.oculto && (!si || si(d)); }).length; };
      return Caja("Hola, " + esc(yo.n), '<div class="ini"><a href="#portada"><b>Cambiar la temporada</b><span>Fotos y textos de la portada</span></a><a href="#promos"><b>Cargar una promoción</b><span>' + n("PROMOS", function (p) { return !p.vence || p.vence >= hoy; }) + ' publicadas</span></a><a href="#destinos"><b>Sumar o sacar destinos</b><span>' + n("DESTINOS", L.destinos.si) + " publicados</span></a></div>", "Elegí qué cambiar, miralo en Vista previa y tocá Guardar cambios. Recién ahí lo ven los visitantes.") +
        (f.length ? Caja("Para completar", '<ul class="pen">' + f.map(function (x) { return '<li><a href="#' + x[0] + '"><b>' + esc(x[1]) + "</b><span>" + esc(x[2]) + "</span></a></li>"; }).join("") + "</ul>") : "") +
        (hist.length ? Caja("Últimos guardados", tablaHist(hist.slice(0, 3)) + '<a href="#historial" class="lk">Ver todo el historial</a>') : "");
    },
    portada: function () {
      return Caja("Textos", dos(F("t:hero.t1", "Título, primer renglón", { max: 24 }), F("t:hero.t2", "Título, segundo renglón", { max: 24 })) + F("t:hero.lead", "Presentación", { area: 3, max: 220 }) + dos(F("t:hero.b1", "Botón principal", { max: 24, help: "Lleva al formulario." }), F("t:hero.b2", "Segundo botón", { max: 24, help: "Lleva a los destinos." }))) +
        Caja("Fotos del carrusel", '<div class="tres">' + [1, 2, 3, 4, 5, 6].map(function (i) { return "<div>" + Foto("t:hero.f" + i, "Foto " + i, { min: 1000, vacia: "Lugar libre" }) + F("t:hero.p" + i, "Lugar", { max: 50, ph: "Bariloche · Argentina" }) + "</div>"; }).join("") + "</div>", "Van hasta seis, y la primera es la que se ve al entrar. En el lugar escribí el destino, un punto medio (·) y el país.") +
        Caja("Banner de la temporada", Ver("temporada") + dos(F("t:banner.titulo", "Título", { max: 50 }), F("t:banner.boton", "Botón", { max: 30 })) + Foto("t:banner.foto", "Foto de fondo", { min: 1000, fija: true }));
    },
    destinos: function () {
      var cu = {}; C.DESTINOS.forEach(function (d) { cu[d.region] = (cu[d.region] || 0) + 1; });
      return Caja("Textos de la sección", F("t:dest.titulo", "Título", { max: 50 }) + F("t:dest.sub", "Bajada", { area: 2, max: 160 })) +
        '<div class="fil"><div class="f"><label class="f__l" for="bus">Buscar</label><input type="search" id="bus" value="' + esc(busca) + '" placeholder="Nombre o zona"></div><div class="f"><label class="f__l" for="fre">Región</label><select id="fre"><option value="">Todas</option>' + REG.filter(function (r) { return cu[r[0]]; }).map(function (r) { return '<option value="' + r[0] + '"' + (region === r[0] ? " selected" : "") + ">" + r[1].split(" (")[0] + " (" + cu[r[0]] + ")</option>"; }).join("") + '</select></div></div><div id="lista">' + Lista("destinos") + "</div>";
    },
    clubes: function () {
      return Caja("Textos de la sección", Ver("clubes") + F("t:clubes.titulo", "Título", { max: 60 }) + F("t:clubes.sub", "Bajada", { area: 2, max: 200 })) + '<h2 class="tit">Salidas para clubes</h2>' + Lista("clubes") +
        Caja("Presupuesto para el grupo", F("t:clubes.t1", "Título", { max: 60 }) + F("t:clubes.x1", "Texto", { area: 3, max: 300 }) + '<div class="dos">' + [1, 2, 3, 4].map(function (i) { return '<div class="sub">' + F("t:incl.t" + i, "Incluye " + i, { max: 30 }) + F("t:incl.x" + i, "Detalle", { max: 60 }) + "</div>"; }).join("") + "</div>" + F("t:clubes.t2", "Segundo título", { max: 60 }) + F("t:clubes.x2", "Segundo texto", { area: 2, max: 300 }));
    },
    promos: function () { return Caja("Textos de la sección", Ver("promos") + F("t:promos.titulo", "Título", { max: 60 }) + F("t:promos.sub", "Bajada", { max: 140 }), "Si no hay ninguna promoción vigente, la sección se oculta sola.") + Lista("promos"); },
    galeria: function () { return Caja("Textos de la sección", Ver("galeria") + F("t:gal.titulo", "Título", { max: 50 })) + Lista("galeria"); },
    portal: function () { return Caja("Textos de la sección", Ver("portal") + F("t:portal.titulo", "Título", { max: 50 }) + F("t:portal.sub", "Bajada", { area: 2, max: 180 }), "Cada tarjeta abre una galería con fotos y videos. Los videos se suben a YouTube y acá se pega el link.") + Lista("portal"); },
    nosotros: function () { return Caja("Quiénes somos", Ver("nosotros") + '<div class="con-foto">' + Foto("t:nos.foto", "Foto del equipo u oficina", { vacia: "Sin foto, el texto ocupa todo el ancho" }) + "<div>" + F("t:nos.titulo", "Título", { max: 40 }) + F("t:nos.texto", "Texto", { area: 6, max: 600 }) + "</div></div>") +
      Caja("Tres razones", '<div class="tres">' + [1, 2, 3].map(function (i) { return "<div>" + F("t:pilar.t" + i, "Título " + i, { max: 40 }) + F("t:pilar.x" + i, "Texto", { area: 3, max: 120 }) + "</div>"; }).join("") + "</div>"); },
    equipo: function () { return Caja("Textos de la sección", Ver("equipo") + F("t:equipo.titulo", "Título", { max: 50 }) + F("t:equipo.texto", "Bajada", { area: 2, max: 200 }), "Si no hay asesores cargados, la sección se oculta sola.") + Lista("equipo"); },
    opiniones: function () { return Caja("Textos de la sección", Ver("opiniones") + F("t:op.titulo", "Título", { max: 50 }), "Cargá solo opiniones reales y con permiso del viajero. Mientras no haya ninguna, la sección no se ve.") + Lista("opiniones"); },
    faq: function () { return Caja("Textos de la sección", Ver("faq", "Mostrar preguntas y formas de pago") + F("t:faq.titulo", "Título", { max: 50 })) + '<h2 class="tit">Preguntas frecuentes</h2>' + Lista("faq") +
      Caja("Formas de pago", F("t:pagos.titulo", "Título", { max: 50 }) + F("t:pagos.lista", "Formas de pago, una por renglón", { area: 5, max: 300 })); },
    secciones: function () {
      return Caja("Qué se ve en la web", '<div class="vers">' + [["test", "Test “¿Qué viaje es para vos?”"], ["como", "Así armamos tu viaje"], ["clubes", "Clubes"], ["promos", "Promociones"], ["canal", "Canal de difusión"], ["nosotros", "Quiénes somos"], ["temporada", "Banner de la temporada"], ["opiniones", "Opiniones"], ["galeria", "Galería"], ["portal", "Portal digital"], ["faq", "Preguntas y pagos"], ["equipo", "Equipo de ventas"], ["dolar", "Cotización del dólar"]].map(function (x) { return Ver(x[0], x[1]); }).join("") + "</div>", "Al apagar una sección se va también del menú. No se borra nada. Las opiniones, promociones y asesores se ven solo si hay cargados.") +
        Caja("Así armamos tu viaje", F("t:como.titulo", "Título", { max: 50 }) + '<div class="tres">' + [1, 2, 3].map(function (i) { return "<div>" + F("t:como.t" + i, "Paso " + i, { max: 40 }) + F("t:como.x" + i, "Texto", { area: 3, max: 160 }) + "</div>"; }).join("") + "</div>") +
        Caja("Test", F("t:test.titulo", "Título", { max: 50 }) + F("t:test.texto", "Texto", { area: 2, max: 180 }), "Para quién va cada destino se marca en Destinos.") +
        Caja("Formulario de viaje", F("t:pedido.titulo", "Título", { max: 50 }) + F("t:pedido.texto", "Texto", { area: 3, max: 260 })) +
        Caja("Canal de difusión", F("t:canal.titulo", "Título", { max: 60 }) + F("t:canal.texto", "Texto", { area: 2, max: 160 }), "El link del canal se carga en Contacto y WhatsApp.") +
        Caja("Pie de página", F("t:pie.texto", "Texto junto al logo", { area: 2, max: 160 }));
    },
    contacto: function () {
      return Caja("WhatsApp", F("WA", "Número principal", { tipo: "wa", help: "Todos los botones y formularios de la web van a este número." }) + F("t:contacto.canal", "Link del canal de difusión", { ph: "https://whatsapp.com/channel/…", help: "Si queda vacío, los botones del canal no se muestran." })) +
        Caja("Datos de contacto", dos(F("t:contacto.dir", "Dirección", { max: 80, help: "También arma el botón “Cómo llegar”." }), F("t:contacto.horario", "Horarios", { max: 90 })) + dos(F("t:contacto.tel", "Teléfono fijo (opcional)", { tipo: "tel", max: 30 }), F("t:contacto.mail", "Mail (opcional)", { tipo: "mail", max: 80 })) + F("t:contacto.frase", "Frase de la sección", { max: 80 })) +
        Caja("Redes", dos(F("t:contacto.ig", "Instagram", { max: 60, ph: "@loytravelgroup" }), F("t:contacto.fb", "Facebook (opcional)", { ph: "https://www.facebook.com/…" })) + dos(F("t:contacto.tt", "TikTok (opcional)", { ph: "https://www.tiktok.com/@…" }), F("t:contacto.yt", "YouTube (opcional)", { ph: "https://www.youtube.com/@…" }))) +
        Caja("Datos legales", dos(F("t:legal.razon", "Razón social", { max: 100 }), F("t:legal.cuit", "CUIT", { max: 13, ph: "30-00000000-0" })) + dos(F("t:legal.categoria", "Categoría de la agencia", { max: 60, ph: "EVT" }), F("t:legal.mail", "Mail para datos personales", { tipo: "mail", max: 80 })) + F("t:legal.fiscal", "Link de Data Fiscal", { ph: "http://qr.afip.gob.ar/?qr=…", help: "Lo da ARCA con el Formulario 960/D." }), "Se muestran en el pie de la web y en Privacidad y Términos.");
    },
    historial: function () { return Caja("Versiones guardadas", hist.length ? tablaHist(hist, true) : '<p class="vacio">Todavía no se guardó ningún cambio. La web muestra el contenido original.</p>', "Se guardan las últimas 25. Volver a una versión la publica en el momento, y también queda acá por si te arrepentís."); },
    usuarios: function () {
      return (yo.main ? Caja("Quiénes pueden entrar", '<div id="usu"><p class="nota">Cargando…</p></div>', "Conviene que cada persona tenga su usuario: en el historial se ve quién hizo cada cambio, y si alguien deja la agencia se le saca el acceso.") +
        Caja("Agregar a alguien", '<form id="fUsu" autocomplete="off">' + dos('<div class="f"><label class="f__l" for="un">Nombre</label><input type="text" id="un" maxlength="60" required></div>', '<div class="f"><label class="f__l" for="uu">Usuario o mail</label><input type="text" id="uu" maxlength="60" autocapitalize="none" spellcheck="false" required></div>') + '<div class="f"><label class="f__l" for="up">Contraseña</label><input type="text" id="up" minlength="10" maxlength="100" autocomplete="new-password" spellcheck="false" required><p class="f__h">10 caracteres o más. Pasásela en persona y pedile que la cambie.</p></div><button class="b b--main" type="submit">Agregar usuario</button></form>') : "") +
        Caja("Mi contraseña", '<form id="fCla"><input type="text" name="username" value="' + esc(yo.u) + '" autocomplete="username" hidden>' + dos('<div class="f"><label class="f__l" for="ca">Contraseña actual</label><input type="password" id="ca" autocomplete="current-password" required></div>', '<div class="f"><label class="f__l" for="cn">Contraseña nueva</label><input type="password" id="cn" minlength="10" maxlength="100" autocomplete="new-password" required><p class="f__h">10 caracteres o más.</p></div>') + '<button class="b b--main" type="submit">Cambiar contraseña</button></form>');
    }
  };
  function tablaHist(l, botones) {
    return '<ul class="his">' + l.map(function (h, i) { return "<li><div><b>" + cuando(h.at) + "</b><span>" + esc(h.q) + (h.c ? ": " + esc(h.c) : "") + "</span></div>" + (i === 0 && hist[0] === h ? '<em class="se se--ok">Publicado ahora</em>' : botones ? '<button type="button" class="b b--s" data-volver="' + esc(h.v) + '">Volver a esta versión</button>' : "") + "</li>"; }).join("") +
      (botones && hist[0].v !== "0" ? '<li><div><b>Contenido original</b><span>La web como se entregó</span></div><button type="button" class="b b--s" data-volver="0">Volver a esta versión</button></li>' : "") + "</ul>";
  }
  function usuarios(l) {
    var u = $("usu"); if (!u) return;
    u.innerHTML = '<ul class="his">' + l.map(function (x) { return "<li><div><b>" + esc(x.n) + "</b><span>" + esc(x.u) + "</span></div>" + (x.main ? '<em class="se">Principal</em>' : '<div class="it__b"><button type="button" class="b b--s" data-uclave="' + esc(x.u) + '" data-n="' + esc(x.n) + '">Nueva contraseña</button><button type="button" class="b b--s b--mal" data-udel="' + esc(x.u) + '" data-n="' + esc(x.n) + '">Quitar acceso</button></div>') + "</li>"; }).join("") + "</ul>";
  }

  /* ---------- Navegación ---------- */
  function dibujar() {
    $("titulo").textContent = TIT[tab]; document.title = TIT[tab] + " · Panel Loytravel";
    cont.innerHTML = V[tab]();
    document.querySelectorAll("#tabs a").forEach(function (a) { if (a.dataset.t === tab) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    $("preview").hidden = tab === "historial" || tab === "usuarios";
    if (tab === "usuarios" && yo.main) api("GET", "/api/usuarios").then(function (d) { usuarios(d.users); }).catch(function (e) { if ($("usu")) $("usu").textContent = e.message; });
  }
  function ruta() {
    var t = location.hash.slice(1); tab = V[t] ? t : "inicio"; abierto = null; busca = region = "";
    menu(false); dibujar(); yaToco(); pieMenu(); scrollTo(0, 0);
  }
  addEventListener("hashchange", function () { if (yo) { ruta(); $("titulo").focus({ preventScroll: true }); } });
  function menu(on) { document.body.classList.toggle("con-menu", on); $("menu").setAttribute("aria-expanded", on); $("menu").setAttribute("aria-label", on ? "Cerrar el menú" : "Abrir el menú"); }
  $("menu").addEventListener("click", function () { menu(!document.body.classList.contains("con-menu")); });
  $("tapa").addEventListener("click", function () { menu(false); });
  addEventListener("keydown", function (e) { if (e.key === "Escape") menu(false); if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s" && yo) { e.preventDefault(); $("save").click(); } });
  function pieMenu() { $("undo").hidden = !hist.length; }

  /* ---------- Escribir en los campos ---------- */
  function filaDe(el) { var li = el.closest(".it"), c = L[tab]; if (li && c) li.querySelector(".it__x").innerHTML = cab(c, C[c.k][li.dataset.i]); }
  function ayuda(el, txt, mal) { var h = el.closest(".f").querySelector(".f__h"); if (h) { h.innerHTML = txt; h.classList.toggle("is-bad", !!mal); } }
  cont.addEventListener("input", function (e) {
    var el = e.target, p = el.dataset.p;
    if (el.id === "bus") { busca = el.value; $("lista").innerHTML = Lista("destinos"); return; }
    if (el.dataset.vids != null) {
      var ls = el.value.split("\n").filter(function (x) { return x.trim(); }), ids = ls.map(yt).filter(Boolean), mal = ls.length - ids.length;
      C.PORTAL[+el.dataset.vids].videos = ids; toco(); filaDe(el);
      ayuda(el, mal ? (mal === 1 ? "Hay un link que no es de un video de YouTube" : "Hay " + mal + " links que no son de videos de YouTube") + ": no se van a guardar." : ids.length ? (ids.length === 1 ? "Un video reconocido." : ids.length + " videos reconocidos.") : "Pegá un link por renglón.", mal); return;
    }
    if (!p) return;
    if (errores[p]) { el.removeAttribute("aria-invalid"); ayuda(el, ""); }
    set(p, el.dataset.tipo === "wa" ? normWa(el.value) : el.value);
    if (el.dataset.tipo === "wa") ayuda(el, pintaWa(el.value));
    var n = document.querySelector('[data-cuenta="' + el.id + '"]'); if (n) { n.textContent = el.value.length + " de " + el.maxLength; n.classList.toggle("is-lim", el.value.length >= el.maxLength); }
    filaDe(el);
    var m = el.closest(".it") && el.closest(".it").querySelector("[data-mapa]"); if (m) m.textContent = mapaTxt(C.DESTINOS[m.dataset.mapa]);
  });
  cont.addEventListener("change", function (e) {
    var el = e.target;
    if (el.id === "fre") { region = el.value; abierto = null; $("lista").innerHTML = Lista("destinos"); return; }
    if (el.dataset.b) { set(el.dataset.b, el.checked); filaDe(el); }
    else if (el.dataset.ver) { C.textos[el.dataset.ver === "portal" ? "portal.ver" : "ver." + el.dataset.ver] = el.checked ? "si" : "no"; if (el.checked && el.dataset.ver !== "portal" && !(("ver." + el.dataset.ver) in B.textos)) delete C.textos["ver." + el.dataset.ver]; toco(); }
    else if (el.dataset.test != null) { C.DESTINOS[+el.dataset.test].test = [].map.call(cont.querySelectorAll('[data-test="' + el.dataset.test + '"]:checked'), function (x) { return x.value; }); toco(); }
    else if (el.dataset.tipo === "wa") el.value = normWa(el.value) ? lindoWa(normWa(el.value)) : "";
    else if (el.dataset.p === "t:contacto.ig") { var u = el.value.trim().replace(/^https?:\/\/(www\.)?instagram\.com\//, "").replace(/[/?].*$/, "").replace(/^@/, ""); el.value = u ? "@" + u : ""; set(el.dataset.p, el.value); }
    else if (/^t:(contacto\.(fb|tt|yt|canal)|legal\.fiscal)$/.test(el.dataset.p || "")) { var v = el.value.trim(); if (v && !/^https?:/.test(v)) v = "https://" + v; if (el.dataset.p !== "t:legal.fiscal") v = v.replace(/^http:/, "https:"); if (/canal$/.test(el.dataset.p)) v = v.replace(/\?.*$/, ""); el.value = v; set(el.dataset.p, v); }
  });

  /* ---------- Botones de las listas ---------- */
  function redibujar(foco) { var y = scrollY; dibujar(); scrollTo(0, y); if (foco) { var x = cont.querySelector(foco); if (x) x.focus({ preventScroll: true }); } }
  cont.addEventListener("click", function (e) {
    var t = e.target.closest("button"), li = e.target.closest(".it"), c = L[tab]; if (!t) return;
    var ds = t.dataset, i = li ? +li.dataset.i : -1, a = c && C[c.k], d = a && a[i];
    if (ds.add) {
      var n = clone(c.blanco); if (tab === "destinos" && region) n.region = region;
      if (tab === "opiniones" || tab === "faq") a.push(n); else a.unshift(n);
      corre(c.k, tab === "opiniones" || tab === "faq" ? a.length : 0, 1); abierto = n; busca = ""; yaToco(); dibujar();
      var it = cont.querySelector(".it.is-on"); it.scrollIntoView({ block: "start" }); var inp = it.querySelector("[data-p]"); if (inp) inp.focus({ preventScroll: true });
    } else if (ds.abre != null) { var q = C[c.k][+ds.abre]; abierto = abierto === q ? null : q; redibujar('.it[data-i="' + ds.abre + '"] .it__t'); var x = cont.querySelector(".it.is-on"); if (x && (x.getBoundingClientRect().top < 90 || x.getBoundingClientRect().top > innerHeight * .6)) x.scrollIntoView({ block: "start" }); }
    else if (ds.mv) {
      var v = visibles(c), j = v[v.indexOf(i) + +ds.mv]; if (j == null) return;
      a.splice(j, 0, a.splice(i, 1)[0]); errores = {}; yaToco(); redibujar('.it[data-i="' + j + '"] [data-mv="' + ds.mv + '"]');
    } else if (ds.primero != null) { a.splice(visibles(c)[0], 0, a.splice(i, 1)[0]); errores = {}; yaToco(); dibujar(); cont.querySelector(".it.is-on").scrollIntoView({ block: "center" }); decir("Ahora está primero."); }
    else if (ds.ojo != null) { if (d.oculto) delete d.oculto; else d.oculto = true; yaToco(); redibujar('.it[data-i="' + i + '"] [data-ojo]'); decir(d.oculto ? "Oculto. Deja de verse cuando guardes." : "Se va a ver en la web cuando guardes."); }
    else if (ds.dup != null) { var co = clone(d), kn = c.k === "PROMOS" || c.k === "PORTAL" ? "titulo" : c.k === "FAQ" ? "p" : c.k === "GALERIA" ? "pie" : "nombre"; co[kn] = (co[kn] || "") + " (copia)"; a.splice(i + 1, 0, co); errores = {}; abierto = co; yaToco(); dibujar(); cont.querySelector(".it.is-on").scrollIntoView({ block: "start" }); decir("Copia lista para cambiar."); }
    else if (ds.del != null) { a.splice(i, 1); errores = {}; abierto = null; yaToco(); redibujar(); decir("Eliminado. Deja de verse cuando guardes.", "Deshacer", function () { a.splice(i, 0, d); yaToco(); dibujar(); }); }
    else if (ds.cambiar) elegir(function (u) { set(ds.cambiar, u[0]); set(pFoco(ds.cambiar), ""); yaToco(); redibujar(); });
    else if (ds.sacar) { set(ds.sacar, ""); set(pFoco(ds.sacar), ""); yaToco(); redibujar(); }
    else if (ds.addph) elegir(function (u) { var p = C.PORTAL[+ds.addph]; p.fotos = (p.fotos || []).concat(u); yaToco(); redibujar(); }, true);
    else if (ds.delph) { var z = ds.delph.split(","); C.PORTAL[+z[0]].fotos.splice(+z[1], 1); yaToco(); redibujar(); }
    else if (ds.addop) { var eq = C.EQUIPO[+ds.addop]; eq.opiniones = (eq.opiniones || []).concat({ texto: "", autor: "" }); yaToco(); redibujar('[data-p="EQUIPO.' + ds.addop + ".opiniones." + (eq.opiniones.length - 1) + '.texto"]'); }
    else if (ds.delop) { var w = ds.delop.split(","); C.EQUIPO[+w[0]].opiniones.splice(+w[1], 1); errores = {}; yaToco(); redibujar(); }
    else if (ds.volver) volver(ds.volver);
    else if (ds.udel) preguntar("¿Quitarle el acceso a " + ds.n + "?", "No va a poder entrar más al panel. Los cambios que hizo quedan.", [["si", "Quitar acceso"], ["", "Cancelar"]]).then(function (r) { if (r) api("DELETE", "/api/usuarios", { u: ds.udel }).then(function (d) { usuarios(d.users); decir("Listo: " + ds.n + " ya no puede entrar."); }).catch(function (x) { decir(x.message); }); });
    else if (ds.uclave) { $("un").value = ds.n; $("uu").value = ds.uclave; $("fUsu").dataset.cambia = ds.uclave; $("fUsu").querySelector("[type=submit]").textContent = "Guardar contraseña nueva"; $("up").value = ""; $("up").focus(); }
  });
  function corre(k, desde, n) { // al sumar un elemento, los avisos de error se corren con él
    var o = {}; Object.keys(errores).forEach(function (p) { var x = p.split("."); if (x[0] === k && +x[1] >= desde) x[1] = +x[1] + n; o[x.join(".")] = errores[p]; }); errores = o;
  }
  cont.addEventListener("submit", function (e) {
    e.preventDefault(); var f = e.target, b = f.querySelector("[type=submit]"); b.disabled = true;
    var p = f.id === "fUsu" ? api("POST", "/api/usuarios", { n: $("un").value, u: $("uu").value, pass: $("up").value, cambiar: f.dataset.cambia === $("uu").value }).then(function (d) { usuarios(d.users); f.reset(); delete f.dataset.cambia; b.textContent = "Agregar usuario"; decir("Listo: ya puede entrar con esa contraseña."); })
      : api("POST", "/api/clave", { actual: $("ca").value, nueva: $("cn").value }).then(function () { f.reset(); decir("Contraseña cambiada."); });
    p.catch(function (x) { decir(x.message); }).then(function () { b.disabled = false; });
  });

  /* ---------- Fotos ---------- */
  function yt(l) { l = l.trim(); var m = /^[\w-]{11}$/.test(l) ? [0, l] : /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:.*[?&]v=|embed\/|shorts\/|live\/))([\w-]{11})(?![\w-])/.exec(l); return m ? m[1] : null; }
  function punto(caja, x, y) {
    x = Math.max(0, Math.min(100, Math.round(x))); y = Math.max(0, Math.min(100, Math.round(y)));
    var m = caja.querySelector("i"); m.style.left = x + "%"; m.style.top = y + "%"; set(pFoco(caja.closest("[data-foto]").dataset.foto), x + "% " + y + "%");
  }
  cont.addEventListener("click", function (e) { var c = e.target.closest(".foto__p"); if (!c) return; var r = c.getBoundingClientRect(); punto(c, (e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100); });
  cont.addEventListener("keydown", function (e) {
    var c = e.target.closest(".foto__p"), d = { ArrowLeft: [-5, 0], ArrowRight: [5, 0], ArrowUp: [0, -5], ArrowDown: [0, 5] }[e.key]; if (!c || !d) return;
    e.preventDefault(); var m = c.querySelector("i"); punto(c, parseFloat(m.style.left) + d[0], parseFloat(m.style.top) + d[1]);
  });
  // Aviso si la foto es chica para donde va, o si no se puede ver
  function mirar(e) {
    var f = e.target.closest && e.target.closest(".foto"); if (!f || e.target.tagName !== "IMG") return;
    var h = f.querySelector(".f__h"), w = e.target.naturalWidth;
    if (e.type === "error") { h.textContent = "Esta foto no se pudo mostrar. Elegí otra."; h.classList.add("is-bad"); }
    else if (w < +f.dataset.min) { h.textContent = "La foto es chica (" + w + " puntos de ancho) y puede verse borrosa. Mejor una de " + f.dataset.min + " o más."; h.classList.add("is-bad"); }
  }
  cont.addEventListener("load", mirar, true); cont.addEventListener("error", mirar, true);

  var alElegir = null, varias = false, file = $("file");
  function elegir(fn, muchas) {
    alElegir = fn; varias = !!muchas; file.multiple = varias; $("fotosT").textContent = varias ? "Agregar fotos" : "Elegir foto";
    var us = {}, tomar = function (o) { JSON.stringify(o, function (k, v) { if (typeof v === "string" && /^(img\/|\/api\/img\/|data:image)/.test(v)) us[v] = 1; return v; }); };
    tomar(C); tomar(DEF);
    $("fotosG").innerHTML = Object.keys(us).filter(function (u) { return u !== "img/nosotros.jpg"; }).map(function (u, i) { return '<button type="button" data-u="' + esc(u) + '" aria-label="Usar la foto ' + (i + 1) + '"><img src="' + esc(u) + '" alt="" loading="lazy"></button>'; }).join("");
    $("fotos").showModal(); $("fotos").scrollTop = 0;
  }
  $("fotosG").addEventListener("click", function (e) { var b = e.target.closest("[data-u]"); if (b) { $("fotos").close(); alElegir([b.dataset.u]); } });
  $("subir").addEventListener("click", function () { file.value = ""; file.click(); });
  document.querySelectorAll("dialog").forEach(function (d) { d.addEventListener("click", function (e) { if (e.target.closest("[data-x]") || (e.target === d && d.id !== "dlg")) d.close(); }); });
  // Se achican en el navegador antes de subirlas. WEBP pesa menos; si el navegador no lo hace, JPG.
  function achicar(f) {
    return new Promise(function (ok, mal) {
      var u = URL.createObjectURL(f), im = new Image();
      im.onerror = function () { URL.revokeObjectURL(u); mal(new Error("No se pudo leer “" + f.name + "”. Tiene que ser JPG, PNG o WEBP. Las fotos HEIC de iPhone hay que pasarlas a JPG.")); };
      im.onload = function () {
        var max = DEMO ? 1100 : 2000, s = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight)), cv = document.createElement("canvas"), g;
        cv.width = Math.round(im.naturalWidth * s); cv.height = Math.round(im.naturalHeight * s); g = cv.getContext("2d");
        g.imageSmoothingQuality = "high"; g.drawImage(im, 0, 0, cv.width, cv.height); URL.revokeObjectURL(u);
        cv.toBlob(function (b) {
          if (b && b.type === "image/webp") return ok(b);
          g.globalCompositeOperation = "destination-over"; g.fillStyle = "#fff"; g.fillRect(0, 0, cv.width, cv.height); // fondo blanco si era transparente
          cv.toBlob(function (j) { if (j) ok(j); else mal(new Error("No se pudo preparar la foto. Probá con otra.")); }, "image/jpeg", 0.82);
        }, "image/webp", DEMO ? 0.7 : 0.82);
      };
      im.src = u;
    });
  }
  file.addEventListener("change", function () {
    var fs = [].slice.call(file.files), fn = alElegir, b = $("subir"), us = [], fallo = ""; if (!fs.length) return;
    b.disabled = true;
    // De a una: así no se corta con muchas fotos en un celular
    fs.reduce(function (p, f, i) {
      return p.then(function () { b.textContent = fs.length > 1 ? "Subiendo " + (i + 1) + " de " + fs.length + "…" : "Subiendo…"; return achicar(f).then(function (bl) { return api("POST", "/api/upload", bl); }).then(function (d) { us.push(d.url); }).catch(function (x) { fallo = x.message; }); });
    }, Promise.resolve()).then(function () {
      b.disabled = false; b.textContent = "Subir desde este dispositivo";
      if ($("fotos").open && us.length) $("fotos").close();
      if (us.length) fn(us);
      decir(fallo ? (us.length ? "Se cargaron " + us.length + " de " + fs.length + ". " : "") + fallo : us.length > 1 ? us.length + " fotos cargadas. Falta guardar los cambios." : "Foto cargada. Falta guardar los cambios.");
    });
  });

  /* ---------- Revisar antes de guardar ---------- */
  function revisar() {
    var e = {}, T = C.textos, falta = function (p, m) { e[p] = m; };
    var ob = { DESTINOS: [["nombre", "Escribí el nombre."], ["txt", "Escribí una descripción corta."]], PROMOS: [["titulo", "Escribí el título."], ["detalle", "Escribí qué incluye."], ["img", "Elegí una foto para la promoción."]], PORTAL: [["titulo", "Escribí el destino."]], OPINIONES: [["texto", "Escribí la opinión."], ["nombre", "Escribí el nombre del viajero."]], EQUIPO: [["nombre", "Escribí el nombre."]], FAQ: [["p", "Escribí la pregunta."], ["r", "Escribí la respuesta."]], GALERIA: [["img", "Elegí una foto."], ["pie", "Escribí el lugar de la foto."]] };
    LISTAS.forEach(function (k) { C[k].forEach(function (d, i) { if (d.oculto) return; ob[k].forEach(function (o) { if (!String(d[o[0]] || "").trim()) falta(k + "." + i + "." + o[0], o[1]); }); }); });
    C.DESTINOS.forEach(function (d, i) { if (d.nombre && C.DESTINOS.some(function (x, j) { return j < i && norm(x.nombre) === norm(d.nombre) && (x.region === "deportes") === (d.region === "deportes"); })) falta("DESTINOS." + i + ".nombre", "Ya hay otro con este nombre."); });
    var wa = function (p, v, ob) { if (ob && !v) falta(p, "Escribí el número de WhatsApp."); else if (v && (v.length < 11 || v.length > 15)) falta(p, "Faltan o sobran números. Escribilo con la característica, por ejemplo 351 226 5069."); };
    wa("WA", C.WA, true); C.EQUIPO.forEach(function (d, i) { wa("EQUIPO." + i + ".wa", d.wa || ""); (d.opiniones || []).forEach(function (o, j) { if (o.texto && !o.autor) falta("EQUIPO." + i + ".opiniones." + j + ".autor", "Escribí el nombre del cliente."); }); });
    if (!T["hero.t1"].trim()) falta("t:hero.t1", "La portada necesita un título.");
    if (![1, 2, 3, 4, 5, 6].some(function (i) { return T["hero.f" + i]; })) falta("t:hero.f1", "La portada necesita al menos una foto.");
    [1, 2, 3, 4, 5, 6].forEach(function (i) { if (T["hero.f" + i] && !String(T["hero.p" + i] || "").trim()) falta("t:hero.p" + i, "Escribí el lugar de la foto."); });
    [["contacto.canal", /^https:\/\/(www\.)?whatsapp\.com\/channel\/[\w-]+$/, "Tiene que empezar con https://whatsapp.com/channel/"], ["contacto.fb", /^https:\/\/([\w-]+\.)*facebook\.com\/\S+$/, "Pegá el link de la página de Facebook."], ["contacto.tt", /^https:\/\/([\w-]+\.)*tiktok\.com\/\S+$/, "Pegá el link del perfil de TikTok."], ["contacto.yt", /^https:\/\/([\w-]+\.)*youtube\.com\/\S+$/, "Pegá el link del canal de YouTube."],
      ["legal.fiscal", /^https?:\/\/([\w-]+\.)*(afip|arca)\.gob\.ar\/\S+$/, "Tiene que ser un link de afip.gob.ar o arca.gob.ar."], ["contacto.ig", /^@[\w.]{1,30}$/, "Escribilo así: @loytravelgroup"], ["contacto.mail", /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i, "Revisá el mail."], ["legal.mail", /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i, "Revisá el mail."]
    ].forEach(function (x) { if (T[x[0]] && !x[1].test(T[x[0]].trim())) falta("t:" + x[0], x[2]); });
    if (T["legal.cuit"]) { var d = T["legal.cuit"].replace(/\D/g, ""), s = 0; "5432765432".split("").forEach(function (m, i) { s += m * d[i]; }); if (d.length !== 11 || (11 - s % 11) % 11 !== +d[10]) falta("t:legal.cuit", "Ese CUIT no existe. Revisá los números."); }
    return e;
  }
  function irA(p) {
    var x = p.split("."), k = x[0], t = p.slice(0, 2) === "t:" ? tabDe(p) : k === "DESTINOS" ? (C.DESTINOS[x[1]].region === "deportes" ? "clubes" : "destinos") : DEL[k];
    tab = t; if (location.hash !== "#" + t) history.replaceState(null, "", "#" + t);
    busca = region = ""; abierto = LISTAS.indexOf(k) > -1 ? C[k][+x[1]] : null; menu(false); dibujar();
    var el = cont.querySelector('[data-p="' + p + '"], [data-foto="' + p + '"]'); if (!el) return;
    el.scrollIntoView({ block: "center" }); (el.dataset.p ? el : el.querySelector("button")).focus({ preventScroll: true });
  }

  /* ---------- Guardar ---------- */
  function guardar(juntado) {
    var env = clone(C); ocupado = true; estado();
    return api("PUT", "/api/content", { content: env, base: meta.v, baseAt: meta.at || 0, cambios: nombres(partes(B, env)).join(", ") }).then(function (d) {
      B = env; meta = d.meta; hist.unshift(meta); hist = hist.slice(0, 25); ocupado = false; yaToco(); pieMenu(); if (tab === "inicio" || tab === "historial" || juntado) redibujar();
      decir((juntado ? "Publicado, junto con lo que guardó " + juntado + "." : DEMO ? "Guardado. Ya lo ves en la web desde este navegador." : "Publicado. Puede tardar hasta un minuto en verse."), "Ver la web", function () { open("./", "_blank", "noopener"); });
    }).catch(function (e) {
      ocupado = false; estado();
      if (e.status !== 409) { if (e.status !== 401) decir(e.message + " Tus cambios siguen acá."); return; }
      var suyo = completo(e.d.content), m = e.d.meta;
      return juntar(B, C, suyo, m.q).then(function (r) {
        if (!r) { decir("No se guardó nada. Tus cambios siguen acá."); return; }
        C = r; B = suyo; meta = m; abierto = null; api("GET", "/api/historial").then(function (h) { hist = h.hist; pieMenu(); }).catch(function () {});
        yaToco(); if (!pend.length) { dibujar(); decir("Quedó la versión de " + m.q + "."); return; }
        return guardar(m.q);
      });
    });
  }
  $("save").addEventListener("click", function () {
    if (document.activeElement && document.activeElement.blur && document.activeElement !== this) document.activeElement.blur();
    if (ocupado) return; yaToco(); if (!pend.length) return;
    errores = revisar(); var l = Object.keys(errores);
    if (l.length) { irA(l[0]); decir(l.length === 1 ? "Falta un dato para poder guardar." : "Faltan " + l.length + " datos para poder guardar. Te llevamos al primero."); return; }
    // opiniones de asesores que quedaron en blanco
    C.EQUIPO.forEach(function (d) { d.opiniones = (d.opiniones || []).filter(function (o) { return o.texto; }); });
    guardar();
  });
  function volver(v, corto) {
    var h = hist.filter(function (x) { return x.v === v; })[0];
    preguntar(corto ? "¿Deshacer el último guardado?" : "¿Volver a esta versión?", (h && v !== "0" ? "La web va a quedar como estaba " + cuando(h.at).toLowerCase() + "." : "La web va a quedar con el contenido original.") + (pend.length ? " Los cambios que tenés sin guardar se pierden." : "") + " Se publica en el momento.", [["si", corto ? "Deshacer" : "Volver a esta versión"], ["", "Cancelar"]]).then(function (r) {
      if (!r) return;
      api("POST", "/api/historial", { v: v }).then(function (d) { B = completo(d.content); C = clone(B); meta = d.meta; hist.unshift(meta); hist = hist.slice(0, 25); errores = {}; abierto = null; yaToco(); pieMenu(); dibujar(); menu(false); decir("Listo, la web ya cambió. Si te arrepentís, tocá Deshacer el último guardado."); }).catch(function (x) { decir(x.message); });
    });
  }
  $("undo").addEventListener("click", function () { volver(hist[1] ? hist[1].v : "0", true); });
  addEventListener("beforeunload", function (e) { if (yo && !window.LOY_DEMO_LISTO && partes(B, C).length) { guardarBorrador(); e.preventDefault(); e.returnValue = ""; } });

  /* ---------- Vista previa ---------- */
  $("preview").addEventListener("click", function () {
    window.LOY_VISTA = JSON.stringify(C); $("prev").showModal();
    $("prevWeb").src = (DEMO ? "index.html" : "./") + "?vista=1&t=" + Date.now() + "#" + (ANCLA[tab] || "inicio");
  });
  $("prev").addEventListener("close", function () { $("prevWeb").src = "about:blank"; });
  $("prev").querySelector(".seg").addEventListener("click", function (e) {
    var b = e.target.closest("[data-w]"); if (!b) return;
    this.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); $("prev").querySelector(".prev__marco").dataset.w = b.dataset.w;
  });
})();
