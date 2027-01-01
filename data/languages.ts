export const languages = [
  { code: "en", name: "English", welcome: "Welcome" },
  { code: "id", name: "Bahasa Indonesia", welcome: "Selamat datang" },
  { code: "jv", name: "Basa Jawa", welcome: "Sugeng rawuh" },
  { code: "de", name: "Deutsch", welcome: "Willkommen" },
  { code: "es", name: "Español", welcome: "Bienvenido" },
  { code: "fr", name: "Français", welcome: "Bienvenue" },
  { code: "it", name: "Italiano", welcome: "Benvenuto" },
  { code: "nl", name: "Nederlands", welcome: "Welkom" },
  { code: "pl", name: "Polski", welcome: "Witaj" },
  { code: "pt", name: "Português", welcome: "Boas-vindas" },
  { code: "sv", name: "Svenska", welcome: "Välkommen" },
  { code: "vi", name: "Tiếng Việt", welcome: "Chào mừng" },
  { code: "tr", name: "Türkçe", welcome: "Hoş geldiniz" },
  { code: "ru", name: "Русский", welcome: "Добро пожаловать" },
  { code: "ar", name: "العربية", welcome: "أهلاً وسهلاً" },
  { code: "hi", name: "हिन्दी", welcome: "स्वागत है" },
  { code: "th", name: "ไทย", welcome: "ยินดีต้อนรับ" },
  { code: "zh", name: "简体中文", welcome: "欢迎" },
  { code: "ja", name: "日本語", welcome: "ようこそ" },
  { code: "ko", name: "한국어", welcome: "환영합니다" },
] as const;

export type Locale = (typeof languages)[number]["code"];
export function isLocale(value: string | null): value is Locale {
  return languages.some(({ code }) => code === value);
}

// Alternate writing systems, then finish with the two local greetings.
const order: Locale[] = [
  "en",
  "ja",
  "fr",
  "ar",
  "es",
  "ko",
  "it",
  "hi",
  "de",
  "zh",
  "pt",
  "th",
  "nl",
  "ru",
  "tr",
  "sv",
  "vi",
  "pl",
  "jv",
  "id",
];
const firstDuration = 460;
const stepDuration = 165;
export const greetings = order.map((code, index) => {
  const language = languages.find((item) => item.code === code)!;
  const start = index === 0 ? 0 : firstDuration + (index - 1) * stepDuration;
  const duration =
    index === 0
      ? firstDuration
      : index === order.length - 1
        ? 510
        : stepDuration;
  return { ...language, start, duration };
});
const last = greetings[greetings.length - 1];
export const welcomeDuration = last.start + last.duration;

type Pair = [title: string, description: string];
type ProjectCopy = { category: string; summary: string; detail: string };

export interface Messages {
  language: string;
  retry: string;
  skip: string;
  menu: string;
  close: string;
  nav: [
    home: string,
    work: string,
    about: string,
    stack: string,
    contact: string,
  ];
  talk: string;
  available: string;
  role: string;
  location: string;
  intro: string;
  viewWork: string;
  featured: string;
  allRepos: string;
  visit: string;
  repository: string;
  village: { category: string; detail: string; note: string };
  hikalist: ProjectCopy;
  caloris: ProjectCopy;
  taskflow: ProjectCopy;
  musicDiagram: [playback: string, sync: string, caption: string];
  foodDiagram: [
    ui: string,
    local: string,
    cache: string,
    sync: string,
    caption: string,
  ];
  stats: [
    hourly: string,
    snapshot: string,
    repos: string,
    followers: string,
    projects: string,
  ];
  about: string;
  bio: [study: string, offline: string, research: string];
  contact: string;
  card: [
    open: string,
    close: string,
    drag: string,
    loading: string,
    unavailable: string,
  ];
  skills: string;
  capabilities: [Pair, Pair, Pair, Pair];
  stack: string;
  categories: [Pair, Pair, Pair, Pair, Pair];
  copy: [email: string, discord: string, copied: string, error: string];
  top: string;
  missing: [message: string, back: string];
}
