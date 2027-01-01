export const profile = {
  name: "Ahmad Kurniawan",
  role: "Full-Stack Developer",
  location: "Lampung, Indonesia",
  education: "Informatics Engineering at IBI Darmajaya",
  github: "ahkurdev",
  githubUrl: "https://github.com/ahkurdev",
  email: "ah.kurniawan27@gmail.com",
  discord: "allan4u",
  instagram: "hmd.alnk",
  instagramUrl: "https://www.instagram.com/hmd.alnk/",
  linkedin: "https://www.linkedin.com/in/ahmad-kurniawan-0a6b42347/",
} as const;

export const socials = [
  { name: "GitHub", label: profile.github, href: profile.githubUrl },
  {
    name: "Instagram",
    label: profile.instagram,
    href: profile.instagramUrl,
  },
  { name: "LinkedIn", label: "Ahmad Kurniawan", href: profile.linkedin },
] as const;

export interface Project {
  id: string;
  title: string;
  category: string;
  summary: string;
  detail: string;
  technologies: string[];
  href: string;
  linkLabel: string;
  note?: string;
}

export const projects: Project[] = [
  {
    id: "01",
    title: "Pekon Sinar Mulyo",
    category: "Public website",
    summary: "Village information website",
    detail:
      "A village website where residents can find local news, government information, population data, and photos from Pekon Sinar Mulyo.",
    technologies: ["Village profile", "Public information", "Content platform"],
    href: "https://sinarmulyo.com",
    linkLabel: "Visit live site",
    note: "The site labels some entries as sample content.",
  },
  {
    id: "02",
    title: "Hikalist",
    category: "Desktop / Music",
    summary: "Windows music player with offline playlists",
    detail:
      "Stream music with synced lyrics or download tracks for later. Hikalist saves playlist edits in SQLite and syncs them through Supabase when you reconnect.",
    technologies: ["Kotlin", "Compose Desktop", "SQLite", "Supabase", "FFmpeg"],
    href: "https://github.com/ahkurdev/Hikalist",
    linkLabel: "View repository",
  },
  {
    id: "03",
    title: "Caloris",
    category: "Mobile / Health tracking",
    summary: "Food and activity tracker for mobile",
    detail:
      "Log meals, water, weight, and activity in Flutter. You can correct estimates from food photos before saving. A local SQLite outbox queues edits while you’re offline.",
    technologies: ["Flutter", "Riverpod", "Supabase", "PostgreSQL", "SQLite"],
    href: "https://github.com/ahkurdev/Calories",
    linkLabel: "View repository",
  },
  {
    id: "04",
    title: "TaskFlow",
    category: "Web / Real-time systems",
    summary: "Real-time Kanban board with a Go backend",
    detail:
      "Drag cards between lists and see the change across open clients. The Go API checks board ownership and saves reordered cards in a single transaction.",
    technologies: ["Go", "React", "TypeScript", "PostgreSQL", "WebSocket"],
    href: "https://github.com/ahkurdev/TaskFlow",
    linkLabel: "View repository",
  },
];

export const stack = [
  {
    category: "Languages",
    items: [
      "JavaScript",
      "TypeScript",
      "Rust",
      "Blood",
      "Kotlin",
      "Python",
      "Java",
      "C",
      "C++",
      "Lua",
      "Dart",
    ],
  },
  {
    category: "Frameworks & Runtime",
    items: [
      "React",
      "Next.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
      "Vite",
      "PHP",
      "REST API",
      "Node.js",
      "Flutter",
    ],
  },
  {
    category: "Data & Cloud",
    items: [
      "MySQL",
      "MariaDB",
      "MongoDB",
      "PostgreSQL",
      "Supabase",
      "Firebase",
      "Pandas",
    ],
  },
  {
    category: "Security & Scripting",
    items: ["Scapy", "Requests", "BeautifulSoup", "Paramiko", "PyInstaller"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "GitLab", "VS Code", "Postman", "Linux", "Docker"],
  },
];
export const capabilities = [
  {
    title: "Interface engineering",
    description:
      "Responsive web interfaces built with React, Next.js, and TypeScript. Clear interaction states and maintainable components.",
  },
  {
    title: "Backend & data",
    description:
      "REST APIs, authentication, and relational data. Boundaries between application logic, storage, and external services.",
  },
  {
    title: "Mobile & desktop",
    description:
      "Flutter applications and Kotlin desktop software, with local persistence, synchronization, and platform integration.",
  },
  {
    title: "Automation & tooling",
    description:
      "Python scripts for repeatable tasks, network tooling, and security research workflows.",
  },
];
