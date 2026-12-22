/* =========================================================
   CONTENIDO EDITABLE DE LOYTRAVEL
   Es el contenido de base. Lo que Loytravel cambia en el panel
   se guarda en Cloudflare y se carga encima de esto (/api/datos).
   ========================================================= */

// Número de WhatsApp (formato internacional, sin + ni espacios)
// WhatsApp de Loytravel: 351 226-5069
window.LOY_WA = "5493512265069";

// Textos y fotos generales (editables desde el panel)
window.LOY_TEXTOS = {
  "hero.t1": "Tu próximo viaje,",
  "hero.t2": "armado a tu medida",
  "hero.lead": "Somos una agencia de Córdoba. Te asesoramos de principio a fin y te acompañamos durante todo el viaje, en Argentina y en el mundo.",
  "hero.f1": "img/portada-iguazu.webp", "hero.p1": "Cataratas del Iguazú · Argentina",
  "hero.f2": "img/portada-cusco.webp", "hero.p2": "Machu Picchu · Perú",
  "hero.f3": "img/portada-europa.webp", "hero.p3": "París · Francia",
  "hero.f4": "img/portada-rio.webp", "hero.p4": "Río de Janeiro · Brasil",
  "hero.f5": "img/portada-japon.webp", "hero.p5": "Monte Fuji · Japón",
  "hero.f6": "img/portada-puntacana.webp", "hero.p6": "Punta Cana · Rep. Dominicana",
  "dest.titulo": "¿A dónde querés viajar?",
  "dest.sub": "Te armamos el paquete con aéreos, hotel y traslados según tus fechas.",
  "clubes.titulo": "Viajes para clubes de hockey y rugby",
  "clubes.sub": "Torneos, giras y campus, armados a pedido. Vos te ocupás del equipo y nosotros del viaje, con un solo contacto en la agencia.",
  "promos.titulo": "Salidas de la temporada",
  "promos.sub": "Consultá disponibilidad y precio actualizado por WhatsApp.",
  "nos.titulo": "Te conocemos por tu nombre",
  "nos.texto": "No vendemos paquetes de catálogo: escuchamos qué viaje querés y lo armamos con vos. Recorrimos en persona los destinos que recomendamos.",
  "nos.foto": "img/nosotros.jpg",
  "banner.titulo": "Asegurá tu lugar para la temporada",
  "banner.foto": "img/hero-2.webp",
  "contacto.dir": "Duarte Quirós 3419, Córdoba",
  "contacto.horario": "Lunes a viernes de 10 a 13 y de 14 a 18 h",
  "contacto.ig": "@loytravelgroup",
  "contacto.canal": "https://whatsapp.com/channel/0029Vb7KK95LI8YXiQWrCY0K",
  // Resto de los textos de la web
  "hero.b1": "Solicitá tu viaje",
  "hero.b2": "Ver destinos",
  "test.titulo": "¿Qué viaje es para vos?",
  "test.texto": "Son cuatro preguntas. La foto va cambiando al destino que más se acerca a lo que elegís.",
  "como.titulo": "Así armamos tu viaje",
  "como.t1": "Nos contás tu idea",
  "como.x1": "Por WhatsApp, por el formulario o en la oficina. Destino, fechas y con quién viajás.",
  "como.t2": "Te armamos opciones",
  "como.x2": "Aéreos, hotel, traslados y asistencia. Te explicamos cada opción y elegís con calma.",
  "como.t3": "Viajás tranquilo",
  "como.x3": "Te acompañamos antes, durante y después del viaje. Si algo cambia, lo resolvemos.",
  "pedido.titulo": "Solicitá tu viaje en 1 minuto",
  "pedido.texto": "Contanos a dónde, cuándo y con quién querés viajar. Un asesor te responde por WhatsApp con opciones pensadas para vos, sin costo y sin compromiso.",
  "clubes.t1": "Un presupuesto para todo el grupo",
  "clubes.x1": "Jugadores, cuerpo técnico y familias, con las fechas que necesite tu equipo. El transporte se cotiza según la ciudad de donde salen.",
  "clubes.t2": "Para todas las edades",
  "clubes.x2": "Infantiles hasta 12, juveniles de 13 a 18, mayores, veteranos y máster. También las familias que acompañan.",
  "incl.t1": "Alojamiento",
  "incl.x1": "Para todo el grupo",
  "incl.t2": "Comidas",
  "incl.x2": "Según los horarios del equipo",
  "incl.t3": "Coordinador",
  "incl.x3": "Una persona de la agencia acompaña",
  "incl.t4": "Indumentaria",
  "incl.x4": "Ropa o kit de viaje",
  "canal.titulo": "Enterate primero de las salidas nuevas",
  "canal.texto": "Sumate al canal de difusión de WhatsApp: promos y salidas directo en tu celular.",
  "pilar.t1": "Atención personalizada",
  "pilar.x1": "Un asesor te acompaña desde la primera consulta hasta la vuelta.",
  "pilar.t2": "Años de experiencia",
  "pilar.x2": "Sabemos resolver cuando algo cambia en el camino.",
  "pilar.t3": "Agencia habilitada",
  "pilar.x3": "Legajo 13782, con oficina en Duarte Quirós 3419, Córdoba.",
  "banner.boton": "Quiero cotizar mi viaje",
  "op.titulo": "Lo que cuentan al volver",
  "gal.titulo": "Postales de los destinos",
  "faq.titulo": "Antes de viajar",
  "pagos.titulo": "Pagá como te quede más cómodo",
  "pagos.lista": "Tarjeta de crédito\nTransferencia\nEfectivo\nDólares",
  "equipo.titulo": "Te atiende una persona",
  "equipo.texto": "No hay call center: elegís con quién hablar. Cada asesor te acompaña desde la primera consulta hasta que volvés.",
  "contacto.frase": "Vení a conocernos o escribinos.",
  "pie.texto": "Agencia de viajes en Córdoba. Viajes por Argentina y el mundo, armados a medida.",
  "contacto.fb": "",
  "contacto.tt": "",
  "contacto.yt": "",
  "contacto.mail": "",
  "contacto.tel": "",
  // Datos legales: se cargan desde el panel. Mientras estén vacíos no se muestran en el pie.
  "legal.razon": "", "legal.cuit": "", "legal.categoria": "", "legal.mail": "", "legal.fiscal": "",
  "portal.ver": "no",
  "portal.titulo": "Portal digital",
  "portal.sub": "Fotos y videos de nuestros destinos, para que veas cómo se vive cada viaje antes de elegir."
};

// Opiniones reales de viajeros (vacío = la sección no se ve)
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
  { ejemplo: true, titulo: "Bariloche en familia", detalle: "Aéreo + 5 noches con desayuno + traslados", etiqueta: "Nacional", img: "img/bariloche.jpg" },
  { ejemplo: true, titulo: "Punta Cana all inclusive", detalle: "Aéreo + 7 noches todo incluido + traslados", etiqueta: "Caribe", img: "img/puntacana.jpg" },
  { ejemplo: true, titulo: "Florianópolis en verano", detalle: "Aéreo desde Córdoba + 7 noches + traslados", etiqueta: "Brasil", img: "img/floripa.jpg" }
];

// Portal digital (EJEMPLO: fotos de muestra hasta tener las de Loytravel)
// fotos: direcciones de imágenes · videos: códigos de YouTube (los 11 caracteres del link)
window.LOY_PORTAL = [
  { titulo: "Río de Janeiro", sub: "Sudeste", img: "img/rio.jpg", ejemplo: true,
    fotos: ["img/rio.jpg", "img/cristo.jpg", "img/hero-1.jpg", "img/hero-3.jpg", "img/blog-2.jpg"], videos: [] },
  { titulo: "Búzios", sub: "Costa do Sol", img: "img/buzios.jpg", ejemplo: true,
    fotos: ["img/buzios.jpg", "img/hero-2.webp"], videos: [] },
  { titulo: "Nordeste", sub: "Maceió · Porto · Salvador", img: "img/maceio.jpg", ejemplo: true,
    fotos: ["img/maceio.jpg", "img/porto.jpg", "img/salvador.jpg", "img/resort.jpg"], videos: [] },
  { titulo: "Florianópolis", sub: "Sur de Brasil", img: "img/floripa.jpg", ejemplo: true,
    fotos: ["img/floripa.jpg", "img/blog-1.jpg"], videos: [] }
];

// Preguntas frecuentes
window.LOY_FAQ = [
  { p: "¿Qué documentación necesito para viajar?",
    r: "Depende del destino. Para Brasil y la mayoría de los países de Sudamérica alcanza con el DNI vigente (tarjeta). Para el resto del mundo necesitás pasaporte y, según el país, visa. Los menores necesitan además la autorización si no viajan con ambos padres. Te lo confirmamos según tu caso." },
  { p: "¿Por qué no publican precios?",
    r: "Los precios cambian según la fecha, la cantidad de noches y el cupo aéreo. Preferimos cotizarte el precio real del día por WhatsApp, sin sorpresas." },
  { p: "¿Puedo pagar en cuotas?",
    r: "Sí, con tarjeta de crédito. También aceptamos efectivo, transferencia y dólares." },
  { p: "¿Incluyen asistencia al viajero?",
    r: "Te recomendamos y cotizamos la asistencia al viajero adecuada para tu destino y tu edad." },
  { p: "¿Puedo ir a la oficina?",
    r: "Claro. Estamos en Duarte Quirós 3419, Córdoba, de lunes a viernes de 10 a 13 y de 14 a 18 h." }
];

// Galería "Postales": pie de foto y destino que abre al tocarla
window.LOY_GALERIA = [
  { img: "img/jujuy.jpg", pie: "Purmamarca, Jujuy", destino: "Salta y Jujuy" },
  { img: "img/cartagena.jpg", pie: "Cartagena, Colombia", destino: "Cartagena" },
  { img: "img/buzios.jpg", pie: "Búzios, Brasil", destino: "Búzios" },
  { img: "img/mendoza.jpg", pie: "Viñedos de Mendoza", destino: "Mendoza" },
  { img: "img/chile.jpg", pie: "Torres del Paine, Chile", destino: "Torres del Paine" },
  { img: "img/salvador.jpg", pie: "Salvador de Bahía, Brasil", destino: "Salvador de Bahía" }
];
