export type Product = {
  id: string;
  name: string;
  url: string;
  description: string;
  published: boolean;
  needsReview: boolean;
  coverImage?: string;
  note?: string;
};

export const productsIntro = {
  title: "De la idea a la solución digital.",
  text: "Además de desarrollar sitios para terceros, diseño y construyo proyectos propios que surgen de identificar necesidades concretas en distintos sectores.",
};

export const products: Product[] = [
  {
    id: "invitup",
    name: "INVITUP",
    url: "https://invitup.online/",
    description:
      "Plataforma de invitaciones digitales orientada a eventos y celebraciones, con herramientas para compartir invitaciones, organizar invitados y gestionar confirmaciones de asistencia.",
    published: true,
    needsReview: false,
    coverImage: "/products/invitup/cover.webp",
  },
  {
    id: "bangarang",
    name: "BANGARANG",
    url: "https://bangarang.com.ar/",
    description:
      "Plataforma turística pensada para conectar alojamientos con disponibilidad de último momento y viajeros interesados en encontrar oportunidades de hospedaje.",
    published: true,
    needsReview: false,
    coverImage: "/products/bangarang/cover.webp",
  },
  {
    id: "qrkit",
    name: "QRKIT",
    url: "https://qrkit.click/",
    description:
      "Herramienta digital para facilitar la interacción entre negocios y clientes a través de códigos QR, incluyendo acceso a reseñas, redes sociales y servicios digitales.",
    published: true,
    needsReview: false,
    coverImage: "/products/qrkit/cover.webp",
  },
  {
    id: "digift",
    name: "DIGIFT",
    url: "https://digift.shop/",
    description:
      "Solución de tarjetas de regalo digitales orientada a comercios que buscan incorporar nuevas alternativas de venta y fidelización.",
    published: true,
    needsReview: false,
    coverImage: "/products/digift/cover.webp",
  },
  {
    id: "redialar",
    name: "REDIALAR",
    url: "https://redialar.com.ar/",
    description:
      "Proyecto de registro digital de alojamientos argentinos orientado a mejorar la confianza y facilitar la identificación de establecimientos turísticos.",
    published: true,
    needsReview: false,
    coverImage: "/products/redialar/cover.webp",
  },
  {
    id: "mza",
    name: "MZA.NET.AR",
    url: "https://mza.net.ar/",
    description:
      "Propuesta de presencia digital para negocios, profesionales y emprendimientos de Mendoza mediante sitios web institucionales.",
    published: true,
    needsReview: false,
    coverImage: "/products/mza/cover.webp",
  },
  {
    id: "cba",
    name: "CBA.DIGITAL",
    url: "https://cba.digital/",
    description:
      "Solución de presencia digital para negocios y prestadores de servicios de Córdoba.",
    published: true,
    needsReview: false,
    coverImage: "/products/cba/cover.webp",
  },
];

export const inDevelopment = {
  name: "Sistema de gestión para De Frutos y Olivos",
  text: "Proyecto en desarrollo. No se publican accesos al panel ni información privada.",
};

export function getPublishedProducts() {
  return products.filter((product) => product.published);
}
