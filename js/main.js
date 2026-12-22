(function () {
  "use strict";
  document.documentElement.classList.add("js");
  /* ---------- Cambios hechos desde el panel ----------
     LOY_SAVED: lo publicado. Con ?vista=1, la vista previa del panel muestra el borrador. */
  var saved = window.LOY_SAVED, vista = /[?&]vista=1/.test(location.search), PAGOS0 = window.LOY_TEXTOS["pagos.lista"];
  if (vista) try { saved = JSON.parse(parent.LOY_VISTA); } catch (e) { vista = false; }
  var LISTAS = ["DESTINOS", "PROMOS", "PORTAL", "OPINIONES", "EQUIPO", "FAQ", "GALERIA"];
  if (saved && typeof saved === "object") {
    if (saved.textos) Object.assign(window.LOY_TEXTOS, saved.textos);
    LISTAS.forEach(function (k) { if (Array.isArray(saved[k])) window["LOY_" + k] = saved[k]; });
    if (saved.WA) window.LOY_WA = saved.WA;
  }
  LISTAS.forEach(function (k) { window["LOY_" + k] = window["LOY_" + k].filter(function (x) { return !x.oculto; }); });
  var hoy = window.LOY_hoy();
  window.LOY_PROMOS = window.LOY_PROMOS.filter(function (p) { return !p.vence || p.vence >= hoy; });
  var T = window.LOY_TEXTOS, ocultar = []; // secciones sin contenido o apagadas desde el panel
  // Parte de la foto que siempre se ve (se elige en el panel)
  var foco = function (f) { return /^\d{1,3}% \d{1,3}%$/.test(f || "") ? ' style="object-position:' + f + '"' : ""; };
  document.querySelectorAll("[data-k]").forEach(function (el) {
    var v = T[el.dataset.k]; if (v == null) return;
    el.textContent = v;
    if (!v.trim()) el.hidden = true;
  });
  document.querySelectorAll("[data-par]").forEach(function (el) { if (!el.textContent.trim()) el.hidden = true; });
  document.querySelectorAll("[data-k-src]").forEach(function (el) { var v = T[el.dataset.kSrc]; if (v) el.src = v; if (T["foco." + el.dataset.kSrc]) el.style.objectPosition = T["foco." + el.dataset.kSrc]; });
  // La foto del banner se carga recién cuando falta poco para llegar
  document.querySelectorAll("[data-k-bg]").forEach(function (el) {
    var v = T[el.dataset.kBg], poner = function () { el.style.backgroundImage = "url(" + JSON.stringify(v) + ")"; if (T["foco." + el.dataset.kBg]) el.style.backgroundPosition = T["foco." + el.dataset.kBg]; }; if (!v) return;
    if (!("IntersectionObserver" in window)) { poner(); return; }
    new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { poner(); o.disconnect(); } }, { rootMargin: "1200px 0px" }).observe(el);
  });
  if (T["nos.foto"] !== "img/nosotros.jpg") document.getElementById("nosCap").hidden = true;
  if (!T["nos.foto"]) document.querySelector(".nos").classList.add("nos--sola");

  var WA = window.LOY_WA;
  document.querySelectorAll('[data-k="contacto.ig"]').forEach(function (el) {
    var u = el.textContent.trim().replace(/^@/, "");
    if (/^[\w.]{1,30}$/.test(u)) el.innerHTML = '<a href="https://www.instagram.com/' + u + '/" target="_blank" rel="noopener">@' + u + "</a>";
  });
  // Redes, mail y teléfono: aparecen solo si están cargados
  document.querySelectorAll("[data-link]").forEach(function (el) {
    var k = el.dataset.link, v = String(T[k] || "").trim(), a = el.querySelector("a");
    if (k === "contacto.mail" ? /^[^\s@"<>]+@[^\s@"<>]+\.[a-z]{2,}$/i.test(v) : k === "contacto.tel" ? v.replace(/\D/g, "").length > 6 : /^https:\/\/([\w-]+\.)*(facebook|tiktok|youtube)\.com\//.test(v)) {
      el.hidden = false;
      if (k === "contacto.mail") { a.href = "mailto:" + v; a.textContent = v; }
      else if (k === "contacto.tel") { a.href = "tel:" + v.replace(/[^\d+]/g, ""); a.textContent = v; }
      else { a.href = v; a.target = "_blank"; a.rel = "noopener"; }
    }
  });
  if (T["contacto.dir"]) document.getElementById("comoLlegar").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(T["contacto.dir"] + ", Argentina");
  if (saved) try { // ficha para Google con los datos al día
    var ficha = document.querySelector('script[type="application/ld+json"]'), J = JSON.parse(ficha.textContent);
    J.telephone = "+" + WA; J.address.streetAddress = String(T["contacto.dir"]).split(",")[0];
    J.sameAs = [document.querySelector('[data-k="contacto.ig"] a'), T["contacto.fb"], T["contacto.tt"], T["contacto.yt"]].map(function (x) { return x && x.href || x; }).filter(Boolean);
    ficha.textContent = JSON.stringify(J);
  } catch (e) {}
  var waLink = function (msg) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(msg); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  function bindWa(root) {
    (root || document).querySelectorAll("[data-wa]").forEach(function (a) {
      var num = a.getAttribute("data-wa-num");
      a.href = num ? "https://wa.me/" + num + "?text=" + encodeURIComponent(a.getAttribute("data-wa")) : waLink(a.getAttribute("data-wa"));
      a.target = "_blank"; a.rel = "noopener";
    });
  }

  /* ---------- Destinos + buscador ---------- */
  var grid = document.getElementById("gridDest");
  var list = document.getElementById("listDest");
  var D = window.LOY_DESTINOS;
  var REG = [["nacionales", "Nacionales"], ["brasil", "Brasil"], ["caribe", "Caribe"], ["latam", "Latinoamérica"], ["eeuu", "Estados Unidos"], ["europa", "Europa"], ["asia", "Asia"], ["cruceros", "Cruceros"], ["mundo", "África y Oceanía"], ["eventos", "Eventos"], ["deportes", "Clubes"]];
  var regName = function (r) { for (var k = 0; k < REG.length; k++) if (REG[k][0] === r) return REG[k][1]; return ""; };
  D.forEach(function (d) { if (!regName(d.region)) d.region = "brasil"; });
  // Dibujo de cada región: se ve cuando la salida todavía no tiene foto
  var PALM = '<path d="M296 250c4-50 2-84-10-118" fill="none" stroke="#0004" stroke-width="9" stroke-linecap="round"/><path d="M286 132c-26-24-56-20-72 2 26-8 48-8 72-2Zm0 0c-10-32-38-46-64-38 28 6 46 18 64 38Zm0 0c6-34 34-50 62-42-28 6-46 20-62 42Zm0 0c26-20 56-14 70 10-24-10-46-12-70-10Z" fill="#0005"/>';
  var SEA = '<path class="sc-mov" d="M-40 196q30-14 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0V320H-40Z" fill="#fff3"/><path d="M-40 222q30-12 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0V320H-40Z" fill="#fff3"/>';
  var SCENES = {
    nacionales: '<path d="M-10 230 70 110l46 62 66-104 78 116 50-60 100 106v90H-10Z" fill="#0003"/><path d="m182 68-26 41 18-6 12 12 14-10 14 11ZM70 110l-17 26 14-5 12 9 8-8Z" fill="#fffb"/><path d="M-10 226h420v90H-10Z" fill="#fff3"/><path class="sc-mov" d="M30 244h90M170 256h120M80 272h60" stroke="#fff6" stroke-width="4" stroke-linecap="round"/>',
    brasil: SEA + PALM, caribe: SEA + PALM,
    latam: '<path d="M-10 240 90 130l50 50 70-126 60 104 40-34 100 116v80H-10Z" fill="#0003"/><path d="M60 250v-18h34v-18h34v-18h34v-18h76v18h34v18h34v18h34v18Z" fill="#fff4"/>',
    eeuu: '<path d="M20 260V150h40v-40h34v64h22V72h16l8-34 8 34h16v80h24v-54h44v78h22v-48h42v88h50v44Z" fill="#0004"/><path d="M72 128v90M150 92v120M222 116v90M290 150v70" stroke="#fff7" stroke-width="5" stroke-dasharray="5 11"/>',
    europa: '<path d="M10 260v-70h50v-24q26-44 52 0v24h36v70Z" fill="#0004"/><path d="M86 122v-20" stroke="#0005" stroke-width="4"/><path d="M196 260c22-54 30-110 34-196h8c4 86 12 142 34 196h-22q-16-34-32 0Z" fill="#fff5"/><path d="M210 196h48M220 146h28" stroke="#fff8" stroke-width="5"/><path d="M290 260v-82h84v82Zm-6-82h96l-48-30Z" fill="#0004"/>',
    asia: '<path d="m-10 250 110-130 26 24 24-20 110 126Z" fill="#fff3"/><path d="m100 120-24 28 18-4 12 10 20-10Z" fill="#fffb"/><path d="M246 260v-34h84v34Zm-22-34q30-6 40-26h48q10 20 40 26Zm34-26v-22h60v22Zm-18-22q24-6 34-24h28q10 18 34 24Zm34-24v-18h28v18Zm-14-18q20-6 28-28 8 22 28 28Z" fill="#0005"/>',
    cruceros: SEA + '<g class="sc-bob"><path d="M90 196h230l-30 44H120Z" fill="#fffc"/><path d="M130 196v-26h150v26Zm20-26v-24h104v24Zm64-24v-26h24v26Z" fill="#fff9"/><path d="M142 183h126" stroke="#0005" stroke-width="6" stroke-dasharray="8 9"/></g>',
    mundo: '<path d="M-10 240q110-60 210-14t210-20v110H-10Z" fill="#0003"/><path d="M272 224c2-34-2-52 0-76M272 178l30-26M272 186l-28-28" stroke="#0006" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M200 154q72-56 146 0Z" fill="#0005"/>',
    eventos: '<g class="sc-luz"><path d="M80 40 10 260h110ZM200 30l-50 230h100ZM320 40l-40 220h110Z" fill="#fff2"/></g><path d="M-10 260q10-20 24-8 6-26 28-10 10-24 30-4 12-22 32 0 10-26 32-4 12-22 32 2 12-26 32-2 12-24 32 0 12-24 32 2 12-22 32-2 12-24 32 2 12-20 32 0 12-18 40 6v60H-10Z" fill="#0006"/>',
    deportes: '<path d="M-10 214h420v110H-10Z" fill="#fff2"/><path d="M140 190V36M260 190V36M140 112h120" stroke="#fffb" stroke-width="8" stroke-linecap="round"/><g class="sc-bola"><ellipse cx="200" cy="72" rx="25" ry="16" transform="rotate(-28 200 72)" fill="#fff"/><path d="m190 77 20-11" stroke="#222" stroke-width="3"/></g>'
  };
  // Algunos destinos tienen su propio dibujo, según el nombre
  var VARIANTES = [
    [/catarata|iguaz/i, "#5fb0d4", '<path d="M-10 120h130v180H-10ZM290 104h120v196H290Z" fill="#0f4d36"/><path d="M-10 120q20-20 40-6 20-20 44-4 24-16 46 10v14H-10ZM290 104q24-22 44-4 22-16 40 0 20-14 36 4v14H290Z" fill="#2f8a5d"/><path d="M104 128q24-16 48 0t48 0 48 0 56 0V290H104Z" fill="#e3f4fb"/><path d="M152 128q8 80-4 160M200 130q-6 80 4 160M248 128q8 80-2 160" stroke="#2f7f8f" stroke-opacity=".45" stroke-width="10" fill="none"/><path class="sc-agua" d="M122 134v156M137 130v160M170 126v164M184 130v160M216 134v156M232 130v160M264 126v164M282 130v160" stroke="#9fd3ea" stroke-width="3" stroke-linecap="round" stroke-dasharray="70 14" fill="none"/><path class="sc-mov" d="M80 262q20-26 44-12 16-24 44-10 22-22 48-4 26-20 48 2 28-14 44 12 26-4 32 26H70Z" fill="#fffb"/>'],
    [/salta|jujuy|norte|humahuaca/i, "#f2cf9a", '<path d="M-10 170 80 96l70 50 80-64 80 56 100-40v220H-10Z" fill="#8c3b2a"/><path d="M-10 196 80 128l70 46 80-60 80 54 100-38v190H-10Z" fill="#c9613a"/><path d="M-10 222 80 160l70 42 80-56 80 52 100-36v160H-10Z" fill="#e59a4f"/><path d="M-10 248 80 192l70 38 80-52 80 50 100-34v130H-10Z" fill="#7f9a6a"/>'],
    [/mendoza|cuyo/i, "#f4b183", '<path d="M-10 200 70 110l50 50 74-92 70 92 50-46 96 86v110H-10Z" fill="#6b4a6e"/><path d="m194 68-28 35 16-4 14 11 12-9 14 2Z" fill="#fffc"/><path d="M-10 200h420v110H-10Z" fill="#4d7a3a"/><path d="M190 200-60 320M196 200 60 320M200 200 160 320M204 200l56 120M210 200l130 120M216 200l250 120" stroke="#2f5426" stroke-width="9"/>'],
    [/torneo|encuentro|hockey/i, "", '<path d="M-10 190h420v130H-10Z" fill="#fff2"/><path d="M150 52 236 158q14 20 32 6" fill="none" stroke="#fffd" stroke-width="13" stroke-linecap="round"/><path d="M250 52 164 158q-14 20-32 6" fill="none" stroke="#FFB05C" stroke-width="13" stroke-linecap="round"/><g class="sc-bola"><circle cx="200" cy="66" r="13" fill="#fff"/></g>'],
    [/gira/i, "", '<path d="M-10 176h420" stroke="#fff5" stroke-width="5" stroke-dasharray="26 18"/><g class="sc-bob"><rect x="110" y="72" width="190" height="84" rx="14" fill="#fffd"/><path d="M124 86h36v30h-36Zm44 0h36v30h-36Zm44 0h36v30h-36Zm44 0h34v44h-34Z" fill="#33373d"/><path d="M110 134h146" stroke="#FF8200" stroke-width="7"/><circle cx="148" cy="158" r="15" fill="#17181b" stroke="#fff" stroke-width="5"/><circle cx="262" cy="158" r="15" fill="#17181b" stroke="#fff" stroke-width="5"/></g>']
  ];
  window.loyFoto = function (d) {
    var r = regName(d.region) ? d.region : "brasil", dib = SCENES[r], fondo = "";
    if (r === "nacionales" || r === "deportes") VARIANTES.some(function (v) {
      if (!v[0].test(d.nombre) || (r === "deportes") !== !v[1]) return false;
      dib = v[2]; fondo = v[1]; return true;
    });
    return d.img ? '<img src="' + esc(d.img) + '" alt="' + esc(d.nombre) + '" loading="lazy"' + foco(d.foco) + '>'
      : '<div class="dest__ph dest__ph--' + r + '"' + (fondo ? ' style="background:' + fondo + '"' : "") + ' aria-hidden="true"><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">' + (r === "deportes" || r === "eventos" ? "" : '<circle cx="140" cy="92" r="22" fill="#fff5"/>') + dib + "</svg></div>";
  };
  var CBA = window.LOY_CBA, lugar = window.LOY_lugar, km = window.LOY_km; // base.js

  function destCard(d, i) {
    var l = lugar(d);
    return '<a href="#" class="dest reveal' + (d.destacado ? " dest--big" : "") + '" data-i="' + i + '"' + (d.region === "deportes" ? "" : ' aria-haspopup="dialog"') + ' data-wa="Hola Loytravel, ' + (d.region === "deportes" ? "quiero consultar para nuestro club por: " : d.region === "eventos" || d.region === "cruceros" ? "quiero consultar por: " : "quiero consultar por un viaje a ") + esc(d.nombre) + '">' +
      '<span class="dest__foto">' + window.loyFoto(d) + (d.ejemplo ? '<span class="dest__ej">Ejemplo</span>' : /^img\/club-/.test(d.img) ? '<span class="dest__ej">Foto ilustrativa</span>' : "") + "</span>" +
      '<div class="dest__body"><h3>' + esc(d.nombre) + '</h3><span class="dest__zona">' + esc(d.zona) + "</span>" +
      (l ? '<span class="dest__km">' + km(l) + "</span>" : "") + "<p>" + esc(d.txt) + "</p></div></a>";
  }
  grid.innerHTML = D.map(function (d, i) { return d.region === "deportes" ? "" : destCard(d, i); }).join("");
  // Salidas para clubes: van en su propia sección
  var gridClubes = document.getElementById("gridClubes");
  if (gridClubes) gridClubes.innerHTML = D.map(function (d, i) { return d.region === "deportes" ? destCard(d, i).replace('data-i="', 'data-c="') : ""; }).join("");
  list.innerHTML = D.map(function (d) { return '<option value="' + esc(d.nombre) + '">'; }).join("");

  var q = document.getElementById("q"), chips = document.getElementById("chips"), empty = document.getElementById("empty");
  var filtro = "todos", TOPE = 9, abierto = false, verMas = document.getElementById("verMas");
  var norm = function (s) { return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); };
  function filtrar(e) {
    var t = norm(q.value.trim()), visibles = 0, n = 0, corta = filtro === "todos" && !t && !abierto;
    grid.querySelectorAll(".dest").forEach(function (el) {
      var d = D[el.dataset.i];
      var okT = !t || norm(d.nombre + " " + d.zona + " " + d.txt + " " + regName(d.region)).indexOf(t) > -1;
      var okF = filtro === "todos" || d.region === filtro;
      var ok = okT && okF; if (ok) n++;
      el.hidden = !ok || (corta && n > TOPE);
      el.classList.remove("is-filtro");
      if (!el.hidden) {
        if (e) { el.classList.add("is-in"); void el.offsetWidth; el.style.animationDelay = Math.min(visibles, 10) * 45 + "ms"; el.classList.add("is-filtro"); }
        visibles++;
      }
    });
    verMas.hidden = !(corta && n > TOPE);
    empty.hidden = visibles > 0;
    grid.classList.toggle("is-una", visibles === 1);
    if (e) mapaFiltro();
  }
  // Filtros: solo las regiones que tienen al menos una salida cargada
  chips.innerHTML = '<button type="button" class="chip is-on" aria-pressed="true" data-f="todos">Todos</button>' + REG.filter(function (r) {
    return r[0] !== "deportes" && D.some(function (d) { return d.region === r[0]; });
  }).map(function (r) { return '<button type="button" class="chip" aria-pressed="false" data-f="' + r[0] + '">' + r[1] + "</button>"; }).join("") +
    '<a class="chip" href="#clubes">Clubes</a>';
  q.addEventListener("input", filtrar);
  verMas.addEventListener("click", function (e) { abierto = true; filtrar(e); var nueva = grid.querySelectorAll(".dest")[TOPE]; if (nueva) nueva.focus({ preventScroll: true }); });
  filtrar();
  chips.addEventListener("click", function (e) {
    var b = e.target.closest(".chip"); if (!b || b.tagName === "A") return;
    chips.querySelectorAll(".chip").forEach(function (c) { c.classList.toggle("is-on", c === b); if (c.tagName !== "A") c.setAttribute("aria-pressed", c === b); });
    filtro = b.dataset.f; filtrar(e);
  });

  /* ---------- Mapa: la ruta sale de Córdoba hacia el destino que se está mirando ---------- */
  var quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var mapa = document.getElementById("mapa"), mRuta = document.getElementById("mapaRuta"), mAvion = document.getElementById("mapaAvion"), mEst = document.getElementById("mapaEstrella"), mKm = document.getElementById("mapaKm"), mPts = document.getElementById("mapaPts");
  var vista = [0, 0, 773, 433], cuadro = 0, activo = null, TODO = [0, 0, 773, 433];
  mEst.setAttribute("d", "M0-10 2.35-3.24 9.51-3.09 3.8 1.24 5.88 8.09 0 4 -5.88 8.09-3.8 1.24-9.51-3.09-2.35-3.24Z");
  mAvion.setAttribute("d", "M21 12c0-.8-.7-1.5-1.500-1.500H14L9 3H7l2.500 7.500H5L3.500 8.500H2L3 12l-1 3.500h1.500L5 13.500h4.500L7 21h2l5-7.500h5.500c.8 0 1.500-.7 1.500-1.500Z");
  mPts.innerHTML = D.map(function (d, i) { var l = lugar(d); return l ? '<circle class="mapa__pt" data-p="' + i + '" cx="' + l[1] + '" cy="' + l[2] + '"/>' : ""; }).join("");
  function encuadre(pts) { // zoom que muestra Córdoba y los puntos pedidos
    var xs = pts.map(function (p) { return p[0]; }).concat(CBA[0]), ys = pts.map(function (p) { return p[1]; }).concat(CBA[1]);
    var x0 = Math.min.apply(0, xs), x1 = Math.max.apply(0, xs), y0 = Math.min.apply(0, ys), y1 = Math.max.apply(0, ys);
    var w = Math.max((x1 - x0) * 1.5, (y1 - y0) * 1.7 * 1.35, 250), h = w * 433 / 773;
    if (w > 640) return TODO;
    return [Math.max(0, Math.min(773 - w, (x0 + x1 - w) / 2)), Math.max(0, Math.min(433 - h, (y0 + y1 - h) / 2)), w, h];
  }
  function pintar(l, k, v) {
    var z = v[2] / 773; mapa.setAttribute("viewBox", v.join(" "));
    mEst.setAttribute("transform", "translate(" + CBA[0] + " " + CBA[1] + ") scale(" + 1.5 * z + ")");
    mPts.querySelectorAll("circle").forEach(function (c) { c.setAttribute("r", 4.6 * z); });
    mRuta.style.display = mAvion.style.display = l ? "" : "none";
    if (!l) return;
    var dx = l[1] - CBA[0], dy = l[2] - CBA[1], c = [CBA[0] + dx / 2 + dy * 0.22, CBA[1] + dy / 2 - Math.abs(dx) * 0.22 - 6];
    mRuta.setAttribute("d", "M" + CBA[0] + " " + CBA[1] + "Q" + c[0] + " " + c[1] + " " + l[1] + " " + l[2]);
    var L = mRuta.getTotalLength(), p = mRuta.getPointAtLength(L * k), a = mRuta.getPointAtLength(Math.max(0, L * k - 1)), b = mRuta.getPointAtLength(Math.min(L, L * k + 1));
    mRuta.setAttribute("stroke-width", 3 * z); mRuta.setAttribute("stroke-dasharray", L * k + " " + (L + 9));
    mAvion.setAttribute("transform", "translate(" + p.x + " " + p.y + ") rotate(" + Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI + ") scale(" + 1.5 * z + ") translate(-12 -12)");
  }
  function volarA(i, pts) { // i: destino a mostrar (o null) · pts: puntos que tienen que entrar en el mapa
    var l = i == null ? null : lugar(D[i]), de = vista.slice(), a = l && !pts ? encuadre([[l[1], l[2]]]) : pts && pts.length ? encuadre(pts) : TODO, t0 = null;
    activo = i;
    mPts.querySelectorAll("circle").forEach(function (c) { c.classList.toggle("is-on", +c.dataset.p === i); });
    mKm.innerHTML = l ? "<b>" + esc(D[i].nombre) + "</b>A " + km(l) + " de Córdoba, en línea recta" : "<b>Salimos desde Córdoba</b>Elegí una región o un destino y te mostramos el recorrido";
    cancelAnimationFrame(cuadro);
    if (quieto) { vista = a; pintar(l, 1, a); return; }
    cuadro = requestAnimationFrame(function paso(t) {
      t0 = t0 || t; var k = Math.min(1, (t - t0) / 1300), e = 1 - Math.pow(1 - k, 3);
      vista = de.map(function (v, n) { return v + (a[n] - v) * Math.min(1, e * 1.25); });
      pintar(l, Math.max(0.02, e), vista);
      if (k < 1) cuadro = requestAnimationFrame(paso);
    });
  }
  function mostrar(i) { if (i !== activo && lugar(D[i])) volarA(i); }
  grid.addEventListener("pointerover", function (e) { var c = e.target.closest(".dest"); if (c && e.pointerType === "mouse") mostrar(+c.dataset.i); });
  grid.addEventListener("focusin", function (e) { var c = e.target.closest(".dest"); if (c) mostrar(+c.dataset.i); });
  if ("IntersectionObserver" in window) { // al bajar, el mapa sigue al destino que pasa por el centro de la pantalla
    var mira = new IntersectionObserver(function (es) {
      if (getComputedStyle(mapa.parentNode).position !== "sticky") return;
      es.forEach(function (x) { if (x.isIntersecting && scrollY > 40 && Date.now() > espera) mostrar(+x.target.dataset.i); });
    }, { rootMargin: "-49% 0px -49% 0px" });
    grid.querySelectorAll(".dest").forEach(function (c) { mira.observe(c); });
  }
  var espera = 0; // recién elegida una región, el mapa se queda en ella hasta que se vuelve a bajar
  function mapaFiltro() { // al elegir una región: se acerca a la zona y marca sus destinos
    var vis = []; espera = Date.now() + 1500;
    grid.querySelectorAll(".dest").forEach(function (el) { if (!el.hidden || filtro === "todos" && !q.value) vis.push(+el.dataset.i); });
    mPts.querySelectorAll("circle").forEach(function (c) { c.classList.toggle("is-off", vis.indexOf(+c.dataset.p) < 0); });
    var con = vis.filter(function (i) { return lugar(D[i]); }), pts = con.map(function (i) { var l = lugar(D[i]); return [l[1], l[2]]; });
    if (filtro === "todos" && !q.value.trim()) volarA(null); else volarA(con.length ? con[0] : null, pts);
  }
  mapaFiltro();

  /* ---------- Ficha del destino: se abre al tocar una tarjeta ---------- */
  var dm = document.getElementById("destModal"), dmBody = dm.querySelector(".modal__body");
  function incluyeDe(d) {
    if (d.incluye) return d.incluye;
    if (d.region === "eventos") return "Entrada, pasajes, hotel y traslados, según lo que necesites.";
    if (d.region === "cruceros") return "Crucero, traslados y asistencia al viajero, según lo que necesites.";
    return "Aéreos, hotel, traslados y asistencia al viajero, según lo que necesites.";
  }
  function abrirFicha(i) {
    var d = D[i], card = grid.querySelector('.dest[data-i="' + i + '"]');
    var otros = D.map(function (x, k) { return k; }).filter(function (k) { return k !== +i && D[k].region === d.region; }).slice(0, 3);
    dmBody.innerHTML = '<div class="ficha"><div class="ficha__foto">' + window.loyFoto(d) + (d.ejemplo ? '<span class="dest__ej">Ejemplo</span>' : "") + '</div><div class="ficha__txt">' +
      '<p class="ficha__zona">' + esc(regName(d.region) + (d.zona ? " · " + d.zona : "")) + '</p><h2 id="dmTitulo" tabindex="-1">' + esc(d.nombre) + "</h2><p>" + esc(d.txt) + "</p>" +
      "<dl>" + (d.epoca ? "<div><dt>Mejor época</dt><dd>" + esc(d.epoca) + "</dd></div>" : "") + "<div><dt>Qué armamos</dt><dd>" + esc(incluyeDe(d)) + "</dd></div>" +
      (lugar(d) ? "<div><dt>Desde Córdoba</dt><dd>" + km(lugar(d)) + " en línea recta</dd></div>" : "") + "<div><dt>Precio</dt><dd>Te lo cotizamos según fecha y pasajeros.</dd></div></dl>" +
      '<div class="ficha__btns"><button type="button" class="btn btn--primary" data-pedir="' + i + '">Pedir presupuesto</button><a class="btn" href="#" data-wa="' + esc(card.getAttribute("data-wa")) + '">Consultar por WhatsApp</a></div>' +
      (otros.length ? '<div class="ficha__otros"><b>También en ' + esc(regName(d.region)) + "</b>" + otros.map(function (k) { return '<button type="button" data-ficha="' + k + '">' + esc(D[k].nombre) + "</button>"; }).join("") + "</div>" : "") + "</div></div>";
    bindWa(dmBody);
    if (!dm.open) { dm.showModal(); document.body.style.overflow = "hidden"; }
    dm.scrollTop = 0; document.getElementById("dmTitulo").focus({ preventScroll: true });
  }
  grid.addEventListener("click", function (e) {
    var c = e.target.closest(".dest"); if (!c || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); abrirFicha(c.dataset.i);
  });
  dm.addEventListener("close", function () { document.body.style.overflow = ""; });
  dm.addEventListener("click", function (e) {
    if (e.target === dm || e.target.closest(".modal__close")) { dm.close(); return; }
    var o = e.target.closest("[data-ficha]"); if (o) { abrirFicha(o.dataset.ficha); return; }
    var p = e.target.closest("[data-pedir]"); if (!p) return;
    dm.close();
    var campo = document.getElementById("formViaje").elements.destino;
    campo.value = D[p.dataset.pedir].nombre;
    campo.dispatchEvent(new Event("input", { bubbles: true }));
    document.getElementById("solicitatuviaje").scrollIntoView();
  });

  /* ---------- Galería ---------- */
  document.getElementById("gallery").innerHTML = window.LOY_GALERIA.filter(function (g) { return g.img; }).map(function (g) {
    return '<button type="button" class="reveal" data-destino="' + esc(g.destino) + '"><span><img src="' + esc(g.img) + '" alt="" loading="lazy"' + foco(g.foco) + "></span><b>" + esc(g.pie) + "</b></button>";
  }).join("") || (ocultar.push("galeria"), "");
  // Cada foto abre la ficha de su destino (si sigue cargado)
  document.getElementById("gallery").addEventListener("click", function (e) {
    var b = e.target.closest("[data-destino]"); if (!b) return;
    var i = D.findIndex(function (d) { return d.nombre === b.dataset.destino; });
    if (i > -1) abrirFicha(i); else document.getElementById("destinos").scrollIntoView();
  });

  /* ---------- Pie: regiones con salidas y datos legales ---------- */
  var irA = function (f) { var b = chips.querySelector('[data-f="' + f + '"]'); if (b) b.click(); };
  document.getElementById("footReg").innerHTML = REG.filter(function (r) { return r[0] !== "deportes" && D.some(function (d) { return d.region === r[0]; }); })
    .map(function (r) { return '<li><a href="#destinos" data-ir="' + r[0] + '">' + r[1] + "</a></li>"; }).join("");
  document.getElementById("footReg").addEventListener("click", function (e) { var a = e.target.closest("[data-ir]"); if (a) { q.value = ""; irA(a.dataset.ir); } });
  document.getElementById("footLegal").textContent = [T["legal.razon"], T["legal.cuit"] && "CUIT " + T["legal.cuit"], T["legal.categoria"]].filter(Boolean).map(function (x) { return x + " · "; }).join("");
  if (/^https?:\/\/([\w-]+\.)*(afip|arca)\.gob\.ar\/[^\s"<>]*$/.test(T["legal.fiscal"] || ""))
    document.getElementById("footFiscal").innerHTML = ' · <a href="' + esc(T["legal.fiscal"]) + '" target="_blank" rel="noopener">Data Fiscal</a>';

  /* En el celular, el botón flotante aparece después de la portada para no tapar el texto */
  if ("IntersectionObserver" in window) new IntersectionObserver(function (es) {
    document.body.classList.toggle("en-portada", es[0].isIntersecting);
  }).observe(document.querySelector(".hero__in"));
  if ("IntersectionObserver" in window) { // se esconde donde taparía botones o campos
    var tapados = [], ojo = new IntersectionObserver(function (es) {
      es.forEach(function (x) { tapados = tapados.filter(function (t) { return t !== x.target; }); if (x.isIntersecting) tapados.push(x.target); });
      document.body.classList.toggle("tapa-boton", tapados.length > 0);
    }, { rootMargin: "-86% 0px 0px 0px" });
    document.querySelectorAll("#quiz, #formViaje, #formClub, .contacto__in").forEach(function (x) { ojo.observe(x); });
  }

  /* ---------- Promos ---------- */
  var PR = window.LOY_PROMOS;
  var dia = function (f) { var x = f.split("-"); return +x[2] + "/" + +x[1] + "/" + x[0]; };
  document.getElementById("gridPromo").innerHTML = PR.map(function (p) {
    return '<article class="promo reveal"><div class="promo__foto">' + (p.img ? '<img src="' + esc(p.img) + '" alt="" loading="lazy"' + foco(p.foco) + ">" : "") +
      '</div><div class="promo__body"><h3>' + esc(p.titulo) + "</h3><p>" + (p.etiqueta ? "<b>" + esc(p.etiqueta) + ".</b> " : "") + esc(p.detalle) + (p.vence ? " <small>Válida hasta el " + dia(p.vence) + ".</small>" : "") + "</p>" +
      '<a href="#" class="btn btn--primary btn--sm" data-wa="Hola Loytravel, quiero el precio de la promo: ' + esc(p.titulo) + '">Consultar precio</a></div></article>';
  }).join("");
  document.getElementById("promoNote").hidden = !PR.some(function (p) { return p.ejemplo; });
  if (!PR.length) ocultar.push("promos");

  /* ---------- Preguntas frecuentes y formas de pago ---------- */
  document.getElementById("faqLista").innerHTML = window.LOY_FAQ.map(function (f) { return "<div><dt>" + esc(f.p) + "</dt><dd>" + esc(f.r) + "</dd></div>"; }).join("");
  var pagos = (T["pagos.lista"] || "").split("\n").map(function (x) { return x.trim(); }).filter(Boolean);
  document.getElementById("pagosLista").innerHTML = pagos.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("");
  if (T["pagos.lista"] !== PAGOS0 && pagos.length) document.getElementById("formViaje").elements.pago.innerHTML = pagos.map(function (x) { return "<option>" + esc(x) + "</option>"; }).join("");
  if (!pagos.length) document.getElementById("pagos").hidden = true;
  if (!window.LOY_FAQ.length && !pagos.length) ocultar.push("faq");

  /* ---------- Canal de difusión ---------- */
  var canal = String(T["contacto.canal"] || "").trim();
  if (/^https:\/\/(www\.)?whatsapp\.com\/channel\/[\w-]+$/.test(canal)) {
    document.querySelectorAll(".js-canal").forEach(function (el) {
      el.hidden = false;
      if (el.tagName === "A") { el.href = canal; el.target = "_blank"; el.rel = "noopener"; }
    });
  }

  /* ---------- Portal digital (se muestra u oculta desde el panel) ---------- */
  var verPortal = T["portal.ver"] !== "no";
  var P = window.LOY_PORTAL || [];
  if (!verPortal || !P.length) ocultar.push("portal");
  var ytOk = function (id) { return /^[\w-]{11}$/.test(id); };
  document.getElementById("gridPortal").innerHTML = P.map(function (p, i) {
    return '<button type="button" class="pcard reveal" data-portal="' + i + '">' +
      (p.img ? '<img src="' + esc(p.img) + '" alt="" loading="lazy"' + foco(p.foco) + ">" : "") +
      (p.ejemplo ? '<span class="op__tag">Ejemplo</span>' : "") +
      '<span class="pcard__body"><small>' + esc(p.sub || "") + "</small><h3>" + esc(p.titulo || "") + '</h3><span class="pcard__cta">Ver material</span></span></button>';
  }).join("");
  document.getElementById("portalNote").hidden = !P.some(function (p) { return p.ejemplo; });

  var pmodal = document.getElementById("portalModal"), lb = document.getElementById("lightbox"), lbFotos = [], lbI = 0;
  document.getElementById("gridPortal").addEventListener("click", function (e) {
    var bt = e.target.closest("[data-portal]"); if (!bt) return;
    var p = P[bt.dataset.portal], fotos = p.fotos || [], vids = (p.videos || []).filter(ytOk);
    lbFotos = fotos;
    pmodal.querySelector(".modal__body").innerHTML = '<div class="pmodal__in"><div><h3>' + esc(p.titulo) + "</h3><p>" + esc(p.sub || "") + "</p></div>" +
      (fotos.length ? '<h4>Fotos</h4><div class="pgal">' + fotos.map(function (f, j) {
        return '<button type="button" data-ph="' + j + '" aria-label="Ampliar foto ' + (j + 1) + '"><img src="' + esc(f) + '" alt="" loading="lazy"></button>';
      }).join("") + "</div>" : "") +
      (vids.length ? '<h4>Videos</h4><div class="pvid">' + vids.map(function (id) {
        return '<div class="pvid__item"><iframe src="https://www.youtube-nocookie.com/embed/' + id + '?rel=0" title="Video de ' + esc(p.titulo) + '" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe></div>';
      }).join("") + "</div>" : "") +
      (!fotos.length && !vids.length ? '<p class="pmodal__empty">Muy pronto vas a encontrar acá fotos y videos de este destino.</p>' : "") +
      '<a href="#" class="btn btn--primary" data-wa="Hola Loytravel, vi el material de ' + esc(p.titulo) + ' en el portal digital y quiero consultar">Quiero viajar a ' + esc(p.titulo) + "</a></div>";
    bindWa(pmodal); pmodal.showModal(); document.body.style.overflow = "hidden";
  });
  pmodal.addEventListener("close", function () {
    pmodal.querySelector(".modal__body").innerHTML = ""; // corta los videos que estaban sonando
    document.body.style.overflow = "";
  });
  pmodal.addEventListener("click", function (e) {
    if (e.target === pmodal || e.target.closest(".modal__close")) { pmodal.close(); return; }
    var ph = e.target.closest("[data-ph]"); if (ph) showPhoto(+ph.dataset.ph);
  });
  function showPhoto(i) {
    lbI = (i + lbFotos.length) % lbFotos.length;
    lb.querySelector("img").src = lbFotos[lbI];
    lb.querySelector(".lightbox__count").textContent = (lbI + 1) + " de " + lbFotos.length;
    lb.querySelectorAll(".lightbox__prev, .lightbox__next").forEach(function (b) { b.hidden = lbFotos.length < 2; });
    if (!lb.open) lb.showModal();
  }
  lb.addEventListener("click", function (e) {
    var b = e.target.closest("[data-lb]");
    if (b) { if (b.dataset.lb === "x") lb.close(); else showPhoto(lbI + +b.dataset.lb); }
    else if (e.target === lb) lb.close();
  });
  lb.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") showPhoto(lbI + 1);
    if (e.key === "ArrowLeft") showPhoto(lbI - 1);
  });

  /* ---------- Opiniones reales (si las cargaron en el panel) ---------- */
  if (!window.LOY_OPINIONES.length) ocultar.push("opiniones");
  else {
    document.getElementById("gridOp").innerHTML = window.LOY_OPINIONES.map(function (o) {
      return '<blockquote class="op op--real reveal"><p>“' + esc(o.texto) + '”</p><footer>' + esc(o.nombre) + (o.destino ? " · " + esc(o.destino) : "") + "</footer></blockquote>";
    }).join("");
  }

  /* ---------- Equipo de ventas ---------- */
  if (!window.LOY_EQUIPO.length) ocultar.push("equipo");
  document.getElementById("gridTeam").innerHTML = window.LOY_EQUIPO.map(function (v) {
    var first = String(v.nombre).split(" ")[0];
    return '<article class="seller reveal"><div class="seller__top">' + (v.foto ? '<div class="seller__av"><img src="' + esc(v.foto) + '" alt=""' + foco(v.foco) + "></div>" : "") +
      "<div><h3>" + esc(v.nombre) + '</h3><span class="seller__role">' + esc(v.rol) + (v.ejemplo ? " (ejemplo)" : "") + "</span><p>" + esc(v.esp) + "</p></div></div>" +
      '<div class="seller__ops">' + (v.opiniones || []).map(function (o) {
        return "<blockquote><p>“" + esc(o.texto) + "”</p><footer>" + esc(o.autor) + "</footer></blockquote>";
      }).join("") + "</div>" +
      '<a href="#" class="btn" data-wa="Hola Loytravel, quiero hablar con ' + esc(first) + ' para armar un viaje"' + (v.wa ? ' data-wa-num="' + esc(v.wa) + '"' : "") + ">Hablar con " + esc(first) + "</a></article>";
  }).join("");

  /* ---------- Test: ¿Qué viaje es para vos? ---------- */
  var QZ = [
    { q: "¿Con quién viajás?", ops: [["En pareja", "pareja"], ["En familia, con chicos", "familia"], ["Con amigos", "amigos"], ["Solo/a", "solo"]] },
    { q: "¿Qué no puede faltar?", ops: [["Playa y descanso total", "playa"], ["Ciudad, cultura y paseos", "ciudad"], ["Todo incluido, sin pensar en nada", "all"], ["Naturaleza y aguas cristalinas", "natural"]] },
    { q: "¿Cuántos días tenés?", ops: [["Un finde largo (3-5)", "corto"], ["Una semana", "semana"], ["10 días o más", "largo"]] },
    { q: "¿Cuándo querés viajar?", ops: [["Verano (dic-mar)", "verano"], ["Otoño o invierno", "invierno"], ["Primavera", "primavera"], ["Todavía no sé", "nose"]] }
  ];
  var quiz = document.getElementById("quiz"), qi = 0, ans = [];
  // La foto muestra el destino que por ahora mejor va con las respuestas
  var qFoto = document.getElementById("quizFoto"), qActual = "";
  function mejor() {
    var tags = ans.map(function (a) { return a[1]; }), best = null, bestScore = -1;
    D.forEach(function (x) {
      if (x.region === "deportes") return;
      var p = window.LOY_puntaje(x); if (!Object.keys(p).length) return;
      var sc = tags.reduce(function (t, g) { return t + (p[g] || 0); }, 0);
      if (sc > bestScore) { bestScore = sc; best = x; }
    });
    return best || D.filter(function (x) { return x.region !== "deportes"; })[0];
  }
  function ponerFoto(d) {
    if (!d) return;
    if (d.nombre === qActual) return;
    qActual = d.nombre; qFoto.insertAdjacentHTML("beforeend", window.loyFoto(d));
    while (qFoto.children.length > 2) qFoto.firstElementChild.remove();
  }
  function drawQ() {
    var d = QZ[qi];
    quiz.innerHTML = '<h3 class="quiz__q" tabindex="-1">' + d.q + '</h3><div class="quiz__ops">' +
      d.ops.map(function (o, i) { return '<button type="button" class="quiz__op" data-i="' + i + '">' + o[0] + "</button>"; }).join("") + "</div>" +
      '<div class="quiz__pie">' + (qi ? '<button type="button" class="quiz__back">Volver</button>' : "") + "<span>Pregunta " + (qi + 1) + " de " + QZ.length + "</span></div>";
    ponerFoto(mejor());
    quiz.classList.remove("is-anim"); void quiz.offsetWidth; quiz.classList.add("is-anim");
  }
  function drawResult() {
    var d = mejor(); ponerFoto(d);
    var msg = "Hola Loytravel! Hice el test de la web y me salió " + d.nombre + ".\n" +
      ans.map(function (a, i) { return "• " + QZ[i].q + " " + a[0]; }).join("\n") + "\n¿Me pasan opciones?";
    quiz.innerHTML = '<div class="quiz__res"><h3 tabindex="-1">' + esc(d.nombre) + "</h3><p>Es el destino que mejor va con lo que elegiste. " + esc(d.txt) + "</p>" +
      '<p class="quiz__tags">' + ans.map(function (a) { return esc(a[0]); }).join(" · ") + "</p>" +
      '<div class="hero__btns"><a class="btn btn--primary" target="_blank" rel="noopener" href="' + waLink(msg) + '">Quiero mi propuesta</a>' +
      '<button type="button" class="btn btn--claro quiz__again">Hacer el test de nuevo</button></div></div>';
    quiz.classList.remove("is-anim"); void quiz.offsetWidth; quiz.classList.add("is-anim");
  }
  function foco() { quiz.querySelector("h3").focus({ preventScroll: true }); }
  quiz.addEventListener("click", function (e) {
    var op = e.target.closest(".quiz__op");
    if (op) { if (quiz.querySelector(".quiz__op.is-on")) return; op.classList.add("is-on"); ans[qi] = QZ[qi].ops[op.dataset.i]; setTimeout(function () { qi++; qi < QZ.length ? drawQ() : drawResult(); foco(); }, 260); return; }
    if (e.target.closest(".quiz__back")) { qi--; drawQ(); foco(); return; }
    if (e.target.closest(".quiz__again")) { qi = 0; ans = []; drawQ(); foco(); }
  });
  if (mejor()) drawQ(); else ocultar.push("test");

  bindWa();

  /* ---------- Formulario Solicitá tu viaje -> WhatsApp ---------- */
  var AVISOS = { destino: "Escribí a dónde querés viajar.", nombre: "Escribí tu nombre.", club: "Escribí el nombre del club o colegio." };
  function revisar(c) {
    var falta = !c.value.trim(), av = c.parentNode.querySelector(".falta-dato"), id = c.form.id + "-" + c.name;
    c.classList.toggle("is-bad", falta);
    if (falta && !av) { c.insertAdjacentHTML("afterend", '<span class="falta-dato" id="' + id + '">' + AVISOS[c.name] + "</span>"); c.setAttribute("aria-invalid", "true"); c.setAttribute("aria-describedby", id); }
    if (!falta && av) { av.remove(); c.removeAttribute("aria-invalid"); c.removeAttribute("aria-describedby"); }
    return !falta;
  }
  document.querySelectorAll("#formViaje, #formClub").forEach(function (x) {
    x.addEventListener("input", function (e) { if (e.target.classList.contains("is-bad")) revisar(e.target); });
  });
  /* ---------- Pedido de clubes ---------- */
  var fClub = document.getElementById("formClub");
  if (fClub) fClub.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = fClub.elements, ok = true;
    ["club", "nombre"].forEach(function (n) {
      if (!revisar(f[n])) ok = false;
    });
    if (!ok) { fClub.querySelector(".is-bad").focus(); return; }
    var v = function (n, def) { return f[n].value.trim() || def; };
    window.open(waLink("Hola Loytravel! Soy " + v("nombre", "…") + " y quiero un presupuesto para el viaje de nuestro club:\n" +
      "• Club: " + v("club", "…") + "\n• Deporte: " + f.deporte.value + "\n• Tipo de viaje: " + f.tipo.value + "\n• Categoría o edades: " + v("categoria", "a definir") + "\n" +
      "• Viajeros: " + v("viajeros", "a definir") + "\n• Destino o torneo: " + v("destino", "a definir") + "\n• Salen desde: " + v("desde", "a definir") + "\n• Fecha: " + v("fecha", "a definir")), "_blank", "noopener");
  });

  var form = document.getElementById("formViaje");
  function armarMsg() {
    var f = form.elements;
    return "Hola Loytravel! Soy " + (f.nombre.value.trim() || "…") + " y quiero cotizar un viaje:\n" +
      "• Destino: " + (f.destino.value.trim() || "…") + "\n" +
      "• Fecha: " + (f.fecha.value.trim() || "a definir") + "\n" +
      "• Salida desde: " + (f.desde.value.trim() || "Córdoba") + "\n" +
      "• Pasajeros: " + f.adultos.value + (f.adultos.value === "1" ? " adulto" : " adultos") + (f.menores.value === "0" ? "" : " y " + f.menores.value + (f.menores.value === "1" ? " menor" : " menores")) + "\n" +
      "• Tipo de viaje: " + form.querySelector("[name=tipo]:checked").value + "\n" +
      "• Pago preferido: " + f.pago.value;
  }
  var prev = document.getElementById("waPrev");
  function pintarPrev() {
    var h = new Date(), hh = ("0" + h.getHours()).slice(-2) + ":" + ("0" + h.getMinutes()).slice(-2);
    prev.innerHTML = esc(armarMsg()).replace(/\n/g, "<br>") + '<span class="waprev__time">' + hh + "</span>";
  }
  form.addEventListener("input", pintarPrev); form.addEventListener("change", pintarPrev); pintarPrev();
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = form.elements, ok = true;
    ["destino", "nombre"].forEach(function (n) {
      if (!revisar(f[n])) ok = false;
    });
    if (!ok) { form.querySelector(".is-bad").focus(); return; }
    window.open(waLink(armarMsg()), "_blank", "noopener");
  });

  /* ---------- Dólar BNA del día ---------- */
  var fmt = function (n) { return "$" + Number(n).toLocaleString("es-AR", { maximumFractionDigits: 2 }); };
  fetch("https://dolarapi.com/v1/dolares/oficial")
    .then(function (r) { if (!r.ok) throw 0; return r.json(); })
    .then(function (d) {
      document.getElementById("dolarCompra").textContent = fmt(d.compra);
      document.getElementById("dolarVenta").textContent = fmt(d.venta);
      document.getElementById("dolarVenta2").textContent = fmt(d.venta) + " (venta)";
      document.getElementById("dolar").classList.add("is-ok");
    })
    .catch(function () {
      document.getElementById("dolar").innerHTML = 'Consultá la cotización del dólar del día <a href="#" data-wa="Hola Loytravel, ¿a cuánto toman el dólar hoy?">por WhatsApp</a>';
      document.getElementById("dolarVenta2").textContent = "consultala por WhatsApp";
      bindWa(document.getElementById("dolar"));
    });

  /* ---------- Portada: franjas de destinos ---------- */
  var franjas = document.getElementById("franjas"), ctrl = document.getElementById("heroCtrl"), heroN = document.getElementById("heroN");
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches, timer, si = 0, pausa = reduce, encima = false;
  var fotos = [1, 2, 3, 4, 5, 6].filter(function (i) { return T["hero.f" + i]; }).map(function (i) {
    var p = String(T["hero.p" + i] || "").split(" · "); return { foco: T["foco.hero.f" + i], img: T["hero.f" + i], lugar: p[0], pais: p.slice(1).join(" · ") };
  });
  // Las fotos que vienen con la web tienen una versión liviana para celular; las que se suben desde el panel van como están
  function fotoPortada(src, primera, pf) {
    return "<picture>" + (/^img\/portada-[a-z]+\.webp$/.test(src) ? '<source media="(max-width:860px)" srcset="' + src.replace(".webp", "-cel.webp") + '">' : "") + '<img src="' + esc(src) + '" alt=""' + (primera ? ' fetchpriority="high"' : "") + foco(pf) + "></picture>";
  }
  franjas.style.setProperty("--n", fotos.length);
  franjas.innerHTML = fotos.map(function (f, i) {
    return '<button type="button" class="franja" data-i="' + i + '" aria-label="' + esc(f.lugar + (f.pais ? ", " + f.pais : "")) + '">' + (i ? "" : fotoPortada(f.img, true, f.foco)) +
      '<span class="franja__v">' + esc(f.lugar) + '</span><span class="franja__h"><b>' + esc(f.lugar) + "</b><small>" + esc(f.pais) + "</small></span></button>";
  }).join("");
  var fr = franjas.children;
  // Primero la foto grande; las otras cinco, apenas termina
  function resto() { for (var i = 1; i < fr.length; i++) if (!fr[i].querySelector("img")) fr[i].insertAdjacentHTML("afterbegin", fotoPortada(fotos[i].img, false, fotos[i].foco)); }
  var una = franjas.querySelector("img");
  if (una && !una.complete) { una.addEventListener("load", resto); una.addEventListener("error", resto); setTimeout(resto, 4000); } else resto();
  function go(n) {
    if (!fr.length) return;
    si = (n + fr.length) % fr.length;
    for (var i = 0; i < fr.length; i++) { fr[i].classList.toggle("is-on", i === si); fr[i].setAttribute("aria-pressed", i === si); }
    heroN.textContent = si + 1 + " de " + fr.length;
  }
  function auto() { clearInterval(timer); if (!pausa && !encima && !document.hidden && fr.length > 1) timer = setInterval(function () { go(si + 1); }, 5000); }
  function pintarPausa() {
    var b = ctrl.querySelector('[data-h="p"]');
    b.setAttribute("aria-label", pausa ? "Reanudar el carrusel" : "Pausar el carrusel");
    b.querySelector("path").setAttribute("d", pausa ? "M8 5l11 7-11 7Z" : "M8 5v14M16 5v14");
  }
  franjas.addEventListener("click", function (e) { var b = e.target.closest(".franja"); if (b) { go(+b.dataset.i); auto(); } });
  ctrl.addEventListener("click", function (e) {
    var b = e.target.closest("[data-h]"); if (!b) return;
    if (b.dataset.h === "p") { pausa = !pausa; pintarPausa(); } else go(si + +b.dataset.h);
    auto();
  });
  // Se detiene mientras lo miran con el mouse, lo recorren con el teclado o la pestaña está oculta
  franjas.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") { encima = true; auto(); } });
  franjas.addEventListener("pointerleave", function () { encima = false; auto(); });
  franjas.addEventListener("focusin", function (e) { if (e.target.matches(":focus-visible")) { encima = true; auto(); } });
  franjas.addEventListener("focusout", function () { encima = false; auto(); });
  document.addEventListener("visibilitychange", auto);
  var x0 = null;
  franjas.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  franjas.addEventListener("touchend", function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) { go(si + (dx < 0 ? 1 : -1)); auto(); }
  });
  pintarPausa(); go(0); auto();

  /* ---------- Movimiento al bajar ---------- */
  var bannerBg = document.querySelector(".banner__bg"), banner = document.querySelector(".banner");
  var canalSec = document.getElementById("canal"), ruta = canalSec.querySelector("path"), avion = canalSec.querySelector(".canal__avion");
  var ticking = false;
  // El avión recorre la línea punteada a medida que se baja por la página
  function volar(h) {
    var r = canalSec.getBoundingClientRect();
    if (!r.height || r.bottom < 0 || r.top > h) return;
    var L = ruta.getTotalLength(), k = Math.max(0, Math.min(1, (h - r.top) / (h + r.height))), sx = r.width / 1200, sy = ruta.ownerSVGElement.clientHeight / 220;
    var a = ruta.getPointAtLength(L * k), b = ruta.getPointAtLength(Math.min(L, L * k + 4)), c = ruta.getPointAtLength(Math.max(0, L * k - 4));
    avion.style.transform = "translate(" + a.x * sx + "px," + a.y * sy + "px) rotate(" + Math.atan2((b.y - c.y) * sy, (b.x - c.x) * sx) + "rad)";
  }
  function frame() {
    var h = innerHeight;
    if (!reduce) {
      volar(h);
      var r = banner.getBoundingClientRect();
      if (r.bottom > 0 && r.top < h) {
        var prog = (r.top + r.height / 2 - h / 2) / (h / 2 + r.height / 2); // -1 a 1
        bannerBg.style.transform = "translate3d(0," + (-prog * r.height * 0.18) + "px,0)";
      }
    }
    ticking = false;
  }
  addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
  frame();

  /* ---------- Secciones apagadas desde el panel o sin contenido: se van también del menú y del pie ---------- */
  ["test", "como", "clubes", "promos", "nosotros", "temporada", "opiniones", "galeria", "faq", "equipo"].forEach(function (s) { if (T["ver." + s] === "no") ocultar.push(s); });
  if (T["ver.canal"] === "no") document.querySelectorAll(".js-canal").forEach(function (x) { x.hidden = true; });
  if (T["ver.dolar"] === "no") document.querySelectorAll("#dolar, .pay__dolar").forEach(function (x) { x.hidden = true; });
  if (!D.some(function (d) { return d.region === "deportes"; })) gridClubes.hidden = true;
  ["test", "como", "clubes", "promos", "nosotros", "temporada", "opiniones", "galeria", "portal", "faq", "equipo"].forEach(function (s) {
    var no = ocultar.indexOf(s) > -1; document.getElementById(s).hidden = no;
    document.querySelectorAll('a[href="#' + s + '"]').forEach(function (a) { (a.closest("li") || a).hidden = no; });
  });

  /* ---------- Header, menú y animaciones ---------- */

  var burger = document.getElementById("burger"), nav = document.getElementById("nav");
  burger.addEventListener("click", function () {
    menu(!document.body.classList.contains("menu-open"));
  });
  function menu(abre) {
    document.body.classList.toggle("menu-open", abre);
    burger.setAttribute("aria-expanded", abre); burger.setAttribute("aria-label", abre ? "Cerrar menú" : "Abrir menú");
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && document.body.classList.contains("menu-open")) { menu(false); burger.focus(); } });
  document.addEventListener("click", function (e) { if (document.body.classList.contains("menu-open") && !e.target.closest("#nav, #burger")) menu(false); });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") menu(false);
  });

  // Las tarjetas de cada grilla entran una detrás de la otra
  document.querySelectorAll(".steps, .gallery, .grid-clubes, .grid-promo, .grid-portal, .grid-op").forEach(function (g) {
    g.querySelectorAll(".reveal").forEach(function (el, i) { el.style.setProperty("--d", (i % 4) * 0.1 + "s"); });
  });
  if ("IntersectionObserver" in window) {
    if (vista && location.hash) { var destino = document.getElementById(location.hash.slice(1)); if (destino) setTimeout(function () { destino.scrollIntoView(); }, 60); }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-in"); });
  }
})();
