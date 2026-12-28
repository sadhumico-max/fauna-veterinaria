/**
 * site.config.ts — única fuente de verdad del contenido real y verificado de Fauna.
 * Las decisiones visuales (colores, fuentes, variantes y efectos) viven en src/config/design.generated.ts.
 */

export interface Cta {
  label: string;
  href: string;
  external?: boolean;
}

export interface Media {
  src: string;
  srcSet?: string;
  sizes?: string;
  width: number;
  height: number;
  alt: string;
  objectPosition?: string;
}

export interface Metric {
  id: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
}

export interface ShowItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: Media;
  size: "lg" | "md";
}

export interface ServicePlan {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  highlights: string[];
  ctaLabel: string;
  whatsappMessage: string;
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  rating: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  note: string;
}

export const siteConfig = {
  brand: {
    name: "Fauna",
    fullName: "Fauna · Urgencias Veterinarias y Especialidades",
    tagline: "Urgencias 24 horas y especialidades en Usaquén, Bogotá.",
    logoIcon: "/media/optimized/logo-fauna-icon.webp",
    logoBadge: "/media/optimized/logo-fauna-badge.webp",
    socials: [
      { label: "Instagram @faunavetbogota", href: "https://www.instagram.com/faunavetbogota" },
      { label: "Google Maps", href: "https://www.google.com/maps/place/Fauna+-+Urgencias+Veterinarias+y+Especialidades+en+Bogot%C3%A1/@4.7134197,-74.0335936,17z/data=!3m1!4b1!4m6!3m5!1s0x8e3f855703211dc7:0x4cffd947caee65da!8m2!3d4.7134197!4d-74.0335936!16s%2Fg%2F1ptxq0gs0" },
    ],
  },
  seo: {
    title: "Fauna · Urgencias Veterinarias 24H y Especialidades en Bogotá (Usaquén)",
    description:
      "Atención veterinaria 24 horas en Usaquén, Bogotá (Cl. 134 #9-98). Triage inmediato, urgencias, cirugía, hospitalización, laboratorio, ecografía y especialidades.",
    lang: "es-CO",
    ogImage: "/media/optimized/og-1200x630.jpg",
  },
  contact: {
    whatsappNumber: "573108035953",
    whatsappShortLink: "https://wa.link/7eh6r4",
    whatsappDefaultMessage: "Hola Fauna, necesito orientación para mi mascota.",
    whatsappUrgencyMessage:
      "Hola Fauna, tengo una urgencia veterinaria con mi mascota y necesito atención 24H.",
    phoneDisplay: "310 803 5953",
    phoneHref: "tel:+573108035953",
    address: "Cl. 134 #9-98, Usaquén, Bogotá",
    neighborhood: "Sector Lisboa / Cedritos · Norte de Bogotá",
    hours: "Abierto las 24 horas · Lunes a domingo",
    accessibility: "Parqueadero gratuito en el lugar · Entrada accesible para silla de ruedas",
    mapsUrl:
      "https://www.google.com/maps/place/Fauna+-+Urgencias+Veterinarias+y+Especialidades+en+Bogot%C3%A1/@4.7134197,-74.0335936,17z/data=!3m1!4b1!4m6!3m5!1s0x8e3f855703211dc7:0x4cffd947caee65da!8m2!3d4.7134197!4d-74.0335936!16s%2Fg%2F1ptxq0gs0",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=4.7134197,-74.0335936&z=16&output=embed",
    instagramHandle: "@faunavetbogota",
    instagramUrl: "https://www.instagram.com/faunavetbogota",
    ratingValue: "4.7",
    reviewCount: "247",
  },
  nav: {
    links: [
      { label: "Servicios", href: "#servicios" },
      { label: "Atención", href: "#atencion" },
      { label: "Reseñas", href: "#resenas" },
    ],
    ctaLabel: "Urgencias 24H",
  },
  hero: {
    eyebrow: "Urgencias Veterinarias 24H · Usaquén, Bogotá",
    titleLines: ["Urgencias 24h y", "especialidades", "para tu familia peluda"],
    subtitle:
      "Medicina basada en evidencia, triage inmediato y trato cercano para perros y gatos. Equipo liderado por el Dr. Gonzalo Hernández en la Cl. 134 #9-98.",
    primaryCtaLabel: "Urgencia por WhatsApp",
    secondaryCtaLabel: "Llamar 310 803 5953",
    trustPoints: [
      "4.7★ · 247 reseñas en Google",
      "Parqueadero gratuito en el lugar",
      "Abierto 24/7 con triage",
    ],
    media: {
      src: "/media/optimized/hero-1280.webp",
      srcSet: "/media/optimized/hero-640.webp 640w, /media/optimized/hero-1280.webp 900w",
      sizes: "(max-width: 1024px) 100vw, 44vw",
      width: 900,
      height: 1120,
      alt: "Dr. Gonzalo Hernández auscultando con estetoscopio a un perro en la clínica veterinaria Fauna",
      objectPosition: "50% 25%",
    },
    captionTitle: "Dr. Gonzalo Hernández · Fundador",
    captionSubtitle: "Triage y valoración clínica inmediata las 24 horas",
  },
  statement: {
    eyebrow: "Calma y criterio médico cuando más importa",
    text: "Cuando ocurre una urgencia, necesitas respuestas claras, manos expertas y calma a cualquier hora del día o de la noche.",
    subtext:
      "Bajo la dirección de nuestro fundador, el Dr. Gonzalo Hernández, combinamos protocolo de triage, diagnóstico oportuno y acompañamiento humano para explicarte cada paso con total transparencia.",
    stats: [
      {
        id: "hours",
        value: 24,
        suffix: "h",
        label: "Atención continua de urgencias y hospitalización todos los días del año",
      },
      {
        id: "rating",
        value: 4.7,
        decimals: 1,
        suffix: "★",
        label: "Calificación promedio verificada en Google Maps",
      },
      {
        id: "reviews",
        value: 247,
        suffix: "+",
        label: "Reseñas de familias y tutores en el norte de Bogotá",
      },
    ] as Metric[],
  },
  showcase: {
    eyebrow: "Áreas clínicas y bienestar",
    title: "Cuidado integral bajo un mismo techo en Usaquén",
    subtitle:
      "Desde urgencias nocturnas y cirugía hasta diagnóstico, prevención y acompañamiento para viajar con tu mascota.",
    items: [
      {
        id: "urgencias",
        title: "Urgencias 24H & Triage",
        category: "Atención prioritaria",
        description:
          "Valoración inmediata, estabilización y manejo de pacientes críticos los 365 días, con parqueadero gratuito en puerta.",
        image: {
          src: "/media/optimized/urgencias-1280.webp",
          srcSet: "/media/optimized/urgencias-640.webp 640w, /media/optimized/urgencias-1280.webp 1200w",
          sizes: "(max-width: 768px) 100vw, 58vw",
          width: 1200,
          height: 820,
          alt: "Dr. Gonzalo Hernández junto al emblema azul de Fauna en la clínica de Usaquén",
          objectPosition: "50% 30%",
        },
        size: "lg",
      },
      {
        id: "hospitalizacion",
        title: "Cirugía & Hospitalización",
        category: "Quirófano y monitoreo",
        description:
          "Procedimientos quirúrgicos programados o de urgencia con cuidado y seguimiento continuo para perros y gatos.",
        image: {
          src: "/media/optimized/hospitalizacion-1280.webp",
          srcSet: "/media/optimized/hospitalizacion-640.webp 640w, /media/optimized/hospitalizacion-1280.webp 1280w",
          sizes: "(max-width: 768px) 100vw, 40vw",
          width: 1280,
          height: 987,
          alt: "Paciente felino tranquilo en observación dentro de Fauna Veterinaria",
          objectPosition: "55% 45%",
        },
        size: "md",
      },
      {
        id: "diagnostico",
        title: "Laboratorio & Ecografía",
        category: "Apoyo diagnóstico",
        description:
          "Exámenes de laboratorio con reportes completos y puntuales, además de imágenes diagnósticas para decisiones oportunas.",
        image: {
          src: "/media/optimized/diagnostico-1280.webp",
          srcSet: "/media/optimized/diagnostico-640.webp 640w, /media/optimized/diagnostico-1280.webp 1280w",
          sizes: "(max-width: 768px) 100vw, 33vw",
          width: 1280,
          height: 1024,
          alt: "Paciente Shih Tzu en consulta y diagnóstico en Fauna",
          objectPosition: "50% 45%",
        },
        size: "md",
      },
      {
        id: "especialidades",
        title: "Especialidades Clínicas",
        category: "Atención experta",
        description:
          "Consulta médica general, dermatología, especialista en nutrición y medicina preventiva con trato amable y delicado.",
        image: {
          src: "/media/optimized/especialidades-1280.webp",
          srcSet: "/media/optimized/especialidades-640.webp 640w, /media/optimized/especialidades-1280.webp 1200w",
          sizes: "(max-width: 768px) 100vw, 33vw",
          width: 1200,
          height: 960,
          alt: "Veterinaria de Fauna sosteniendo a un cachorro frente al mural de la clínica",
          objectPosition: "50% 25%",
        },
        size: "md",
      },
      {
        id: "guarderia",
        title: "Guardería & Viajes",
        category: "Bienestar integral",
        description:
          "Espacio seguro con juegos y compañía permanente, más asesoría para viajar con tu perro o gato.",
        image: {
          src: "/media/optimized/guarderia-1280.webp",
          srcSet: "/media/optimized/guarderia-640.webp 640w, /media/optimized/guarderia-1280.webp 960w",
          sizes: "(max-width: 768px) 100vw, 33vw",
          width: 960,
          height: 780,
          alt: "Perro Husky disfrutando en zona verde al aire libre",
          objectPosition: "50% 35%",
        },
        size: "md",
      },
    ] as ShowItem[],
  },
  offer: {
    eyebrow: "Rutas de atención",
    title: "Cómo podemos acompañar a tu mascota hoy",
    subtitle:
      "Te orientamos por WhatsApp o teléfono antes de salir para priorizar urgencias o agendar con el especialista indicado.",
    plans: [
      {
        id: "consultas",
        badge: "Con cita previa",
        title: "Consultas & Especialidades",
        subtitle: "Valoración integral y prevención para perros y gatos.",
        highlights: [
          "Consulta médica general y seguimiento de casos",
          "Dermatología y especialista en nutrición",
          "Medicina preventiva y vacunación",
          "Laboratorio clínico con reportes completos y puntuales",
          "Imágenes diagnósticas y ecografía",
        ],
        ctaLabel: "Agendar cita por WhatsApp",
        whatsappMessage:
          "Hola Fauna, quiero agendar una cita de consulta o especialidad para mi mascota.",
      },
      {
        id: "urgencias-24h",
        badge: "Prioridad 24H",
        title: "Urgencias 24 Horas & Cirugía",
        subtitle: "Respaldo médico inmediato de día, noche y festivos.",
        highlights: [
          "Triage inmediato las 24 horas en Usaquén",
          "Estabilización y atención de pacientes críticos",
          "Cirugía de urgencia y procedimientos programados",
          "Hospitalización con acompañamiento y monitoreo",
          "Parqueadero gratuito en la entrada y acceso sin barreras",
        ],
        ctaLabel: "Atención de urgencia ahora",
        whatsappMessage:
          "Hola Fauna, tengo una urgencia veterinaria con mi mascota y necesito atención 24H.",
        featured: true,
      },
      {
        id: "bienestar",
        badge: "Programa integral",
        title: "Bienestar, Guardería & Viajes",
        subtitle: "Tranquilidad para su rutina diaria y tus próximos viajes.",
        highlights: [
          "Guardería con juegos, actividad y compañía siempre",
          "Ambiente seguro y cuidado por personal veterinario",
          "Orientación y soporte para viajar con tu perro o gato",
          "Consejos continuos de bienestar y nutrición",
        ],
        ctaLabel: "Consultar por WhatsApp",
        whatsappMessage:
          "Hola Fauna, quiero información sobre guardería o requisitos de viaje para mi mascota.",
      },
    ] as ServicePlan[],
  },
  proof: {
    eyebrow: "Reseñas verificadas",
    title: "Lo que dicen las familias que confían en Fauna",
    subtitle: "Calificación real de 4.7★ sobre 247 opiniones en Google Maps.",
    testimonials: [
      {
        id: "carlos",
        quote:
          "Fuimos un lunes hacia las 11 p. m. por una emergencia dermatológica con nuestra Pitbull. La Dra. Valentina Martínez nos atendió rápido, con información clara, mucho cariño y un precio razonable para la hora.",
        name: "Carlos Andrés León Pulido",
        role: "Urgencia nocturna · Google Maps 5★",
        rating: 5,
      },
      {
        id: "stephanie",
        quote:
          "Ha sido nuestra veterinaria por varios años y no paro de recomendarlos. Se toman el tiempo para explicar todo, el trato es amable y delicado, y el Dr. Gonzalo es súper profesional. Tener urgencias da un gran alivio.",
        name: "Stephanie Rojas",
        role: "Tutora de la casa · Google Maps 5★",
        rating: 5,
      },
      {
        id: "liliana",
        quote:
          "Excelente servicio de laboratorio: los reportes son completos y puntuales, y el trato con mi cachorrito fue muy especial.",
        name: "Liliana Acevedo",
        role: "Laboratorio clínico · Google Maps 5★",
        rating: 5,
      },
    ] as Testimonial[],
    team: {
      title: "Un equipo médico cercano encabezado por nuestro fundador",
      description:
        "Las reseñas de nuestros tutores destacan la paciencia, la claridad en cada diagnóstico y el cariño de todo el equipo médico y administrativo.",
      image: {
        src: "/media/optimized/equipo-960.webp",
        srcSet: "/media/optimized/equipo-640.webp 640w, /media/optimized/equipo-960.webp 960w",
        sizes: "(max-width: 768px) 100vw, 38vw",
        width: 960,
        height: 768,
        alt: "Veterinaria de Fauna acompañando con cariño a un perro en el área de recepción",
        objectPosition: "50% 22%",
      },
      members: [
        {
          id: "gonzalo",
          name: "Dr. Gonzalo Hernández",
          role: "Fundador · Medicina Veterinaria",
          note: "Reconocido por su calidez, criterio clínico y explicaciones claras.",
        },
        {
          id: "valentina",
          name: "Dra. Valentina Martínez",
          role: "Equipo Médico & Urgencias",
          note: "Destacada por su agilidad, empatía y dedicación en turnos nocturnos.",
        },
        {
          id: "nicole",
          name: "Dra. Nicole",
          role: "Equipo Médico Veterinario",
          note: "Acompañamiento cercano para pacientes y familias en consulta y hospital.",
        },
      ] as TeamMember[],
    },
  },
  contactSection: {
    eyebrow: "Encuéntranos en Usaquén",
    title: "Estamos listos para recibirte las 24 horas",
    subtitle:
      "Llega con tranquilidad: contamos con estacionamiento gratuito en el lugar y entrada accesible para silla de ruedas.",
  },
  footer: {
    note: "Recomendamos confirmar disponibilidad de especialistas por WhatsApp o teléfono antes de tu visita programada.",
    legal: `© ${new Date().getFullYear()} Fauna · Urgencias Veterinarias y Especialidades en Bogotá.`,
  },
} as const;

export function whatsappLink(customMessage?: string): string {
  const num = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  const msg = customMessage ?? siteConfig.contact.whatsappDefaultMessage;
  return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
}
