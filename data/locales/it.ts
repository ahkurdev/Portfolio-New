import type { Messages } from "../languages";

export default {
  language: "Lingua",
  retry: "Cambio lingua non riuscito. Riprova.",
  skip: "Vai al contenuto",
  menu: "Menu",
  close: "Chiudi",
  nav: ["Home", "Progetti", "Profilo", "Tecnologie", "Contatti"],
  talk: "Parliamone",
  available: "Disponibile per nuovi progetti",
  role: "Sviluppatore full stack",
  location: "a Lampung, in Indonesia.",
  intro: "Creo applicazioni web, mobili e desktop.",
  viewWork: "Vedi i progetti",
  featured: "Progetti scelti",
  allRepos: "Tutti i repository",
  visit: "Visita il sito",
  repository: "Apri repository",
  village: {
    category: "Sito pubblico",
    detail:
      "Sul sito di Pekon Sinar Mulyo i residenti trovano notizie locali, informazioni amministrative, dati demografici e foto del villaggio.",
    note: "Alcune voci sono contrassegnate come esempi.",
  },
  hikalist: {
    category: "Desktop / Musica",
    summary: "Lettore per Windows con playlist offline",
    detail:
      "Ascolta musica con testi sincronizzati o scarica i brani. Hikalist salva le modifiche alle playlist in SQLite e le sincronizza tramite Supabase quando torni online.",
  },
  caloris: {
    category: "Mobile / Salute",
    summary: "Diario mobile di alimentazione e attività",
    detail:
      "Registra pasti, acqua, peso e attività in Flutter. Puoi correggere le stime ricavate dalle foto prima di salvarle. Quando sei offline, SQLite accoda le modifiche.",
  },
  taskflow: {
    category: "Web / Tempo reale",
    summary: "Lavagna Kanban in tempo reale con backend Go",
    detail:
      "Sposta le schede tra liste e osserva le modifiche su tutti i client aperti. L’API Go verifica chi possiede la lavagna e salva il nuovo ordine in una sola transazione.",
  },
  musicDiagram: [
    "Musica e testi",
    "Sincronizzazione playlist",
    "Architettura di Hikalist · README",
  ],
  foodDiagram: [
    "Interfaccia",
    "Archivio locale",
    "Cache e coda SQLite",
    "Sincronizzazione",
    "Flusso dati di Caloris · README",
  ],
  stats: [
    "aggiornato ogni ora",
    "istantanea",
    "Repository pubblici",
    "Follower GitHub",
    "Progetti scelti",
  ],
  about: "Chi sono",
  contact: "Contattami",
  skills: "Cosa faccio",
  stack: "Tecnologie",
  top: "Torna su",
  bio: [
    "Sono Ahmad, uno sviluppatore di Lampung. Studio ingegneria informatica all’IBI Darmajaya e realizzo software con Next.js, Flutter e Kotlin.",
    "Mi interessa come reagiscono le app quando cade la connessione. Hikalist sincronizza le playlist al ritorno della rete. Caloris consente di tenere un diario alimentare offline.",
    "Uso anche Rust e Blood e scrivo script Python per l’automazione e la ricerca sulla sicurezza.",
  ],
  card: [
    "Prova la carta interattiva",
    "Chiudi vista interattiva",
    "Trascina per farla oscillare",
    "Caricamento carta…",
    "3D non disponibile in questo browser.",
  ],
  capabilities: [
    [
      "Sviluppo di interfacce",
      "Interfacce web responsive con React, Next.js e TypeScript, stati chiari e componenti facili da mantenere.",
    ],
    [
      "Backend e dati",
      "API REST, autenticazione e dati relazionali. Tengo separate logica applicativa, archiviazione e servizi esterni.",
    ],
    [
      "Mobile e desktop",
      "App Flutter e programmi desktop in Kotlin con salvataggio locale, sincronizzazione e integrazione con la piattaforma.",
    ],
    [
      "Automazione e strumenti",
      "Script Python per operazioni ripetitive, strumenti di rete e ricerca sulla sicurezza.",
    ],
  ],
  categories: [
    [
      "Linguaggi",
      "Linguaggi per il web, i dispositivi mobili, il desktop e la programmazione di sistema.",
    ],
    [
      "Framework e runtime",
      "Gli elementi alla base delle interfacce e degli ambienti di esecuzione.",
    ],
    [
      "Dati e cloud",
      "Database relazionali e documentali, servizi cloud ed elaborazione dei dati.",
    ],
    [
      "Sicurezza e script",
      "Strumenti Python per reti, richieste HTTP, analisi, SSH e creazione di pacchetti.",
    ],
    [
      "Strumenti",
      "Strumenti quotidiani per versionamento, sviluppo, API e container.",
    ],
  ],
  copy: [
    "Copia email",
    "Copia nome Discord",
    "Copiato",
    "Seleziona il testo da copiare",
  ],
  missing: ["Pagina non trovata.", "Torna al portfolio"],
} satisfies Messages;
