import type { Messages } from "../languages";

export default {
  language: "Basa",
  retry: "Basane durung bisa diganti. Coba maneh.",
  skip: "Langsung menyang isi",
  menu: "Menu",
  close: "Tutup",
  nav: ["Ngarep", "Proyek", "Profil", "Teknologi", "Kontak"],
  talk: "Ayo rembugan",
  available: "Siyap nampa proyek anyar",
  role: "Pangembang Full-Stack",
  location: "saka Lampung, Indonesia.",
  intro: "Aku nggawe aplikasi web, seluler, lan desktop.",
  viewWork: "Deleng proyek",
  featured: "Proyek pilihan",
  allRepos: "Kabeh repositori",
  visit: "Bukak situs",
  repository: "Deleng repositori",
  village: {
    category: "Situs kanggo umum",
    detail:
      "Warga Pekon Sinar Mulyo bisa maca kabar desa, golek informasi pamrentahan lan data pendhudhuk, uga ndeleng foto kegiatan desa.",
    note: "Sawetara isine diwenehi tandha minangka tuladha.",
  },
  hikalist: {
    category: "Desktop / Musik",
    summary: "Pamuter musik Windows kanthi dhaptar lagu luring",
    detail:
      "Rungokna musik karo lirik sing melu iramane utawa undhuh lagu kanggo mengko. Hikalist nyimpen owah-owahan ing SQLite lan nyelarasake liwat Supabase nalika jaringan nyambung maneh.",
  },
  caloris: {
    category: "Seluler / Kesehatan",
    summary: "Cathetan panganan lan kegiatan ing HP",
    detail:
      "Aplikasi Flutter iki kanggo nyathet panganan, banyu sing diombe, bobot awak, lan kegiatan. Taksiran saka foto panganan bisa dibenerake sadurunge disimpen. Nalika luring, SQLite nyimpen antrean owah-owahan.",
  },
  taskflow: {
    category: "Web / Wektu nyata",
    summary: "Papan Kanban wektu nyata nganggo backend Go",
    detail:
      "Seret kertu menyang dhaptar liya lan owah-owahane langsung katon ing piranti liyane. API Go mriksa sing duwe papan lan nyimpen urutan kertu ing siji transaksi.",
  },
  musicDiagram: [
    "Musik lan lirik",
    "Nyelarasake dhaptar lagu",
    "Arsitektur Hikalist · README proyek",
  ],
  foodDiagram: [
    "Antarmuka",
    "Panyimpenan lokal",
    "Cache lan antrean SQLite",
    "Sinkronisasi",
    "Alur data Caloris · README proyek",
  ],
  stats: [
    "dianyari saben jam",
    "salinan data",
    "Repositori umum",
    "Pangikut GitHub",
    "Proyek pilihan",
  ],
  about: "Bab aku",
  contact: "Hubungi aku",
  skills: "Sing takgarap",
  stack: "Teknologi",
  top: "Munggah",
  bio: [
    "Aku Ahmad, pangembang saka Lampung. Aku kuliah Teknik Informatika ing IBI Darmajaya lan nggawe aplikasi nganggo Next.js, Flutter, lan Kotlin.",
    "Aku seneng nyinaoni carane aplikasi tetep bisa dienggo nalika internet pedhot. Hikalist nyelarasake dhaptar lagu nalika nyambung maneh. Ing Caloris, panganan isih bisa dicathet tanpa internet.",
    "Aku uga nggunakake Rust lan Blood, sarta nulis skrip Python kanggo otomatisasi lan riset keamanan.",
  ],
  card: [
    "Coba kertu interaktif",
    "Tutup tampilan interaktif",
    "Seret supaya ngayun",
    "Nyiyapake kertu…",
    "Browser iki ora ndhukung 3D.",
  ],
  capabilities: [
    [
      "Pangembangan antarmuka",
      "Aku nggawe antarmuka web responsif nganggo React, Next.js, lan TypeScript. Saben komponen cetha tanggapane lan gampang dirumat.",
    ],
    [
      "Backend lan data",
      "API REST, autentikasi, lan basis data relasional. Logika aplikasi, panyimpenan, lan layanan njaba dipisah.",
    ],
    [
      "Seluler lan desktop",
      "Aplikasi Flutter lan piranti lunak desktop Kotlin kanthi panyimpenan lokal, sinkronisasi, lan integrasi platform.",
    ],
    [
      "Otomatisasi lan piranti",
      "Skrip Python kanggo gaweyan sing bola-bali, piranti jaringan, lan riset keamanan.",
    ],
  ],
  categories: [
    [
      "Basa pamrograman",
      "Basa sing takanggo kanggo nggawe aplikasi web, seluler, desktop, lan sistem.",
    ],
    [
      "Framework lan runtime",
      "Piranti kanggo nggawe antarmuka lan nglakokake aplikasi.",
    ],
    [
      "Data lan cloud",
      "Basis data relasional lan dokumen, layanan cloud, lan pangolahan data.",
    ],
    [
      "Keamanan lan skrip",
      "Piranti Python kanggo jaringan, panjaluk HTTP, panguraian data, SSH, lan pamaketan.",
    ],
    [
      "Piranti",
      "Piranti saben dina kanggo kontrol versi, pangembangan, API, lan kontainer.",
    ],
  ],
  copy: [
    "Salin email",
    "Salin jeneng pangguna Discord",
    "Wis disalin",
    "Pilih teks sing arep disalin",
  ],
  missing: ["Kaca iki ora ditemokake.", "Bali menyang portofolio"],
} satisfies Messages;
