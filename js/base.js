/* Datos fijos que comparten la web y el panel: ubicación en el mapa y puntajes del test. */
(function () {
  "use strict";
  // Mapa del logo: nombre (o parte), x e y en el dibujo, latitud y longitud. La estrella es Córdoba.
  // Un destino que no está acá se muestra igual, sin mapa ni distancia.
  var CBA = [192, 314, -31.42, -64.18];
  var LUGARES = [
    [/iguaz|catarata/i, 219, 297, -25.69, -54.44], [/r[ií]o de janeiro/i, 246, 288, -22.91, -43.17], [/punta cana/i, 213, 195, 18.58, -68.4],
    [/cus[ck]o|machu/i, 181, 268, -13.53, -71.97], [/bariloche/i, 166, 345, -41.13, -71.31], [/miami|orlando|florida/i, 184, 171, 25.76, -80.19],
    [/jap[oó]n|tokio/i, 648, 153, 35.68, 139.69], [/florian[oó]polis/i, 233, 300, -27.6, -48.55], [/canc[uú]n|riviera maya|tulum/i, 164, 190, 21.16, -86.85],
    [/salta|jujuy/i, 190, 292, -24.18, -65.3], [/b[uú]zios/i, 251, 286, -22.75, -41.88], [/mendoza/i, 180, 319, -32.89, -68.85],
    [/porto de galinhas/i, 268, 254, -8.5, -35], [/macei[oó]/i, 266, 258, -9.65, -35.73], [/salvador|bah[ií]a/i, 257, 268, -12.97, -38.5],
    [/sau[ií]pe/i, 259, 264, -12.44, -37.92], [/cartagena/i, 185, 213, 10.39, -75.51], [/torres del paine|calafate/i, 151, 384, -50.94, -73.41],
    [/colonia/i, 206, 325, -34.47, -57.84], [/europa|par[ií]s/i, 367, 122, 48.86, 2.35],
    // Destinos que hoy no están en la web pero se pueden sumar desde el panel
    [/ushuaia|tierra del fuego/i, 157, 385, -54.8, -68.3],
    [/puerto madryn|pen[ií]nsula vald[eé]s|trelew/i, 180, 347, -42.77, -65.04],
    [/villa la angostura|san mart[ií]n de los andes|neuqu[eé]n/i, 167, 343, -40.4, -71.5],
    [/mar del plata|pinamar|costa atl[aá]ntica|villa gesell/i, 203, 332, -38, -57.55],
    [/buenos aires|tigre/i, 204, 325, -34.6, -58.4],
    [/tucum[aá]n|taf[ií]/i, 192, 301, -26.8, -65.2],
    [/catamarca|la rioja|talampaya/i, 187, 310, -29.8, -67],
    [/san juan|ischigualasto/i, 182, 315, -31.5, -68.5],
    [/merlo|san luis/i, 190, 317, -32.3, -65],
    [/carlos paz|sierras|calamuchita|la cumbrecita|traslasierra/i, 191, 315, -31.6, -64.7],
    [/esteros|iber[aá]|corrientes/i, 211, 306, -28.5, -57.2],
    [/termas de r[ií]o hondo|santiago del estero/i, 193, 303, -27.5, -64.9],
    [/montevideo/i, 209, 325, -34.9, -56.2],
    [/punta del este|piri[aá]polis|la paloma|uruguay/i, 212, 324, -34.96, -54.95],
    [/asunci[oó]n|paraguay|encarnaci[oó]n/i, 212, 297, -25.3, -57.6],
    [/atacama/i, 188, 291, -22.9, -68.2],
    [/vi[nñ]a del mar|valpara[ií]so|la serena/i, 174, 319, -33, -71.55],
    [/santiago de chile|chile/i, 176, 320, -33.45, -70.67],
    [/uyuni|bolivia|la paz/i, 193, 285, -20.5, -66.8],
    [/lima|m[aá]ncora|per[uú]/i, 176, 265, -12.05, -77.04],
    [/quito|gal[aá]pagos|ecuador|guayaquil/i, 182, 238, -0.2, -78.5],
    [/cambori[uú]|bombinhas|itapema|praia do rosa|torres/i, 233, 299, -27, -48.63],
    [/gramado|canela|porto alegre/i, 225, 306, -29.4, -50.9],
    [/s[aã]o paulo|san pablo|ilhabela|ubatuba/i, 239, 291, -23.55, -46.6],
    [/angra|ilha grande|paraty|arraial|cabo fr[ií]o/i, 244, 288, -23, -44.3],
    [/porto seguro|arraial d|trancoso|morro de s[aã]o paulo|itacar[eé]/i, 256, 275, -16.45, -39.1],
    [/recife|olinda|maragogi|jo[aã]o pessoa/i, 268, 253, -8.05, -34.9],
    [/noronha/i, 273, 244, -3.85, -32.4],
    [/natal|pipa/i, 267, 248, -5.8, -35.2],
    [/fortaleza|jericoacoara|cumbuco/i, 261, 243, -3.7, -38.5],
    [/manaos|manaus|amazon/i, 218, 243, -3.1, -60],
    [/san andr[eé]s|providencia/i, 177, 208, 12.58, -81.7],
    [/santa marta|barranquilla/i, 189, 211, 11.24, -74.2],
    [/bogot[aá]|medell[ií]n|eje cafetero|colombia/i, 190, 224, 5.5, -75],
    [/panam[aá]|san blas/i, 180, 216, 8.98, -79.5],
    [/costa rica/i, 173, 214, 9.9, -84.1],
    [/aruba|curazao|cura[cç]ao|bonaire/i, 204, 208, 12.4, -69.5],
    [/jamaica|montego/i, 186, 193, 18.4, -77.9],
    [/la habana|varadero|cuba|cayo/i, 178, 181, 22.8, -81.8],
    [/bayahibe|santo domingo|saman[aá]|rep[uú]blica dominicana/i, 209, 195, 18.5, -69.4],
    [/ciudad de m[eé]xico|puebla|cdmx/i, 139, 191, 19.4, -99.1],
    [/los cabos|vallarta/i, 125, 184, 21.5, -107],
    [/nueva york|new york/i, 171, 137, 40.7, -74],
    [/washington|filadelfia|boston/i, 169, 139, 40, -75.5],
    [/las vegas|los [aá]ngeles|california|san francisco|costa oeste/i, 110, 150, 35.5, -117.5],
    [/nueva orleans|texas|dallas|houston/i, 140, 164, 30, -94],
    [/canad[aá]|toronto|ni[aá]gara|montreal/i, 154, 130, 43.7, -79.4],
    [/hawai/i, 15, 186, 20.8, -156.5],
    [/madrid|espa[nñ]a|andaluc|sevilla/i, 348, 141, 40.4, -3.7],
    [/barcelona|ibiza|mallorca/i, 361, 139, 41.4, 2.2],
    [/lisboa|portugal|oporto/i, 343, 146, 38.7, -9.1],
    [/londres|inglaterra|reino unido/i, 359, 115, 51.5, -0.1],
    [/escocia|irlanda|dubl[ií]n/i, 355, 102, 54.5, -5],
    [/amsterdam|holanda|bruselas|b[eé]lgica/i, 371, 113, 52.2, 4.8],
    [/roma|italia|florencia|venecia|n[aá]poles|sicilia/i, 383, 136, 42.5, 12.3],
    [/grecia|atenas|santorini|mykonos/i, 402, 146, 37.5, 24],
    [/croacia|dubrovnik|balcanes/i, 392, 133, 43.5, 16.4],
    [/suiza|austria|viena/i, 386, 124, 47.5, 12],
    [/praga|budapest|varsovia|polonia|europa del este/i, 397, 119, 49.5, 17],
    [/berl[ií]n|alemania|m[uú]nich/i, 386, 116, 51, 11.5],
    [/noruega|suecia|dinamarca|escandinavia|fiordos/i, 381, 92, 60, 10.5],
    [/islandia/i, 330, 71, 64.5, -19],
    [/turqu[ií]a|estambul|capadocia/i, 418, 140, 40, 31],
    [/egipto|el cairo|nilo/i, 410, 168, 28.5, 31.2],
    [/marruecos|marrakech/i, 335, 173, 32, -7],
    [/tierra santa|israel|jerusal[eé]n|jordania|petra/i, 421, 160, 31.5, 35.4],
    [/dubai|dub[aá]i|emiratos|abu dhabi/i, 457, 175, 25.2, 55.3],
    [/kenia|tanzania|zanz[ií]bar|safari/i, 439, 232, -3, 36.8],
    [/sud[aá]frica|ciudad del cabo|johannesburgo/i, 395, 317, -31, 23],
    [/maldivas/i, 524, 227, 3.2, 73.2],
    [/india|delhi|taj mahal/i, 503, 174, 26, 77.5],
    [/tailandia|bangkok|phuket/i, 573, 194, 13.7, 100.5],
    [/vietnam|camboya|sudeste asi/i, 595, 203, 14, 107],
    [/bali|indonesia|singapur|malasia/i, 604, 246, -4, 110],
    [/china|pek[ií]n|beijing|shangh/i, 590, 153, 35, 113],
    [/corea|se[uú]l/i, 624, 150, 36.8, 127.5],
    [/australia|sydney|s[ií]dney|melbourne/i, 659, 314, -31, 147],
    [/nueva zelanda|auckland/i, 746, 336, -40, 175.5]
  ];
  window.LOY_CBA = CBA;
  window.LOY_lugar = function (d) {
    var l = null;
    if (d.region !== "eventos" && d.region !== "cruceros" && d.region !== "deportes") LUGARES.some(function (x) { return x[0].test(d.nombre) && (l = x); });
    return l;
  };
  window.LOY_km = function (l) { // distancia en línea recta, redondeada a decenas
    var g = Math.PI / 180, a = Math.pow(Math.sin((l[3] - CBA[2]) * g / 2), 2) + Math.cos(CBA[2] * g) * Math.cos(l[3] * g) * Math.pow(Math.sin((l[4] - CBA[3]) * g / 2), 2);
    return (Math.round(12742 * Math.asin(Math.sqrt(a)) / 10) * 10).toLocaleString("es-AR") + " km";
  };
  // Test: cuánto va cada destino con cada respuesta. Si en el panel se marca para quién es, vale eso.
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
  window.LOY_puntaje = function (d) {
    if (!Array.isArray(d.test)) return REC[d.nombre] || {};
    return d.test.reduce(function (o, k) { o[k] = 2; return o; }, {});
  };
  // Hoy en Córdoba, como 2027-01-31
  window.LOY_hoy = function () { return new Date(Date.now() - 108e5).toISOString().slice(0, 10); };
})();
