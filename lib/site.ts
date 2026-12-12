export const siteConfig = {
  name: "Beaconex",
  legalName: "Beaconex S.A.S.",
  tagline: "Menos fricción. Más resultados.",
  email: "jhon@beaconex-solutions.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.beaconex-solutions.com",
  location: "Medellín, Antioquia — Colombia",
  locationLine: "Medellín y Antioquia · Remoto en Colombia y LATAM",
  calendarUrl: process.env.NEXT_PUBLIC_CALENDAR_URL ?? "",
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, ""),
  whatsappDefaultMessage:
    "Hola Beaconex, quiero agendar la llamada gratuita de 30 minutos.",
  navLinks: [
    { href: "#diagnostico", label: "Diagnóstico" },
    { href: "#trabajo", label: "Trabajo" },
    { href: "#precios", label: "Precios" },
    { href: "#nosotros", label: "Nosotros" },
    { href: "#contacto", label: "Hablemos" },
  ],
  hero: {
    brand: "Beaconex",
    eyebrow: "Evaluaciones abiertas para el próximo ciclo",
    titleLine1: "Menos fricción.",
    titleLine2: "Más resultados.",
    leadLeft:
      "Programas y arreglos que ayudan a pymes a operar con menos fricción: diagnóstico priorizado, sitios y automatización a precio fijo.",
    leadRight: "Respuesta en menos de 24 h · Medellín y remoto",
    sub: "Encontramos el trabajo manual que se come tu semana, lo priorizamos por impacto y lo arreglamos a precio fijo.",
    primaryCta: "Agendar llamada gratis",
    secondaryCta: "O el Diagnóstico, garantizado",
  },
  glance: [
    {
      label: "Sitios para pymes",
      value: "Desde $3.900.000",
      href: "#precios",
    },
    {
      label: "Primer paso",
      value: "$890.000, garantizado",
      href: "#diagnostico",
    },
    {
      label: "Automatización e IA",
      value: "Desde $2.400.000",
      href: "#precios",
    },
    {
      label: "Antes de esto",
      value: "Años armando sistemas reales",
      href: "#nosotros",
    },
  ],
  startWaysIntro: {
    label: "Tres formas de empezar",
    title: "Tres formas de empezar",
    sub: "No necesitas saber qué arreglar. Elige la que te sirva.",
  },
  startWays: [
    {
      id: "llamada",
      eyebrow: "Aún no estás seguro",
      title: "Llamada de descubrimiento",
      meta: "Gratis · 30 minutos",
      body: "No hace falta saber qué arreglar. Hablamos de tu negocio y salimos con ideas de por dónde seguir.",
      detail: "Teléfono, video o presencial en Medellín.",
      cta: "Agendar llamada gratis",
      href: "#contacto",
      featured: false,
    },
    {
      id: "diagnostico",
      eyebrow: "Recomendado",
      title: "El Diagnóstico",
      meta: "$890.000 · ~2 semanas",
      body: "Media jornada viendo cómo opera de verdad tu negocio y tu Mapa de Señales: qué arreglar primero, cada arreglo con precio fijo.",
      detail: "Se abona a cualquier arreglo contratado en 30 días. Garantizado.",
      cta: "Pedir el Diagnóstico",
      href: "#contacto",
      featured: true,
    },
    {
      id: "proyecto",
      eyebrow: "Ya sabes qué necesitas",
      title: "Un proyecto concreto",
      meta: "Cotización fija por adelantado",
      body: "Asistentes de IA, conectar herramientas para dejar de redigitar pedidos, limpieza de datos, automatización o un sitio que sí cargue.",
      detail: "Medellín, Antioquia o remoto.",
      cta: "Describir el proyecto",
      href: "#contacto",
      featured: false,
    },
  ],
  careNote:
    "Cuando un arreglo ya está en marcha, un plan de cuidado mensual opcional mantiene todo: monitoreo, correcciones y cambios pequeños. Tú decides; nunca es obligatorio.",
  workIntro: {
    label: "Así se ve un arreglo",
    title: "Así se ve un arreglo",
    sub: "Proyectos reales, contados por el número que más le importó al dueño.",
  },
  workItems: [
    {
      id: "catalogo",
      metric: "6 días",
      headline: "De 500 a 2.000+ productos en línea",
      client: "Retail · Medellín",
      body: "El catálogo del sitio llevaba años a medias. Flujos con IA alinearon tienda, caja y proveedor, ítem por ítem.",
      points: [
        { label: "Sync con caja", value: "90%+ del inventario" },
        { label: "Códigos", value: "7.000+ corregidos" },
      ],
    },
    {
      id: "velocidad",
      metric: "29 s → 2 s",
      headline: "Carga en el celular",
      client: "Comercio con dos sedes",
      body: "Salieron de un sitio rentado y lento. Quedó uno propio, rápido, con inventario y formularios que sí convierten.",
      points: [
        { label: "Antes", value: "29 s en móvil" },
        { label: "Después", value: "2 s" },
      ],
    },
    {
      id: "ops",
      metric: "15 → 1",
      headline: "Herramientas a un solo sistema",
      client: "Operaciones B2B",
      body: "Hojas de cotización, chats, notas y un Shopify suelto. Un portal y un flujo: pedido, seguimiento y cierre en el mismo lugar.",
      points: [
        { label: "Antes", value: "15 herramientas" },
        { label: "Después", value: "1 sistema" },
      ],
    },
  ],
  processIntro: {
    label: "Cómo ocurre un arreglo",
    title: "Cómo ocurre un arreglo",
    sub: "Cuatro pasos. Ves cada precio antes de aceptar nada.",
  },
  processSteps: [
    {
      num: "01",
      title: "Hablar",
      meta: "Gratis · 30 min",
      body: "Cuéntanos qué se come tu semana. Sin preparación.",
    },
    {
      num: "02",
      title: "Diagnóstico",
      meta: "$890.000 · ~2 semanas",
      body: "Aprendemos cómo trabajan y te entregamos un plan priorizado de arreglos.",
    },
    {
      num: "03",
      title: "Arreglar",
      meta: "Precio fijo por fase",
      body: "Eliges los arreglos que quieres. Puedes parar después de cualquiera.",
    },
    {
      num: "04",
      title: "Mantenerlo",
      meta: "Plan opcional",
      body: "Monitoreo y cambios pequeños. Nunca obligatorio.",
    },
  ],
  whyIntro: {
    label: "Ojos de afuera",
    title: "Ojos de afuera, nada que venderte",
    sub: "Las firmas grandes traen equipos grandes y un libreto. Nosotros traemos una mirada externa de tu negocio, sin nada que proteger y sin nada que empujar.",
  },
  whyPoints: [
    {
      title: "Perspectiva",
      highlight: "Sin historial ni política",
      body: "Cuando llevas años haciéndolo igual, los rodeos dejan de verse como rodeos. Nosotros vemos el doble digitado y el “así se hace aquí” desde el primer día.",
    },
    {
      title: "Quién hace el trabajo",
      highlight: "La misma persona con la que hablas",
      body: "Sin pasar el proyecto a un junior después de cerrar. Quien escucha el problema es quien lo arregla.",
    },
    {
      title: "Qué vendemos",
      highlight: "Arreglos, no software",
      body: "Sin licencias que empujar ni cuotas de vendor. Empezamos con las herramientas que ya pagas.",
    },
    {
      title: "Precio",
      highlight: "Fijo y publicado",
      body: "Sin reloj por hora ni retainer de seis meses. Cada arreglo tiene su precio antes de que digas que sí.",
    },
    {
      title: "Tiempo al resultado",
      highlight: "Semanas, no trimestres",
      body: "El Diagnóstico toma unas dos semanas. Los arreglos van por fases cortas, medibles en semanas.",
    },
  ],
  about: {
    title: "La mayoría nos conoce por una pantalla",
    body: "Estamos en Medellín. En Antioquia podemos vernos en persona; en el resto del país y LATAM es videollamada, pantallas compartidas y demo cada semana.",
    detail:
      "Pasamos años armando y mejorando operaciones tecnológicas en entornos reales. Ahora traemos el mismo hábito a pymes: encontrar el mayor freno, arreglarlo, medirlo y pasar al siguiente.",
    cta: "Más sobre Beaconex",
  },
  faqIntro: {
    label: "Preguntas",
    title: "Lo que nos preguntan",
  },
  faqs: [
    {
      q: "¿Y si el Diagnóstico no encuentra mucho?",
      a: "Entonces es gratis. Si tu plan priorizado no muestra al menos $890.000 COP al año en tiempo o dinero que podrías recuperar, te devolvemos el Diagnóstico y te quedas con el plan.",
    },
    {
      q: "¿Solo trabajan en Medellín?",
      a: "No. Estamos en Medellín y trabajamos con empresas en cualquier lugar. En Antioquia podemos vernos; en el resto es video, pantallas compartidas y demo semanal.",
    },
    {
      q: "¿Tengo que cambiar de software?",
      a: "Casi nunca. Empezamos con lo que ya pagas y solo sumamos algo nuevo donde se quede corto.",
    },
    {
      q: "¿Debo comprar todo de una vez?",
      a: "No. El trabajo se parte en fases, cada una con su precio. Eliges las que quieres y puedes parar después de cualquiera.",
    },
  ],
  pricingIntro: {
    label: "Precios",
    title: "Cuánto cuesta, en números claros",
    sub: "Sin reloj por hora ni facturas sorpresa. Cada proyecto tiene precio fijo antes de empezar, y el primer paso pago viene con garantía.",
  },
  pricingSteps: [
    { num: "1", title: "Llamada gratis", body: "30 minutos, sin preparación." },
    {
      num: "2",
      title: "El Diagnóstico · $890.000",
      body: "Tus arreglos, ordenados y con precio. Garantizado.",
    },
    {
      num: "3",
      title: "Arreglos a precio fijo",
      body: "Eliges los que quieres, en el orden que quieras.",
    },
  ],
  prices: [
    {
      id: "llamada",
      name: "Llamada gratis",
      meta: "30 minutos",
      price: "Gratis",
      body: "Hablamos de tu negocio. Sales con ideas de por dónde empezar, contrates o no.",
    },
    {
      id: "diagnostico",
      name: "El Diagnóstico",
      meta: "Fijo · garantizado",
      price: "$890.000",
      body: "Media jornada de recorrido y un plan priorizado: top de arreglos por impacto, cada uno con precio fijo. Se abona a cualquier arreglo en 30 días.",
    },
    {
      id: "sitios",
      name: "Sitios web",
      meta: "Precio fijo típico",
      price: "$3.900.000 – $8.400.000",
      body: "Un sitio rápido que es tuyo: desde un negocio local hasta una operación con inventario, cotizaciones y formularios.",
    },
    {
      id: "automatizacion",
      name: "Automatización e IA",
      meta: "Precio fijo típico",
      price: "$2.400.000 – $19.000.000",
      body: "Conectar herramientas, limpiar datos, chat de IA en tu sitio o un asistente para tu equipo. En el extremo alto: asistente con reglas estrictas de seguridad.",
    },
    {
      id: "sprint",
      name: "Sprint de operaciones",
      meta: "Días dedicados",
      price: "$890.000 / día",
      body: "Para equipos más grandes: trabajamos a tiempo completo en tu negocio, con demo y estado escrito cada semana. Puedes parar al final de cualquier semana.",
    },
    {
      id: "cuidado",
      name: "Plan de cuidado",
      meta: "Opcional",
      price: "$390.000 – $890.000 / mes",
      body: "Monitoreo, correcciones y cambios pequeños después del lanzamiento. Nunca obligatorio.",
    },
  ],
  pricingNote:
    "Rangos basados en proyectos cerrados. Tu cotización es fija antes de que empiece cualquier trabajo.",
  guarantee: {
    title: "Encuentra al menos $890.000 al año, o es gratis.",
    body: "Si tu plan priorizado no muestra al menos $890.000 COP al año en tiempo o dinero recuperable, avísanos en 30 días y te devolvemos el Diagnóstico completo. El plan es tuyo de todos modos.",
  },
  services: [
    {
      id: "diagnostico",
      titleLines: ["El", "Diagnóstico"],
      region: "Primer paso",
      featured: true,
      summary:
        "Media jornada viendo cómo opera tu negocio y un plan de arreglos priorizados, cada uno con precio fijo.",
      features: [
        "Recorrido operativo (presencial o video)",
        "Lista priorizada por horas ahorradas",
        "Precio fijo por cada arreglo",
        "Garantía de devolución",
      ],
      cta: "Pedir Diagnóstico",
    },
    {
      id: "sitios",
      titleLines: ["Sitios", "web"],
      region: "Desde $3.900.000",
      featured: false,
      summary:
        "Sitios rápidos que son tuyos: presencia local, inventario, cotizaciones y formularios que convierten.",
      features: [
        "Sitio o landing a medida",
        "Shopify y e-commerce",
        "Velocidad móvil",
        "Analítica y dominio",
      ],
      cta: "Cotizar sitio",
    },
    {
      id: "automatizacion",
      titleLines: ["Automatización", "e IA"],
      region: "Desde $2.400.000",
      featured: false,
      summary:
        "Conectar herramientas, limpiar datos y poner IA a trabajar en tu sitio o con tu equipo — sin inventar stack nuevo si no hace falta.",
      features: [
        "Integraciones entre sistemas",
        "Automatizaciones (n8n, Zapier, APIs)",
        "Asistentes de IA con reglas claras",
        "Limpieza y sync de datos",
      ],
      cta: "Cotizar automatización",
    },
  ],
  banner: {
    line1: "Empieza con una",
    line2: "conversación de 30 minutos.",
    cta: "Agendar llamada gratis",
  },
  contactIntro: {
    label: "Hablemos",
    titleLine1: "Empieza con",
    titleLine2: "30 minutos",
    sub: "Es gratis. Veremos qué camino te sirve, si alguno. Respuesta en menos de 24 horas, por formulario o WhatsApp.",
    formCta: "Enviar",
    whatsappCta: "Hablar por WhatsApp",
    formLabel: "Cuéntanos qué se come tu semana",
  },
} as const;

export type ServiceId = (typeof siteConfig.services)[number]["id"];

const serviceIds = siteConfig.services.map((service) => service.id);

export function isServiceId(value: string | null | undefined): value is ServiceId {
  return Boolean(value && serviceIds.includes(value as ServiceId));
}

export function getServiceFormHref(serviceId?: ServiceId | "otro"): string {
  if (!serviceId) return "#contacto";
  return `/?servicio=${serviceId}#contacto`;
}

export function getScheduleHref(): string {
  if (siteConfig.calendarUrl) return siteConfig.calendarUrl;
  return "#contacto";
}

export function isExternalSchedule(): boolean {
  return Boolean(siteConfig.calendarUrl);
}

export function getWhatsAppHref(serviceId?: ServiceId): string {
  const number = siteConfig.whatsappNumber;
  if (!number) return "#contacto";

  let message: string = siteConfig.whatsappDefaultMessage;
  if (serviceId) {
    const service = siteConfig.services.find((item) => item.id === serviceId);
    if (service) {
      const name = service.titleLines.join(" ");
      message = `Hola Beaconex, me interesa ${name}. ¿Me pueden orientar?`;
    }
  }

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function getServiceWhatsAppLinks() {
  return siteConfig.services.map((service) => ({
    id: service.id,
    name: service.titleLines.join(" "),
    formUrl: `${siteConfig.url}${getServiceFormHref(service.id)}`,
    whatsappUrl: getWhatsAppHref(service.id),
  }));
}
