import type { Messages } from "../languages";

export default {
  language: "Idioma",
  retry: "No se pudo cambiar el idioma. Inténtalo de nuevo.",
  skip: "Ir al contenido",
  menu: "Menú",
  close: "Cerrar",
  nav: ["Inicio", "Proyectos", "Sobre mí", "Tecnología", "Contacto"],
  talk: "Hablemos",
  available: "Disponible para proyectos",
  role: "Desarrollador full stack",
  location: "en Lampung, Indonesia.",
  intro: "Creo aplicaciones web, móviles y de escritorio.",
  viewWork: "Ver proyectos",
  featured: "Proyectos destacados",
  allRepos: "Todos los repositorios",
  visit: "Visitar el sitio",
  repository: "Ver repositorio",
  village: {
    category: "Sitio público",
    detail:
      "Los vecinos de Pekon Sinar Mulyo pueden consultar noticias locales, información municipal, datos de población y fotos del pueblo.",
    note: "Algunas entradas están marcadas como ejemplos.",
  },
  hikalist: {
    category: "Escritorio / Música",
    summary: "Reproductor para Windows con listas sin conexión",
    detail:
      "Escucha música con letras sincronizadas o descarga canciones. Hikalist guarda los cambios de las listas en SQLite y los sincroniza con Supabase al recuperar la conexión.",
  },
  caloris: {
    category: "Móvil / Salud",
    summary: "Registro móvil de alimentación y actividad",
    detail:
      "Registra comidas, agua, peso y actividad en Flutter. Puedes corregir las estimaciones de las fotos antes de guardarlas. Sin conexión, SQLite pone los cambios en cola.",
  },
  taskflow: {
    category: "Web / Tiempo real",
    summary: "Tablero Kanban en tiempo real con backend en Go",
    detail:
      "Arrastra tarjetas entre listas y observa los cambios en todos los clientes conectados. La API en Go verifica la propiedad del tablero y guarda el nuevo orden en una sola transacción.",
  },
  musicDiagram: [
    "Reproducción y letras",
    "Sincronizar listas",
    "Arquitectura de Hikalist · README",
  ],
  foodDiagram: [
    "Interfaz",
    "Almacenamiento local",
    "Caché y cola de SQLite",
    "Sincronización",
    "Flujo de datos de Caloris · README",
  ],
  stats: [
    "actualización cada hora",
    "captura",
    "Repositorios públicos",
    "Seguidores en GitHub",
    "Proyectos destacados",
  ],
  about: "Sobre mí",
  contact: "Contáctame",
  skills: "Qué hago",
  stack: "Tecnologías",
  top: "Volver arriba",
  bio: [
    "Soy Ahmad, desarrollador de Lampung. Estudio Ingeniería Informática en IBI Darmajaya y creo aplicaciones con Next.js, Flutter y Kotlin.",
    "Me interesa cómo funcionan las aplicaciones cuando falla la conexión. Hikalist sincroniza las listas cuando vuelve la red. Caloris permite registrar comidas sin conexión.",
    "También uso Rust y Blood y escribo scripts en Python para automatizar tareas e investigar la seguridad informática.",
  ],
  card: [
    "Probar tarjeta interactiva",
    "Cerrar vista interactiva",
    "Arrastra para balancear",
    "Cargando tarjeta…",
    "Este navegador no admite 3D.",
  ],
  capabilities: [
    [
      "Desarrollo de interfaces",
      "Interfaces web adaptables con React, Next.js y TypeScript. Estados claros y componentes fáciles de mantener.",
    ],
    [
      "Backend y datos",
      "API REST, autenticación y bases de datos relacionales. Separo la lógica de la aplicación del almacenamiento y los servicios externos.",
    ],
    [
      "Móvil y escritorio",
      "Aplicaciones en Flutter y programas de escritorio en Kotlin con almacenamiento local, sincronización e integración con la plataforma.",
    ],
    [
      "Automatización y herramientas",
      "Scripts en Python para tareas repetitivas, herramientas de red e investigación en seguridad.",
    ],
  ],
  categories: [
    [
      "Lenguajes",
      "Lenguajes para programar aplicaciones web, móviles, de escritorio y sistemas.",
    ],
    [
      "Frameworks y entornos",
      "Bases para mis interfaces y entornos de ejecución.",
    ],
    [
      "Datos y nube",
      "Bases de datos relacionales y documentales, servicios en la nube y procesamiento de datos.",
    ],
    [
      "Seguridad y scripts",
      "Herramientas de Python para redes, peticiones HTTP, análisis de datos, SSH y empaquetado.",
    ],
    [
      "Herramientas",
      "Mi entorno diario para control de versiones, desarrollo, API y contenedores.",
    ],
  ],
  copy: [
    "Copiar correo",
    "Copiar usuario de Discord",
    "Copiado",
    "Selecciona el texto para copiarlo",
  ],
  missing: ["No se encontró la página.", "Volver al portafolio"],
} satisfies Messages;
