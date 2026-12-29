export const profile = {
  name: "Jorge Navarro",
  shortName: "Jorge",
  monogram: "JN",
  role: "Desarrollador Web",
  specialties: ["WordPress", "WooCommerce", "SEO", "Google Ads"],
  complementary: [
    "Desarrollo de soluciones digitales",
    "Administración de sitios web",
    "Desarrollo asistido por inteligencia artificial",
    "Diseño e implementación de interfaces",
    "Optimización de presencia digital",
  ],
  location: "Guaymallén, Mendoza, Argentina",
  locationShort: "Mendoza, Argentina",
  email: "tendencyproductora@gmail.com",
  phone: "+54 9 261 500 6156",
  phoneHref: "tel:+5492615006156",
  whatsapp: "https://wa.me/5492615006156",
  whatsappMessages: {
    default:
      "Hola Jorge, estuve viendo tu portfolio y me gustaría conversar sobre una oportunidad laboral o un proyecto.",
    hire: "Hola Jorge, estuve viendo tu portfolio y quiero contratarte para un proyecto web.",
    job: "Hola Jorge, estuve viendo tu portfolio y me gustaría conversar sobre una oportunidad laboral.",
  },
  yearsExperience: 25,
  agenciesCount: 3,
  availability: "Disponible para proyectos y oportunidades laborales.",
  hero: {
    greeting: "Hola, soy Jorge Navarro.",
    titleLines: ["DESARROLLO", "WEB", "CON VISIÓN", "COMERCIAL."],
    highlight: "COMERCIAL.",
    description:
      "Desarrollador web con experiencia en WordPress, WooCommerce, SEO y estrategias de publicidad digital. Combino creatividad, tecnología e inteligencia artificial para transformar ideas en soluciones digitales.",
  },
  about: {
    eyebrow: "DESARROLLO WEB · MARKETING DIGITAL",
    headline: "Desarrollo web con visión comercial.",
    intro:
      "Combino desarrollo web, posicionamiento en buscadores, publicidad digital e inteligencia artificial para crear soluciones que respondan a necesidades reales de negocio.",
    complement:
      "Cuento con 25 años de experiencia digital, desarrollando sitios web para agencias, empresas y profesionales independientes, desde la implementación de diseños hasta la publicación, optimización y mantenimiento de cada proyecto.",
  },
  professional: {
    title: "Tecnología, creatividad y estrategia.",
    paragraphs: [
      "Mi recorrido profesional comenzó en el diseño gráfico publicitario y evolucionó hacia el desarrollo de sitios web, el posicionamiento orgánico y la creación de soluciones digitales.",
      "A lo largo de 25 años de experiencia digital trabajé con agencias de desarrollo y marketing, empresas y clientes independientes, participando en proyectos institucionales, comerciales, turísticos, educativos y de comercio electrónico.",
      "Mi experiencia me permite intervenir en distintas etapas de un proyecto, desde la interpretación de una necesidad comercial y la implementación de un diseño hasta la configuración del hosting, la publicación y la optimización del sitio.",
      "Actualmente incorporo herramientas de inteligencia artificial y tecnologías como Next.js, Sanity y Supabase para desarrollar nuevas soluciones digitales y explorar formas más eficientes de resolver problemas.",
      "Me interesa especialmente comprender el funcionamiento de cada negocio y pensar la tecnología desde la perspectiva de la empresa y de sus clientes.",
    ],
  },
  specialtiesHome: [
    {
      number: "01",
      title: "Desarrollo Web",
      text: "Desarrollo e implementación de sitios institucionales, páginas comerciales, landing pages, tiendas online y catálogos digitales. Personalización de interfaces y adaptación a dispositivos móviles.",
    },
    {
      number: "02",
      title: "SEO y posicionamiento orgánico",
      text: "Investigación de palabras clave, análisis de competencia, arquitectura de contenidos, optimización técnica y estrategias para mejorar la visibilidad en buscadores.",
    },
    {
      number: "03",
      title: "Google Ads y estrategia digital",
      text: "Conocimientos en publicidad en buscadores, investigación de palabras clave, análisis de intención de compra y planificación de estrategias para la captación de potenciales clientes.",
    },
    {
      number: "04",
      title: "Soluciones digitales e IA",
      text: "Ideación y desarrollo asistido por inteligencia artificial de herramientas digitales, plataformas y aplicaciones orientadas a resolver necesidades comerciales y operativas.",
    },
  ],
  seo: {
    title: "Jorge Navarro | Desarrollador Web WordPress y SEO en Mendoza",
    description:
      "Desarrollador web en Mendoza con experiencia en WordPress, WooCommerce, SEO, Google Ads y soluciones digitales para agencias y empresas.",
  },
  cvPath: "/cv-jorge-navarro.pdf",
  cvOnlinePath: "/cv",
  siteUrl: "https://jorgenavarro.online",
  portfolioUrl: "https://jorgenavarro.online/trabajos",
} as const;

export function whatsappUrl(message: string) {
  return `${profile.whatsapp}?text=${encodeURIComponent(message)}`;
}
