// Completa los datos de la agencia en Privacidad y Términos con lo cargado en el panel.
(function () {
  "use strict";
  var T = window.LOY_TEXTOS || {}, s = window.LOY_SAVED;
  try { s = JSON.parse(localStorage.getItem("loy_content") || "null"); } catch (e) {}
  if (s && s.textos) Object.assign(T, s.textos);
  document.querySelectorAll("[data-l]").forEach(function (el) {
    var v = String(T[el.dataset.l] || "").trim(); if (!v) return;
    el.textContent = v; el.classList.remove("falta");
  });
  document.getElementById("borrador").hidden = !document.querySelector(".falta");
})();
