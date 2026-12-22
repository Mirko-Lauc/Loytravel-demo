/* =========================================================
   CONTENIDO EDITABLE DE LOYTRAVEL
   Para el sitio final esto se carga desde una planilla de Google
   que Loytravel edita sin tocar código.
   ========================================================= */

// Número de WhatsApp (formato internacional, sin + ni espacios)
// WhatsApp de Loytravel: 351 226-5069
window.LOY_WA = "5493512265069";

// Textos y fotos generales (editables desde el panel)
window.LOY_TEXTOS = {
  "hero.kicker": "Viajes nacionales e internacionales",
  "hero.t1": "Tu próximo viaje,",
  "hero.t2": "armado a tu medida.",
  "hero.lead": "Somos una agencia de Córdoba con años de experiencia y destinos que conocemos en persona. Te asesoramos de principio a fin, y te acompañamos durante todo el viaje.",
  "hero.f1": "img/portada-iguazu.webp", "hero.p1": "Cataratas del Iguazú · Argentina",
  "hero.f2": "img/portada-cusco.webp", "hero.p2": "Machu Picchu · Perú",
  "hero.f3": "img/portada-europa.webp", "hero.p3": "París · Francia",
  "hero.f4": "img/portada-rio.webp", "hero.p4": "Río de Janeiro · Brasil",
  "hero.f5": "img/portada-japon.webp", "hero.p5": "Monte Fuji · Japón",
  "hero.f6": "img/portada-puntacana.webp", "hero.p6": "Punta Cana · Rep. Dominicana",
  "dest.titulo": "¿A dónde querés viajar?",
  "dest.sub": "Buscá tu destino y consultanos. Te armamos el paquete con aéreos, hotel y traslados según tus fechas.",
  "clubes.kicker": "Clubes y deportes",
  "clubes.titulo": "Viajes para clubes de hockey y rugby",
  "clubes.sub": "Torneos, giras y campus, armados a pedido. Vos te ocupás del equipo y nosotros del viaje, con un solo contacto en la agencia.",
  "promos.titulo": "Salidas destacadas de la temporada",
  "promos.sub": "Consultá disponibilidad y precio actualizado por WhatsApp.",
  "nos.titulo": "Una agencia de Córdoba que te conoce por tu nombre",
  "nos.texto": "En Loytravel no vendemos paquetes de catálogo: escuchamos qué viaje querés y lo armamos con vos. Recorrimos en persona los destinos que recomendamos, así que te contamos lo que de verdad conviene.",
  "nos.foto": "img/nosotros.jpg",
  "banner.titulo": "Las salidas de la temporada te están esperando. Asegurá tu lugar antes de que se llenen los cupos.",
  "banner.foto": "img/hero-2.jpg",
  "contacto.dir": "Duarte Quirós 3419, Córdoba",
  "contacto.horario": "Lunes a viernes de 10 a 13 y de 14 a 18 h",
  "contacto.ig": "@loytravelgroup",
  "contacto.canal": "https://whatsapp.com/channel/0029Vb7KK95LI8YXiQWrCY0K",
  // Datos legales: se cargan desde el panel. Mientras estén vacíos no se muestran en el pie.
  "legal.razon": "", "legal.cuit": "", "legal.categoria": "", "legal.mail": "", "legal.fiscal": "",
  "portal.ver": "no",
  "portal.titulo": "Portal digital",
  "portal.sub": "Fotos y videos de nuestros destinos, para que veas cómo se vive cada viaje antes de elegir."
};

// Opiniones reales de viajeros (vacío = se muestran los espacios de ejemplo)
window.LOY_OPINIONES = [];

// Equipo de ventas (EJEMPLO: nombres y opiniones de muestra hasta tener los reales)
window.LOY_EQUIPO = [
  { nombre: "Lucía Fernández", rol: "Asesora de viajes", esp: "Brasil y playas del Nordeste", ejemplo: true,
    opiniones: [{ texto: "Nos armó el viaje a Maceió con los chicos y estuvo pendiente de todo.", autor: "Cliente de ejemplo" },
                { texto: "Respondía rápido por WhatsApp, incluso cuando estábamos allá.", autor: "Cliente de ejemplo" }] },
  { nombre: "Martín Gómez", rol: "Asesor de viajes", esp: "Río de Janeiro y viajes en pareja", ejemplo: true,
    opiniones: [{ texto: "Nos recomendó un hotel en Búzios que fue lo mejor del viaje.", autor: "Cliente de ejemplo" },
                { texto: "Explica todo con paciencia y sin vueltas.", autor: "Cliente de ejemplo" }] },
  { nombre: "Carla Ruiz", rol: "Asesora de viajes", esp: "All inclusive y cruceros", ejemplo: true,
    opiniones: [{ texto: "Primera vez en un crucero y nos sentimos acompañados de principio a fin.", autor: "Cliente de ejemplo" },
                { texto: "Nos consiguió buenas cuotas con tarjeta.", autor: "Cliente de ejemplo" }] }
];

// Región: nacionales · brasil · caribe · latam · eeuu · europa · asia · cruceros · mundo · eventos (son los filtros de la web).
// deportes = tipos de viaje para clubes: se muestran en su propia sección, no en Destinos.
// epoca e incluye (opcionales): se ven en la ficha que se abre al tocar el destino.
// destacado: tarjeta grande (la salida de la temporada). ejemplo: muestra la etiqueta "Ejemplo".
window.LOY_DESTINOS = [
  { region: "nacionales", nombre: "Cataratas del Iguazú", zona: "Misiones", img: "img/iguazu.jpg", tags: [], ejemplo: true, destacado: true,
    txt: "Una de las maravillas naturales del mundo, sin salir de Argentina." },
  { region: "brasil", nombre: "Río de Janeiro", zona: "Sudeste", img: "img/rio.jpg", tags: ["ciudad", "playa", "pareja"],
    txt: "Cristo Redentor, Pan de Azúcar y las playas de Copacabana e Ipanema." },
  { region: "caribe", nombre: "Punta Cana", zona: "República Dominicana", img: "img/puntacana.jpg", tags: [], ejemplo: true,
    txt: "Playas de arena blanca y resorts all inclusive frente al mar." },
  { region: "latam", nombre: "Cusco y Machu Picchu", zona: "Perú", img: "img/cusco.jpg", tags: [], ejemplo: true,
    txt: "La capital de los incas y una de las maravillas del mundo." },
  { region: "europa", nombre: "Europa clásica", zona: "Madrid · París · Roma", img: "img/europa.jpg", tags: [], ejemplo: true,
    txt: "Tres grandes capitales de Europa en un solo viaje." },
  { region: "nacionales", nombre: "Bariloche", zona: "Patagonia", img: "img/bariloche.jpg", tags: [], ejemplo: true,
    txt: "Lagos, bosques y montaña: nieve en invierno y senderos en verano." },
  { region: "eeuu", nombre: "Miami y Orlando", zona: "Florida", img: "img/miami.jpg", tags: [], ejemplo: true,
    txt: "Parques temáticos, compras y playa en el mismo viaje." },
  { region: "asia", nombre: "Japón", zona: "Tokio · Kioto", img: "img/japon.jpg", tags: [], ejemplo: true,
    txt: "Templos, tecnología y una cultura que sorprende en cada esquina." },
  { region: "brasil", nombre: "Florianópolis", zona: "Sur", img: "img/floripa.jpg", tags: ["playa", "familia"],
    txt: "La isla favorita de los cordobeses: 40 playas para todos los gustos." },
  { region: "caribe", nombre: "Cancún y Riviera Maya", zona: "México", img: "img/cancun.jpg", tags: [], ejemplo: true,
    txt: "Mar turquesa, cenotes y ruinas mayas a pocos kilómetros del hotel." },
  { region: "cruceros", nombre: "Cruceros por Brasil", zona: "Costa brasileña", img: "img/crucero.jpg", tags: ["all", "familia", "pareja"],
    txt: "Varias ciudades en un solo viaje, con todo incluido a bordo." },
  { region: "nacionales", nombre: "Salta y Jujuy", zona: "Norte argentino", img: "img/jujuy.jpg", tags: [], ejemplo: true,
    txt: "Quebradas de colores, salinas y pueblos con historia." },
  { region: "brasil", nombre: "Búzios", zona: "Sudeste", img: "img/buzios.jpg", tags: ["playa", "pareja"],
    txt: "Calas de agua turquesa, la Rua das Pedras y atardeceres únicos." },
  { region: "nacionales", nombre: "Mendoza", zona: "Cuyo", img: "img/mendoza.jpg", tags: [], ejemplo: true,
    txt: "Bodegas, alta montaña y buena mesa al pie de los Andes." },
  { region: "brasil", nombre: "Porto de Galinhas", zona: "Nordeste", img: "img/porto.jpg", tags: ["playa", "familia", "pareja"],
    txt: "Piscinas naturales de agua cálida, ideales para chicos." },
  { region: "brasil", nombre: "Maceió", zona: "Nordeste", img: "img/maceio.jpg", tags: ["playa", "familia"],
    txt: "Mar verde esmeralda, playas tranquilas y excursiones en jangada." },
  { region: "brasil", nombre: "Salvador de Bahía", zona: "Nordeste", img: "img/salvador.jpg", tags: ["ciudad", "playa"],
    txt: "El Pelourinho, la música y la cultura bahiana más auténtica." },
  { region: "brasil", nombre: "Costa do Sauípe", zona: "Nordeste", img: "img/resort.jpg", tags: ["all", "familia", "pareja"],
    txt: "Resorts all inclusive frente al mar: solo te ocupás de descansar." },
  { region: "latam", nombre: "Cartagena", zona: "Colombia", img: "img/cartagena.jpg", tags: [], ejemplo: true,
    txt: "Ciudad amurallada, balcones con flores e islas para pasar el día." },
  { region: "latam", nombre: "Torres del Paine", zona: "Chile", img: "img/chile.jpg", tags: [], ejemplo: true,
    txt: "Montañas nevadas, lagos y senderos en la Patagonia chilena." },
  { region: "latam", nombre: "Colonia del Sacramento", zona: "Uruguay", img: "img/uruguay.jpg", tags: [], ejemplo: true,
    txt: "Casco histórico, calles de piedra y atardeceres sobre el Río de la Plata." },
  { region: "eventos", nombre: "Fórmula 1", zona: "Grandes Premios", img: "img/f1.jpg", tags: [], ejemplo: true,
    txt: "Viví una carrera en vivo: entradas, aéreo y hotel en un solo paquete." },
  { region: "eventos", nombre: "Recitales y shows", zona: "Entrada + viaje", img: "img/recital.jpg", tags: [], ejemplo: true,
    txt: "Tu banda favorita en otra ciudad, con la entrada, el traslado y el hotel." },
  { region: "deportes", nombre: "Torneos y encuentros", zona: "Hockey y rugby", img: "img/club-torneos.jpg", tags: [],
    txt: "Llevamos a tu equipo al torneo, con el alojamiento y las comidas resueltos." },
  { region: "deportes", nombre: "Giras de clubes", zona: "Hockey y rugby", img: "img/club-giras.jpg", tags: [],
    txt: "Una gira armada a pedido, según el destino, las fechas y el presupuesto del club." },
  { region: "deportes", nombre: "Campus y clínicas", zona: "Entrenamiento", img: "img/club-campus.jpg", tags: [],
    txt: "Viajes para entrenar unos días en otro lugar, con todo el grupo." }
];

// Promociones del mes (EJEMPLO: reemplazar por las reales)
window.LOY_PROMOS = [
  { titulo: "Bariloche en familia", detalle: "Aéreo + 5 noches con desayuno + traslados", etiqueta: "Nacional", img: "img/bariloche.jpg" },
  { titulo: "Punta Cana all inclusive", detalle: "Aéreo + 7 noches todo incluido + traslados", etiqueta: "Caribe", img: "img/puntacana.jpg" },
  { titulo: "Florianópolis en verano", detalle: "Aéreo desde Córdoba + 7 noches + traslados", etiqueta: "Brasil", img: "img/floripa.jpg" }
];

// Portal digital (EJEMPLO: fotos de muestra hasta tener las de Loytravel)
// fotos: direcciones de imágenes · videos: códigos de YouTube (los 11 caracteres del link)
window.LOY_PORTAL = [
  { titulo: "Río de Janeiro", sub: "Sudeste", img: "img/rio.jpg", ejemplo: true,
    fotos: ["img/rio.jpg", "img/cristo.jpg", "img/hero-1.jpg", "img/hero-3.jpg", "img/blog-2.jpg"], videos: [] },
  { titulo: "Búzios", sub: "Costa do Sol", img: "img/buzios.jpg", ejemplo: true,
    fotos: ["img/buzios.jpg", "img/hero-2.jpg"], videos: [] },
  { titulo: "Nordeste", sub: "Maceió · Porto · Salvador", img: "img/maceio.jpg", ejemplo: true,
    fotos: ["img/maceio.jpg", "img/porto.jpg", "img/salvador.jpg", "img/resort.jpg"], videos: [] },
  { titulo: "Florianópolis", sub: "Sur de Brasil", img: "img/floripa.jpg", ejemplo: true,
    fotos: ["img/floripa.jpg", "img/blog-1.jpg"], videos: [] }
];
