export type ExperienceItem = {
  id: string;
  number: string;
  company: string;
  location: string;
  role: string;
  specialty: string;
  summary: string;
  responsibilities?: string[];
  current?: boolean;
};

export const experience: ExperienceItem[] = [
  {
    id: "pronet",
    number: "01",
    company: "PRONET",
    location: "Mendoza, Argentina",
    role: "Desarrollador e implementador web freelance",
    specialty: "Desarrollo web",
    summary:
      "Desarrollo e implementación de sitios web en WordPress bajo modalidad de trabajo por horas, integrando diseños proporcionados por equipos creativos y realizando personalizaciones visuales mediante CSS.",
    responsibilities: [
      "Implementación de proyectos en WordPress.",
      "Adaptación de diseños digitales a sitios funcionales.",
      "Personalización de interfaces.",
      "Resolución de incidencias técnicas.",
      "Organización de tareas mediante Asana.",
      "Registro de tiempos mediante Everhour.",
    ],
  },
  {
    id: "natal",
    number: "02",
    company: "NATAL",
    location: "Buenos Aires, Argentina",
    role: "Desarrollador web freelance",
    specialty: "Desarrollo web",
    summary:
      "Responsable de la implementación de múltiples sitios web para clientes de la agencia, trabajando sobre los requerimientos de cada proyecto y coordinando las entregas.",
    responsibilities: [
      "Desarrollo de sitios institucionales y comerciales.",
      "Implementación de diseños.",
      "Personalización visual.",
      "Configuración de funcionalidades.",
      "Coordinación de entregas.",
    ],
  },
  {
    id: "comunadv",
    number: "03",
    company: "COMUNADV",
    location: "Mendoza, Argentina",
    role: "Colaborador en desarrollo web",
    specialty: "Desarrollo web",
    summary:
      "Participación en proyectos digitales de la agencia mediante la implementación de sitios web y adaptación de contenidos según los requerimientos recibidos.",
  },
  {
    id: "freelance",
    number: "04",
    company: "FREELANCE",
    location: "Argentina y proyectos internacionales",
    role: "Desarrollador web y consultor de soluciones digitales",
    specialty: "Desarrollo web y soluciones digitales",
    summary:
      "Desarrollo de proyectos web para empresas, profesionales y emprendimientos, gestión de infraestructura, optimización SEO, mantenimiento técnico y creación de productos digitales propios.",
    current: true,
  },
];

export const agencyIntro =
  "Experiencia colaborando con equipos de diseño, desarrollo y marketing en la implementación de proyectos digitales para clientes de diferentes sectores.";
