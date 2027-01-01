import type { Messages } from "../languages";

export default {
  language: "Bahasa",
  retry: "Bahasa gagal diubah. Coba lagi.",
  skip: "Lewati ke konten",
  menu: "Menu",
  close: "Tutup",
  nav: ["Beranda", "Proyek", "Tentang", "Teknologi", "Kontak"],
  talk: "Mari ngobrol",
  available: "Terbuka untuk proyek baru",
  role: "Pengembang Full-Stack",
  location: "di Lampung, Indonesia.",
  intro: "Saya membuat aplikasi web, seluler, dan desktop.",
  viewWork: "Lihat proyek",
  featured: "Proyek pilihan",
  allRepos: "Semua repositori",
  visit: "Kunjungi situs",
  repository: "Lihat repositori",
  village: {
    category: "Situs publik",
    detail:
      "Warga Pekon Sinar Mulyo bisa membaca berita desa, mencari informasi pemerintahan dan data penduduk, serta melihat galeri foto.",
    note: "Beberapa entri di situs ditandai sebagai contoh.",
  },
  hikalist: {
    category: "Desktop / Musik",
    summary: "Pemutar musik Windows dengan daftar putar luring",
    detail:
      "Dengarkan musik dengan lirik yang mengikuti lagu atau unduh lagu untuk nanti. Hikalist menyimpan perubahan daftar putar di SQLite dan menyinkronkannya lewat Supabase saat koneksi kembali.",
  },
  caloris: {
    category: "Seluler / Kesehatan",
    summary: "Aplikasi pencatat makanan dan aktivitas",
    detail:
      "Catat makanan, air minum, berat badan, dan aktivitas di aplikasi Flutter ini. Perkiraan dari foto makanan bisa dikoreksi sebelum disimpan. Saat luring, SQLite mengantrekan perubahan di perangkat.",
  },
  taskflow: {
    category: "Web / Waktu nyata",
    summary: "Papan Kanban dengan pembaruan langsung dan backend Go",
    detail:
      "Saat kartu dipindah ke daftar lain, perubahannya langsung terlihat di perangkat lain. API Go memeriksa kepemilikan papan dan menyimpan urutan kartu dalam satu transaksi.",
  },
  musicDiagram: [
    "Musik dan lirik",
    "Sinkronisasi daftar putar",
    "Arsitektur Hikalist · README proyek",
  ],
  foodDiagram: [
    "Antarmuka",
    "Penyimpanan lokal",
    "Cache dan antrean SQLite",
    "Sinkronisasi",
    "Alur data Caloris · README proyek",
  ],
  stats: [
    "diperbarui tiap jam",
    "rekaman data",
    "Repositori publik",
    "Pengikut GitHub",
    "Proyek pilihan",
  ],
  about: "Tentang saya",
  contact: "Hubungi saya",
  skills: "Keahlian saya",
  stack: "Teknologi",
  top: "Ke atas",
  bio: [
    "Saya Ahmad, pengembang asal Lampung. Saya kuliah di jurusan Teknik Informatika IBI Darmajaya dan membuat aplikasi dengan Next.js, Flutter, dan Kotlin.",
    "Saya tertarik dengan cara aplikasi bekerja saat koneksi terputus. Di Hikalist, daftar putar tersinkronisasi saat jaringan kembali. Di Caloris, kamu tetap bisa mencatat makanan tanpa internet.",
    "Saya juga menggunakan Rust dan Blood, serta menulis skrip Python untuk otomatisasi dan riset keamanan.",
  ],
  card: [
    "Coba kartu interaktif",
    "Tutup tampilan interaktif",
    "Tarik untuk mengayun",
    "Memuat kartu interaktif…",
    "Browser ini tidak mendukung 3D.",
  ],
  capabilities: [
    [
      "Pengembangan antarmuka",
      "Saya membangun antarmuka web responsif dengan React, Next.js, dan TypeScript. Setiap komponen mudah dirawat dan memberikan respons yang jelas.",
    ],
    [
      "Backend dan data",
      "Saya membuat API REST, autentikasi, dan basis data relasional. Logika aplikasi, penyimpanan, dan layanan eksternal saya pisahkan.",
    ],
    [
      "Seluler dan desktop",
      "Saya membuat aplikasi Flutter dan perangkat lunak desktop Kotlin dengan penyimpanan lokal, sinkronisasi, dan integrasi platform.",
    ],
    [
      "Otomatisasi dan alat bantu",
      "Saya menulis skrip Python untuk pekerjaan berulang, alat jaringan, dan riset keamanan.",
    ],
  ],
  categories: [
    [
      "Bahasa pemrograman",
      "Bahasa yang saya gunakan untuk pemrograman web, seluler, desktop, dan sistem.",
    ],
    [
      "Framework dan runtime",
      "Fondasi antarmuka dan lingkungan untuk menjalankan aplikasi saya.",
    ],
    [
      "Data dan cloud",
      "Basis data relasional dan dokumen, layanan cloud, serta pengolahan data.",
    ],
    [
      "Keamanan dan skrip",
      "Alat Python untuk jaringan, permintaan HTTP, penguraian data, SSH, dan pengemasan aplikasi.",
    ],
    [
      "Peralatan",
      "Alat harian untuk kontrol versi, pengembangan, API, dan kontainer.",
    ],
  ],
  copy: [
    "Salin email",
    "Salin nama pengguna Discord",
    "Tersalin",
    "Pilih teks untuk menyalin",
  ],
  missing: ["Halaman ini tidak ditemukan.", "Kembali ke portofolio"],
} satisfies Messages;
