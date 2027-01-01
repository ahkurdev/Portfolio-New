import type { Messages } from "../languages";

export default {
  language: "Language",
  retry: "Couldn’t change language. Please try again.",
  skip: "Skip to content",
  menu: "Menu",
  close: "Close",
  nav: ["Home", "Work", "About", "Stack", "Contact"],
  talk: "Let’s talk",
  available: "Available for projects",
  role: "Full-Stack Developer",
  location: "based in Lampung, Indonesia.",
  intro: "I build apps for the web, mobile, and desktop.",
  viewWork: "View my work",
  featured: "Selected work",
  allRepos: "All repositories",
  visit: "Visit live site",
  repository: "View repository",
  village: {
    category: "Public website",
    detail:
      "A village website where residents can find local news, government information, population data, and photos from Pekon Sinar Mulyo.",
    note: "The site labels some entries as sample content.",
  },
  hikalist: {
    category: "Desktop / Music",
    summary: "Windows music player with offline playlists",
    detail:
      "Stream music with synced lyrics or download tracks for later. Hikalist saves playlist edits in SQLite and syncs them through Supabase when you reconnect.",
  },
  caloris: {
    category: "Mobile / Health tracking",
    summary: "Food and activity tracker for mobile",
    detail:
      "Log meals, water, weight, and activity in Flutter. You can correct estimates from food photos before saving. A local SQLite outbox queues edits while you’re offline.",
  },
  taskflow: {
    category: "Web / Real-time systems",
    summary: "Real-time Kanban board with a Go backend",
    detail:
      "Drag cards between lists and see the change across open clients. The Go API checks board ownership and saves reordered cards in a single transaction.",
  },
  musicDiagram: [
    "Playback + lyrics",
    "Playlist sync",
    "Hikalist architecture · Project README",
  ],
  foodDiagram: [
    "Interface",
    "Local persistence",
    "SQLite cache + outbox",
    "Synchronization",
    "Caloris data flow · Project README",
  ],
  stats: [
    "refreshed hourly",
    "snapshot",
    "Public repositories",
    "GitHub followers",
    "Selected projects",
  ],
  about: "About me",
  contact: "Get in touch",
  skills: "What I do",
  stack: "Tech stack",
  top: "Back to top",
  bio: [
    "I’m Ahmad, a developer from Lampung. I study Informatics Engineering at IBI Darmajaya and build software with Next.js, Flutter, and Kotlin.",
    "I’m especially interested in what happens when a connection drops. In Hikalist, playlists sync when the network comes back. In Caloris, you can keep a food diary offline.",
    "I also work with Rust and Blood, and write Python scripts for automation and security research.",
  ],
  card: [
    "Try interactive card",
    "Close interactive view",
    "Drag to swing",
    "Loading interactive card…",
    "3D is unavailable in this browser.",
  ],
  capabilities: [
    [
      "Interface engineering",
      "Responsive web interfaces built with React, Next.js, and TypeScript. Clear interaction states and maintainable components.",
    ],
    [
      "Backend & data",
      "REST APIs, authentication, and relational data. Boundaries between application logic, storage, and external services.",
    ],
    [
      "Mobile & desktop",
      "Flutter applications and Kotlin desktop software, with local persistence, synchronization, and platform integration.",
    ],
    [
      "Automation & tooling",
      "Python scripts for repeatable tasks, network tooling, and security research workflows.",
    ],
  ],
  categories: [
    [
      "Languages",
      "Languages I use for web, mobile, desktop, and systems programming.",
    ],
    [
      "Frameworks & Runtime",
      "The building blocks behind my interfaces and application runtime.",
    ],
    [
      "Data & Cloud",
      "Relational and document databases, cloud services, and data processing.",
    ],
    [
      "Security & Scripting",
      "Python tools for network work, HTTP requests, parsing, SSH, and packaging.",
    ],
    [
      "Tools",
      "My everyday workspace for version control, development, APIs, and containers.",
    ],
  ],
  copy: [
    "Copy email",
    "Copy Discord username",
    "Copied",
    "Select text to copy",
  ],
  missing: ["This page isn’t here.", "Return to the portfolio"],
} satisfies Messages;
