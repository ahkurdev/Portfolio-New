export const profile = {
  name: "Ahmad Kurniawan",
  role: "Full-Stack Developer",
  location: "Lampung, Indonesia",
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

export const projects = [
  {
    id: "01",
    title: "Pekon Sinar Mulyo",
    href: "https://sinarmulyo.com",
  },
  {
    id: "02",
    title: "Hikalist",
    key: "hikalist",
    technologies: ["Kotlin", "Compose Desktop", "SQLite", "Supabase", "FFmpeg"],
    href: "https://github.com/ahkurdev/Hikalist",
  },
  {
    id: "03",
    title: "Caloris",
    key: "caloris",
    technologies: ["Flutter", "Riverpod", "Supabase", "PostgreSQL", "SQLite"],
    href: "https://github.com/ahkurdev/Calories",
  },
  {
    id: "04",
    title: "TaskFlow",
    key: "taskflow",
    technologies: ["Go", "React", "TypeScript", "PostgreSQL", "WebSocket"],
    href: "https://github.com/ahkurdev/TaskFlow",
  },
] as const;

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
