// CONFIG de Emma's — todo lo que cambia de un comercio a otro vive acá.
// Lo marcado "PENDIENTE CLIENTE" hay que confirmarlo con Emma.

const CONFIG = {
  negocio: {
    nombre: "Emma's",
    rubro: "Lencería y ropa interior",
    localidad: "Burzaco",
    eslogan: "Lencería que se siente como vos",
    logo: "img/logo.webp",
  },

  colores: {
    primario: "#e0457b",   // fucsia
    secundario: "#0b1440", // azul noche (el del logo)
    fondo: "#fff8f6",
    texto: "#1b1530",
  },

  contacto: {
    whatsapp: "5491171820026", // PENDIENTE CLIENTE: confirmar que este es el número de ventas
    mensajeWhatsapp: "¡Hola Emma's! Vi su web y quería consultar...",
    telefono: "+54 11 7182-0026",
    instagram: "https://instagram.com/emmaintimos_",
    instagramUsuario: "@emmaintimos_",
    direccion: "Estación Burzaco, Burzaco, Buenos Aires",
    mapsEmbed: "https://www.google.com/maps?q=Estaci%C3%B3n+Burzaco,+Buenos+Aires&output=embed",
    mapsLink: "https://www.google.com/maps/search/?api=1&query=Estaci%C3%B3n+Burzaco,+Buenos+Aires",
    url: "https://vigolomarketing-tech.github.io/Emma-s/", // PENDIENTE CLIENTE: dominio final
  },

  envios: {
    retiro: "Entregas sin costo en Estación Burzaco",
    domicilio: "Envíos a domicilio por motomensajería (consultar costo)",
  },

  categorias: ["Bikinis", "Lencería", "Pijamas", "Accesorios"],

  // precio: null => "Consultá precio" (como en su Instagram). PENDIENTE CLIENTE: precios y talles reales.
  // Promo de bikinis: 2 por $20.000 (se aplica en el pedido a pares de productos con promo2x).
  promo: { cantidad: 2, precio: 20000, texto: "2 bikinis por $20.000" }, // PENDIENTE CLIENTE: confirmar si vale 2 del mismo modelo

  productos: [
    {
      id: "bikini-pilar",
      categoria: "Bikinis",
      nombre: "Bikini Pilar",
      descripcion: "Corpiño triángulo y bombacha de tiras para atar. Lisa, liviana y re fácil de combinar.",
      precio: 15000, // PENDIENTE CLIENTE: en el posteo figuraba $16.000 y en la historia $15.000 c/u
      promo2x: true,
      talles: ["1", "2", "3", "4"],
      colores: [
        { nombre: "Rosa", hex: "#e86f9f", foto: "img/pilar-rosa.webp" },
        { nombre: "Blanco", hex: "#ffffff", foto: "img/pilar-blanca.webp" },
        { nombre: "Oliva", hex: "#4a4d3e", foto: "img/pilar-oliva.webp" }, // PENDIENTE CLIENTE: nombre del color
      ],
      fotos: ["img/pilar-grupo.webp"],
      destacado: true,
    },
    {
      id: "conjunto-encaje-fucsia",
      categoria: "Lencería",
      nombre: "Conjunto encaje fucsia",
      descripcion: "Encaje francés con aro y transparencias. Para sentirte hermosa todos los días.",
      precio: null,
      fotos: ["img/conjunto-encaje-fucsia.webp"],
      destacado: true,
    },
    {
      id: "conjunto-leopardo",
      categoria: "Lencería",
      nombre: "Conjunto animal print con moños",
      descripcion: "Corpiño con aro y bombacha para atar, con detalles de moño.",
      precio: null,
      fotos: ["img/conjunto-leopardo.webp"],
    },
    {
      id: "conjunto-blanco-encaje",
      categoria: "Lencería",
      nombre: "Conjunto blanco de encaje",
      descripcion: "Encaje delicado en blanco, con aro. Un clásico que nunca falla.",
      precio: null,
      fotos: ["img/conjunto-blanco-encaje.webp"],
    },
    {
      id: "tangas-encaje",
      categoria: "Lencería",
      nombre: "Tangas de encaje",
      descripcion: "Rojo, blanco y negro. Consultá los colores y modelos disponibles.",
      precio: null,
      fotos: ["img/tangas-encaje.webp"],
    },
    {
      id: "conjunto-rosa-viejo",
      categoria: "Lencería",
      nombre: "Conjunto rosa viejo",
      descripcion: "Encaje suave con moñito y tiras a tono.",
      precio: null,
      fotos: ["img/conjunto-rosa-viejo.webp"],
    },
    {
      id: "bikini-emma",
      categoria: "Bikinis",
      nombre: "Bikini Emma",
      descripcion: "Tela texturada, corpiño triángulo y bombacha de tiras. Talles del 1 al 4.",
      precio: 15000,
      promo2x: true,
      talles: ["1", "2", "3", "4"],
      colores: [ // PENDIENTE CLIENTE: confirmar nombres de colores y fotos por color
        { nombre: "Negro", hex: "#1a1d2e", foto: "img/bikini-negra-texturada.webp" },
        { nombre: "Azul", hex: "#6a7fa6" },
        { nombre: "Blanco", hex: "#ffffff" },
      ],
      fotos: ["img/emma-grupo.webp"],
      destacado: true,
    },
    {
      id: "pijama-vichy",
      categoria: "Pijamas",
      nombre: "Pijamita regulable de tiras",
      descripcion: "Musculosa de tiras regulables con botones y short con cordón, en vichy con moñitos.",
      precio: 23000,
      talles: ["S", "M", "L"],
      colores: [
        { nombre: "Rojo", hex: "#d8283e", foto: "img/pijama-rojo.webp" },
        { nombre: "Rosa", hex: "#f08cb0", foto: "img/pijama-rosa.webp" },
      ],
      fotos: ["img/pijama-detalle.webp"],
    },
    {
      id: "pinza-flor",
      categoria: "Accesorios",
      nombre: "Pinza flor",
      descripcion: "Pinza para el pelo con forma de flor. Hay modelos cristal, nácar y mármol.",
      precio: 4500,
      colores: [ // PENDIENTE CLIENTE: confirmar nombres de modelos y cuáles hay en stock
        { nombre: "Cristal", hex: "#e8c6d6" },
        { nombre: "Nácar", hex: "#f2e6a6" },
        { nombre: "Mármol", hex: "#cdb9c9" },
      ],
      fotos: ["img/pinza-flor.webp"],
    },
  ],

  seo: {
    titulo: "Lencería y ropa interior en Burzaco | Emma's",
    descripcion: "Lencería, bikinis y ropa interior en Burzaco. Mirá el catálogo, armá tu pedido y mandalo por WhatsApp. Entregas sin costo en Estación Burzaco.",
  },
};
