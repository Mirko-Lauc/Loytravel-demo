(function () {
  "use strict";
  /* ---------- Cambios hechos desde el panel (demo: guardados en este navegador) ---------- */
  try {
    var saved = JSON.parse(localStorage.getItem("loy_content") || "null");
    if (saved) {
      if (saved.textos) Object.assign(window.LOY_TEXTOS, saved.textos);
      ["DESTINOS", "PROMOS", "PORTAL", "OPINIONES", "EQUIPO"].forEach(function (k) { if (Array.isArray(saved[k])) window["LOY_" + k] = saved[k]; });
      if (saved.WA) window.LOY_WA = saved.WA;
    }
  } catch (e) {}
  var T = window.LOY_TEXTOS;
  document.querySelectorAll("[data-k]").forEach(function (el) { var v = T[el.dataset.k]; if (v != null) el.textContent = v; });
  document.querySelectorAll("[data-k-src]").forEach(function (el) { var v = T[el.dataset.kSrc]; if (v) el.src = v; });
  document.querySelectorAll("[data-k-bg]").forEach(function (el) { var v = T[el.dataset.kBg]; if (v) el.style.backgroundImage = "url(" + JSON.stringify(v) + ")"; });
  if (T["nos.foto"] && T["nos.foto"] !== "img/nosotros.jpg") document.getElementById("nosCap").hidden = true;

  var WA = window.LOY_WA;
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
    [/catarata|iguaz/i, "linear-gradient(180deg,#7cc4e8,#3f9e6e 55%,#1f6b4c)", '<path d="M-10 120h130v180H-10ZM290 104h120v196H290Z" fill="#0f4d36"/><path d="M-10 120q20-20 40-6 20-20 44-4 24-16 46 10v14H-10ZM290 104q24-22 44-4 22-16 40 0 20-14 36 4v14H290Z" fill="#2f8a5d"/><path d="M104 128q24-16 48 0t48 0 48 0 56 0V290H104Z" fill="#e3f4fb"/><path d="M152 128q8 80-4 160M200 130q-6 80 4 160M248 128q8 80-2 160" stroke="#2f7f8f" stroke-opacity=".45" stroke-width="10" fill="none"/><path class="sc-agua" d="M122 134v156M137 130v160M170 126v164M184 130v160M216 134v156M232 130v160M264 126v164M282 130v160" stroke="#9fd3ea" stroke-width="3" stroke-linecap="round" stroke-dasharray="70 14" fill="none"/><path class="sc-mov" d="M80 262q20-26 44-12 16-24 44-10 22-22 48-4 26-20 48 2 28-14 44 12 26-4 32 26H70Z" fill="#fffb"/>'],
    [/salta|jujuy|norte|humahuaca/i, "linear-gradient(180deg,#5fb4e6,#f7d9a8 75%)", '<path d="M-10 170 80 96l70 50 80-64 80 56 100-40v220H-10Z" fill="#8c3b2a"/><path d="M-10 196 80 128l70 46 80-60 80 54 100-38v190H-10Z" fill="#c9613a"/><path d="M-10 222 80 160l70 42 80-56 80 52 100-36v160H-10Z" fill="#e59a4f"/><path d="M-10 248 80 192l70 38 80-52 80 50 100-34v130H-10Z" fill="#7f9a6a"/>'],
    [/mendoza|cuyo/i, "linear-gradient(180deg,#f08a5d,#f9d29d 70%)", '<path d="M-10 200 70 110l50 50 74-92 70 92 50-46 96 86v110H-10Z" fill="#6b4a6e"/><path d="m194 68-28 35 16-4 14 11 12-9 14 2Z" fill="#fffc"/><path d="M-10 200h420v110H-10Z" fill="#4d7a3a"/><path d="M190 200-60 320M196 200 60 320M200 200 160 320M204 200l56 120M210 200l130 120M216 200l250 120" stroke="#2f5426" stroke-width="9"/>'],
    [/torneo|encuentro|hockey/i, "", '<path d="M-10 190h420v130H-10Z" fill="#fff2"/><path d="M150 52 236 158q14 20 32 6" fill="none" stroke="#fffd" stroke-width="13" stroke-linecap="round"/><path d="M250 52 164 158q-14 20-32 6" fill="none" stroke="#FFB05C" stroke-width="13" stroke-linecap="round"/><g class="sc-bola"><circle cx="200" cy="66" r="13" fill="#fff"/></g>'],
    [/gira/i, "", '<path d="M-10 176h420" stroke="#fff5" stroke-width="5" stroke-dasharray="26 18"/><g class="sc-bob"><rect x="110" y="72" width="190" height="84" rx="14" fill="#fffd"/><path d="M124 86h36v30h-36Zm44 0h36v30h-36Zm44 0h36v30h-36Zm44 0h34v44h-34Z" fill="#33373d"/><path d="M110 134h146" stroke="#FF8200" stroke-width="7"/><circle cx="148" cy="158" r="15" fill="#17181b" stroke="#fff" stroke-width="5"/><circle cx="262" cy="158" r="15" fill="#17181b" stroke="#fff" stroke-width="5"/></g>']
  ];
  window.loyFoto = function (d) {
    var r = regName(d.region) ? d.region : "brasil", dib = SCENES[r], fondo = "";
    if (r === "nacionales" || r === "deportes") VARIANTES.some(function (v) {
      if (!v[0].test(d.nombre) || (r === "deportes") !== !v[1]) return false;
      dib = v[2]; fondo = v[1]; return true;
    });
    return d.img ? '<img src="' + esc(d.img) + '" alt="' + esc(d.nombre) + '" loading="lazy">'
      : '<div class="dest__ph dest__ph--' + r + '"' + (fondo ? ' style="background:' + fondo + '"' : "") + ' aria-hidden="true"><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">' + (r === "deportes" || r === "eventos" ? "" : '<circle cx="140" cy="92" r="22" fill="#fff5"/>') + dib + "</svg></div>";
  };
  function destCard(d, i) {
    return '<a href="#" class="dest reveal' + (d.destacado ? " dest--big" : "") + '" data-i="' + i + '"' + (d.region === "deportes" ? "" : ' aria-haspopup="dialog"') + ' data-wa="Hola Loytravel, ' + (d.region === "deportes" ? "quiero consultar para nuestro club por: " : d.region === "eventos" || d.region === "cruceros" ? "quiero consultar por: " : "quiero consultar por un viaje a ") + esc(d.nombre) + '">' +
      '<span class="dest__foto">' + window.loyFoto(d) + (d.ejemplo ? '<span class="dest__ej">Ejemplo</span>' : /^img\/club-/.test(d.img) ? '<span class="dest__ej">Foto ilustrativa</span>' : "") + "</span>" +
      '<div class="dest__body"><h3>' + esc(d.nombre) + '</h3><span class="dest__zona">' + esc(d.zona) + "</span><p>" + esc(d.txt) + "</p>" +
      '<span class="dest__cta"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6"/></svg></span></div></a>';
  }
  grid.innerHTML = D.map(function (d, i) { return d.region === "deportes" ? "" : destCard(d, i); }).join("");
  // Salidas para clubes: van en su propia sección
  var gridClubes = document.getElementById("gridClubes");
  if (gridClubes) gridClubes.innerHTML = D.map(function (d, i) { return d.region === "deportes" ? destCard(d, i).replace('data-i="', 'data-c="') : ""; }).join("");
  list.innerHTML = D.map(function (d) { return '<option value="' + esc(d.nombre) + '">'; }).join("");

  var q = document.getElementById("q"), chips = document.getElementById("chips"), empty = document.getElementById("empty");
  var filtro = "todos", TOPE = 13, abierto = false, verMas = document.getElementById("verMas");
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
  }
  // Filtros: solo las regiones que tienen al menos una salida cargada
  chips.innerHTML = '<button class="chip is-on" data-f="todos">Todos</button>' + REG.filter(function (r) {
    return r[0] !== "deportes" && D.some(function (d) { return d.region === r[0]; });
  }).map(function (r) { return '<button class="chip" data-f="' + r[0] + '">' + r[1] + "</button>"; }).join("") +
    '<a class="chip chip--link" href="#clubes">Clubes →</a>';
  q.addEventListener("input", filtrar);
  verMas.addEventListener("click", function (e) { abierto = true; filtrar(e); });
  filtrar();
  chips.addEventListener("click", function (e) {
    var b = e.target.closest(".chip"); if (!b || b.tagName === "A") return;
    chips.querySelectorAll(".chip").forEach(function (c) { c.classList.toggle("is-on", c === b); });
    filtro = b.dataset.f; filtrar(e);
  });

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
      "<div><dt>Precio</dt><dd>Te lo cotizamos según fecha y pasajeros.</dd></div></dl>" +
      '<div class="ficha__btns"><button type="button" class="btn btn--primary" data-pedir="' + i + '">Pedir presupuesto</button><a class="btn btn--ghost" href="#" data-wa="' + esc(card.getAttribute("data-wa")) + '">Consultar por WhatsApp</a></div>' +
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
    campo.value = D[p.dataset.pedir].nombre; campo.classList.remove("is-bad");
    campo.dispatchEvent(new Event("input", { bubbles: true }));
    document.getElementById("solicitatuviaje").scrollIntoView();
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

  /* ---------- Promos ---------- */
  document.getElementById("gridPromo").innerHTML = window.LOY_PROMOS.map(function (p) {
    return '<article class="promo reveal"><div class="promo__foto"><img src="' + esc(p.img) + '" alt="" loading="lazy">' +
      (p.etiqueta ? '<span class="promo__tag">' + esc(p.etiqueta) + "</span>" : "") + '</div><div class="promo__body"><h3>' + esc(p.titulo) + "</h3><p>" + esc(p.detalle) + "</p>" +
      '<a href="#" class="btn btn--primary btn--sm" data-wa="Hola Loytravel, quiero el precio de la promo: ' + esc(p.titulo) + '">Consultar precio</a></div></article>';
  }).join("");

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
  document.getElementById("portal").hidden = !verPortal;
  document.getElementById("navPortal").hidden = !verPortal;
  var P = window.LOY_PORTAL || [];
  var ytOk = function (id) { return /^[\w-]{11}$/.test(id); };
  document.getElementById("gridPortal").innerHTML = P.map(function (p, i) {
    return '<button type="button" class="pcard reveal" data-portal="' + i + '">' +
      (p.img ? '<img src="' + esc(p.img) + '" alt="" loading="lazy">' : "") +
      '<span class="pcard__n">' + ("0" + (i + 1)).slice(-2) + "</span>" + (p.ejemplo ? '<span class="op__tag">Ejemplo</span>' : "") +
      '<span class="pcard__body"><small>' + esc(p.sub || "") + "</small><h3>" + esc(p.titulo || "") + '</h3><span class="pcard__cta">Ver material</span></span></button>';
  }).join("");
  document.getElementById("portalNote").hidden = !P.some(function (p) { return p.ejemplo; });

  var pmodal = document.getElementById("portalModal"), lb = document.getElementById("lightbox"), lbFotos = [], lbI = 0;
  document.getElementById("gridPortal").addEventListener("click", function (e) {
    var bt = e.target.closest("[data-portal]"); if (!bt) return;
    var p = P[bt.dataset.portal], fotos = p.fotos || [], vids = (p.videos || []).filter(ytOk);
    lbFotos = fotos;
    pmodal.querySelector(".modal__body").innerHTML = '<div class="pmodal__in"><div><p class="kicker">Portal digital' + (p.sub ? " · " + esc(p.sub) : "") + "</p><h3>" + esc(p.titulo) + "</h3></div>" +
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
  if (window.LOY_OPINIONES.length) {
    document.getElementById("opiniones").hidden = false;
    document.getElementById("gridOp").innerHTML = window.LOY_OPINIONES.map(function (o) {
      return '<blockquote class="op op--real reveal"><p>"' + esc(o.texto) + '"</p><footer>' + esc(o.nombre) + (o.destino ? " · " + esc(o.destino) : "") + "</footer></blockquote>";
    }).join("");
  }

  /* ---------- Equipo de ventas ---------- */
  var USER_SVG = '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="24" r="12"/><path d="M10 56c2-12 11-18 22-18s20 6 22 18"/></svg>';
  var STARS = '<span class="stars" aria-label="5 de 5">★★★★★</span>';
  document.getElementById("gridTeam").innerHTML = window.LOY_EQUIPO.map(function (v) {
    var first = String(v.nombre).split(" ")[0];
    return '<article class="seller reveal">' + (v.ejemplo ? '<span class="op__tag">Ejemplo</span>' : "") +
      '<div class="seller__top"><div class="seller__av">' + (v.foto ? '<img src="' + esc(v.foto) + '" alt="">' : USER_SVG) + '<span class="seller__on"></span></div>' +
      '<div><span class="seller__role">' + esc(v.rol) + "</span><h3>" + esc(v.nombre) + '</h3><span class="seller__esp">' + esc(v.esp) + "</span></div></div>" +
      '<div class="seller__ops">' + (v.opiniones || []).map(function (o) {
        return '<blockquote>' + STARS + "<p>“" + esc(o.texto) + "”</p><footer>— " + esc(o.autor) + "</footer></blockquote>";
      }).join("") + "</div>" +
      '<a href="#" class="btn btn--wa btn--block" data-wa="Hola Loytravel, quiero hablar con ' + esc(first) + ' para armar un viaje"' + (v.wa ? ' data-wa-num="' + esc(v.wa) + '"' : "") + '>Hablar con ' + esc(first) + "</a></article>";
  }).join("");

  /* ---------- Test: ¿Qué viaje es para vos? ---------- */
  var QZ = [
    { q: "¿Con quién viajás?", ops: [["En pareja", "pareja"], ["En familia, con chicos", "familia"], ["Con amigos", "amigos"], ["Solo/a", "solo"]] },
    { q: "¿Qué no puede faltar?", ops: [["Playa y descanso total", "playa"], ["Ciudad, cultura y paseos", "ciudad"], ["Todo incluido, sin pensar en nada", "all"], ["Naturaleza y aguas cristalinas", "natural"]] },
    { q: "¿Cuántos días tenés?", ops: [["Un finde largo (3-5)", "corto"], ["Una semana", "semana"], ["10 días o más", "largo"]] },
    { q: "¿Cuándo querés viajar?", ops: [["Verano (dic-mar)", "verano"], ["Otoño o invierno", "invierno"], ["Primavera", "primavera"], ["Todavía no sé", "nose"]] }
  ];
  var REC = {
    "Río de Janeiro": { ciudad: 3, amigos: 2, solo: 2, pareja: 1, corto: 1, semana: 1 },
    "Florianópolis": { playa: 2, familia: 2, amigos: 2, verano: 2, corto: 2, semana: 1 },
    "Búzios": { pareja: 3, playa: 2, natural: 1, semana: 1 },
    "Porto de Galinhas": { familia: 3, natural: 3, playa: 1, largo: 1 },
    "Maceió": { familia: 2, playa: 2, natural: 2, invierno: 1, largo: 1 },
    "Salvador de Bahía": { ciudad: 3, solo: 1, amigos: 1, invierno: 1, semana: 1 },
    "Costa do Sauípe": { all: 4, familia: 1, pareja: 1, semana: 1 },
    "Cataratas del Iguazú": { natural: 4, familia: 2, corto: 2, invierno: 1 },
    "Bariloche": { natural: 2, amigos: 2, familia: 1, invierno: 3, corto: 1, semana: 1 },
    "Salta y Jujuy": { ciudad: 2, solo: 2, natural: 1, corto: 2, invierno: 1, primavera: 1 },
    "Miami y Orlando": { familia: 3, ciudad: 2, amigos: 1, largo: 2 },
    "Cancún y Riviera Maya": { all: 3, playa: 2, pareja: 1, amigos: 2, natural: 1, semana: 1 },
    "Punta Cana": { all: 3, playa: 2, pareja: 2, familia: 1, semana: 1 },
    "Cusco y Machu Picchu": { natural: 3, amigos: 2, solo: 2, ciudad: 1, invierno: 1 },
    "Europa clásica": { ciudad: 4, pareja: 1, largo: 3, primavera: 1 },
    "Japón": { ciudad: 3, solo: 2, largo: 3, primavera: 2 }
  };
  var quiz = document.getElementById("quiz"), qi = 0, ans = [];
  function drawQ() {
    var d = QZ[qi];
    quiz.innerHTML = '<div class="quiz__top"><span>Pregunta ' + (qi + 1) + " de " + QZ.length + '</span><div class="quiz__bar"><i style="width:' + (qi / QZ.length * 100) + '%"></i></div></div>' +
      '<h3 class="quiz__q">' + d.q + '</h3><div class="quiz__ops">' +
      d.ops.map(function (o, i) { return '<button type="button" class="quiz__op" data-i="' + i + '">' + o[0] + "</button>"; }).join("") + "</div>" +
      (qi ? '<button type="button" class="quiz__back">← Volver</button>' : "");
    quiz.classList.remove("is-anim"); void quiz.offsetWidth; quiz.classList.add("is-anim");
  }
  function drawResult() {
    var tags = ans.map(function (a) { return a[1]; }), best = null, bestScore = -1;
    Object.keys(REC).filter(function (k) { return window.LOY_DESTINOS.some(function (x) { return x.nombre === k; }); }).forEach(function (k) {
      var sc = tags.reduce(function (t, g) { return t + (REC[k][g] || 0); }, 0);
      if (sc > bestScore) { bestScore = sc; best = k; }
    });
    var d = window.LOY_DESTINOS.filter(function (x) { return x.nombre === best; })[0] || window.LOY_DESTINOS[0];
    var msg = "Hola Loytravel! Hice el test de la web y me salió " + d.nombre + ".\n" +
      ans.map(function (a, i) { return "• " + QZ[i].q + " " + a[0]; }).join("\n") + "\n¿Me pasan opciones?";
    quiz.innerHTML = '<div class="quiz__res"><div class="quiz__resimg">' + window.loyFoto(d) + '</div><div class="quiz__restxt">' +
      '<span class="kicker">Tu destino ideal es</span><h3>' + esc(d.nombre) + "</h3><p>" + esc(d.txt) + "</p>" +
      '<div class="quiz__tags">' + ans.map(function (a) { return esc(a[0]); }).join(" · ") + "</div>" +
      '<div class="hero__btns"><a class="btn btn--primary" target="_blank" rel="noopener" href="' + waLink(msg) + '">Quiero mi propuesta para ' + esc(d.nombre) + '</a>' +
      '<button type="button" class="btn btn--ghost quiz__again">Hacer el test de nuevo</button></div></div></div>';
    quiz.classList.remove("is-anim"); void quiz.offsetWidth; quiz.classList.add("is-anim");
  }
  quiz.addEventListener("click", function (e) {
    var op = e.target.closest(".quiz__op");
    if (op) { op.classList.add("is-on"); ans[qi] = QZ[qi].ops[op.dataset.i]; setTimeout(function () { qi++; qi < QZ.length ? drawQ() : drawResult(); }, 260); return; }
    if (e.target.closest(".quiz__back")) { qi--; drawQ(); return; }
    if (e.target.closest(".quiz__again")) { qi = 0; ans = []; drawQ(); }
  });
  drawQ();

  bindWa();

  /* ---------- Formulario Solicitá tu viaje -> WhatsApp ---------- */
  /* ---------- Pedido de clubes ---------- */
  var fClub = document.getElementById("formClub");
  if (fClub) fClub.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = fClub.elements, ok = true;
    ["club", "nombre"].forEach(function (n) {
      var bad = !f[n].value.trim(); f[n].classList.toggle("is-bad", bad); if (bad) ok = false;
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
      "• Pasajeros: " + f.adultos.value + " adultos, " + f.menores.value + " menores\n" +
      "• Tipo de viaje: " + form.querySelector("[name=tipo]:checked").value + "\n" +
      "• Pago preferido: " + f.pago.value;
  }
  var prev = document.getElementById("waPrev");
  function pintarPrev() {
    var h = new Date(), hh = ("0" + h.getHours()).slice(-2) + ":" + ("0" + h.getMinutes()).slice(-2);
    prev.innerHTML = esc(armarMsg()).replace(/\n/g, "<br>") + '<span class="waprev__time">' + hh + " ✓✓</span>";
  }
  form.addEventListener("input", pintarPrev); form.addEventListener("change", pintarPrev); pintarPrev();
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = form.elements, ok = true;
    ["destino", "nombre"].forEach(function (n) {
      var bad = !f[n].value.trim(); f[n].classList.toggle("is-bad", bad); if (bad) ok = false;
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
    var p = String(T["hero.p" + i] || "").split(" · "); return { img: T["hero.f" + i], lugar: p[0], pais: p.slice(1).join(" · ") };
  });
  franjas.style.setProperty("--n", fotos.length);
  franjas.innerHTML = fotos.map(function (f, i) {
    return '<button type="button" class="franja" data-i="' + i + '" aria-label="' + esc(f.lugar + (f.pais ? ", " + f.pais : "")) + '"><img src="' + esc(f.img) + '" alt=""' + (i ? "" : ' fetchpriority="high"') + ">" +
      '<span class="franja__v">' + esc(f.lugar) + '</span><span class="franja__h"><b>' + esc(f.lugar) + "</b><small>" + esc(f.pais) + "</small></span></button>";
  }).join("");
  var fr = franjas.children;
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

  /* ---------- Parallax y barra de progreso ---------- */
  var bannerBg = document.querySelector(".banner__bg"), banner = document.querySelector(".banner");
  var canalSec = document.getElementById("canal"), ruta = canalSec.querySelector("path"), avion = canalSec.querySelector(".canal__avion");
  var bar = document.getElementById("progress"), ticking = false;
  // El avión recorre la línea punteada a medida que se baja por la página
  function volar(h) {
    var r = canalSec.getBoundingClientRect();
    if (!r.height || r.bottom < 0 || r.top > h) return;
    var L = ruta.getTotalLength(), k = Math.max(0, Math.min(1, (h - r.top) / (h + r.height))), sx = r.width / 1200, sy = ruta.ownerSVGElement.clientHeight / 220;
    var a = ruta.getPointAtLength(L * k), b = ruta.getPointAtLength(Math.min(L, L * k + 4)), c = ruta.getPointAtLength(Math.max(0, L * k - 4));
    avion.style.transform = "translate(" + a.x * sx + "px," + a.y * sy + "px) rotate(" + Math.atan2((b.y - c.y) * sy, (b.x - c.x) * sx) + "rad)";
  }
  function frame() {
    var y = scrollY, h = innerHeight;
    bar.style.transform = "scaleX(" + (y / (document.documentElement.scrollHeight - h)) + ")";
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

  /* ---------- Header, menú y animaciones ---------- */

  var burger = document.getElementById("burger"), nav = document.getElementById("nav");
  burger.addEventListener("click", function () {
    var open = document.body.classList.toggle("menu-open");
    burger.setAttribute("aria-expanded", open);
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { document.body.classList.remove("menu-open"); burger.setAttribute("aria-expanded", false); }
  });

  // Las tarjetas de cada grilla entran una detrás de la otra
  document.querySelectorAll(".grid-clubes, .grid-promo, .grid-portal, .grid-team, .grid-op").forEach(function (g) {
    g.querySelectorAll(".reveal").forEach(function (el, i) { el.style.setProperty("--d", (i % 4) * 0.1 + "s"); });
  });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-in"); });
  }
})();
