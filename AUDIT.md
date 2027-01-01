# Verification record

## Audit UI portofolio, 1 Januari 2027

**Nilai awal 5/10. Nilai revisi 8/10.** Penilaian desain ini menggunakan lima aspek berbobot sama. Penilaian pemilik untuk tampilan awal adalah 2/10. Skor di bawah merupakan pertimbangan desain berdasarkan hasil render, bukan hasil Lighthouse atau riset pengguna.

| Aspek | Awal | Revisi | Perubahan yang terlihat |
| --- | ---: | ---: | --- |
| Hierarki dan identitas | 5 | 9 | Nama, profesi dan tombol proyek mendapat prioritas. Potret asli dipisahkan dari latar dengan cahaya perak. |
| Keterbacaan | 4 | 8 | Label kecil dan pengulangan platform dihapus. Deskripsi utama berukuran 16 px pada lebar 390 px. |
| Penyajian karya | 5 | 7 | Situs desa memakai tangkapan layar asli. Tiga proyek lain bisa dibuka per baris dan punya tautan langsung. |
| Tata letak responsif | 5 | 8 | Potret, nama, dan dua tindakan utama muat dalam layar 390 × 844. Tersedia komposisi khusus untuk lanskap pendek. |
| Navigasi dan interaksi | 6 | 8 | Menu dapat ditutup dengan Escape atau klik luar. Kartu 3D pulih ke kartu statis jika WebGL gagal. |

### Temuan utama

1. **Profil berulang.** Versi awal mengulang web, mobile dan desktop dalam animasi, paragraf, serta baris bawah. Revisi menyatukannya dalam satu perkenalan dan memindahkan status ketersediaan ke dekat nama.
2. **Karya terlambat muncul.** Pada lebar 390 px, posisi awal bagian Work berubah dari 1.152 ke 804 px. Pada lebar 1.440 px, posisinya berubah dari 1.018 ke 908 px. Angka ini mengukur posisi bagian dari atas dokumen. Tombol utama langsung menuju Work.
3. **Terlalu banyak gulir.** Pada lebar 390 px, tinggi halaman awal sekitar 8.580 px dan revisi 5.315 px dengan detail proyek tertutup. Tiga baris proyek memakai elemen HTML bawaan sehingga bisa dibaca dengan keyboard dan tanpa JavaScript.
4. **Kartu interaktif.** Kartu WebGL sebelumnya hanya menampilkan foto. Versi baru memakai desain yang sama dengan kartu statis, lengkap dengan nama dan jabatan. Pada lebar 1.280 px, ukuran kartu 3D saat diam bertambah dari sekitar 148 × 207 menjadi 246 × 344 piksel CSS. Kartu statis tetap terlihat saat memuat dan tersedia saat konteks WebGL hilang.
5. **Teknologi terkini.** Rust dan Blood tercantum dalam profil, baris teknologi dan Languages. Total 41 entri unik terbagi menjadi 11 bahasa, 11 framework dan runtime, 7 data dan cloud, 5 keamanan dan skrip, serta 7 alat. Nama Blood merujuk ke [Blood dari Anomaly](https://blood-lang.org/). Ikon tetesan berasal dari Lucide.
6. **Animasi otomatis.** Uji Chromium dengan `prefers-reduced-motion: reduce` pada 390 × 844, 1.280 × 677 dan 1.440 × 900 menunjukkan perubahan posisi keempat titik orbit dan baris logo di antara dua pengukuran. Animasi nama dan denyut indikator juga aktif. Pengujian memakai emulasi browser tanpa mengubah pengaturan komputer.

### Pemeriksaan Anti-Slop

| Pemeriksaan | Hasil | Bukti |
| --- | --- | --- |
| R-02, R-15, R-16 | PASS | Tombol View my work membawa pengunjung ke proyek. Judul dan ringkasan menjelaskan produk serta fungsi konkretnya. |
| R-03 | PASS | Lebar dokumen sama dengan lebar layar pada 19 ukuran. Tautan, tombol dan ringkasan yang terlihat berukuran minimal 44 × 44 px. |
| R-17, R-18, R-36, R-38 | PASS | Statistik dari GitHub memiliki cadangan bertanggal. Jumlah proyek dihitung dari data. Tidak ada testimoni atau angka penggunaan rekaan. |
| R-23, R-37 | PASS | Arah visual mengikuti DESIGN.md dan foto lokal. Tiga prototipe dibandingkan sebagai referensi. Perubahan ada di aplikasi Next.js. |
| R-24, R-26 | PASS | Lima tujuan navigasi dan semua tautan internal tersedia. Buka dan tutup tiga detail proyek, pilih lima kategori, kembali ke atas serta salin kontak berhasil dalam uji Chromium. |
| R-25 | PASS pada sampel | axe menandai kontras latar kompleks untuk ditinjau manual. Perbandingan warna teks dengan piksel latar saat teks disembunyikan memberi rasio terendah 7,57 banding 1 pada sampel 390 dan 1.440 px. |
| R-27 | PASS | Jalur izin salin ditolak menampilkan Select text to copy. Hilangnya konteks WebGL mengembalikan kartu statis dan pesan. |
| R-28, R-34 | Tidak berlaku | Halaman tidak memiliki FAQ atau pemilih tema. |
| R-32 | PASS | Tab menuju tautan lewati konten. Escape mengembalikan fokus ke tombol menu. Enter dan spasi membuka serta menutup detail. |
| R-33, R-35 | PASS | Perubahan langsung pada komponen dan CSS. Build produksi, ESLint, TypeScript, tiga pengujian GitHub dan git diff --check lulus. |
| R-39 | Sebagian | Satu h1 dengan nama yang benar. Tidak ada temuan otomatis axe pada empat keadaan yang diperiksa. Sesuai permintaan pemilik, orbit, indikator ketersediaan dan baris logo tetap bergerak saat sistem meminta pengurangan gerak. Halaman belum menyediakan tombol jeda. |
| R-40 | PASS | Foto utama memiliki dimensi, loading eager dan fetch priority high. Paket 3D dimuat setelah tombol dipilih. |
| R-01, R-04, R-06, R-07, R-08, R-09, R-10, R-12, R-13, R-14, R-19, R-22 | PASS pada tinjauan visual | Cahaya membingkai wajah, hijau menandai ketersediaan, panah menunjukkan arah tautan, dan penanda plus membuka detail. Efek transparan dibatasi pada header. |
| R-05, R-11, R-20, R-21, R-29, R-30, R-31 | PASS pada tinjauan visual | Ritme berganti dari potret ke proyek utama, daftar detail, profil dan kontak. Bentuk bulat menandai tindakan. Alasan pemilihan gaya tercatat di DESIGN.md. |

### Cakupan dan batas

- Build produksi lokal diuji di Chromium pada lebar 320, 360, 375, 390, 412, 430, 667, 720, 759, 760, 768, 820, 935, 1024, 1050, 1280, 1366, 1440 dan 1920 px.
- axe-core 4.13.0 memeriksa desktop 1440 px dan ponsel 390 px saat awal dan saat detail terbuka. Menu ponsel juga dibuka. Hasil setiap pemeriksaan mencakup 26 aturan lulus dan 0 pelanggaran otomatis. Ini belum membuktikan kepatuhan WCAG menyeluruh.
- Tujuan tautan keluar dan email diperiksa dengan mencegat klik. Ketersediaan situs pihak ketiga tidak diuji kembali. Clipboard disimulasikan agar isi clipboard pemilik tetap aman.
- Kartu 3D tampil, bisa diseret dan pulih setelah simulasi kehilangan konteks. Pustaka 3D masih mengeluarkan peringatan API usang. Pengujian perangkat fisik, Safari, Firefox dan pembaca layar belum dilakukan.
- Di Chromium pada 1.280 × 720, kursor yang bergerak ke kanan menggeser foto sekitar 8 px dan kedua bagian orbit sekitar 15 px. Ketiganya kembali ke posisi awal saat kursor meninggalkan bagian perkenalan. Tautan View my work tetap dapat diklik.
- Tampilan sempit dengan mouse tetap mendukung kartu 3D. Tarik, lepas, Escape dan pemulihan WebGL diuji pada lebar 760 px. Simulasi sentuhan pada lebar 320, 390, 667, 768 dan 1.049 px tetap menggulir halaman tanpa memindahkan foto.
- Keterbatasan terbesar masih pada bukti visual. Hikalist dan Caloris menggunakan diagram. TaskFlow menggunakan teks. Tangkapan layar nyata dari ketiganya akan memberi pengunjung lebih banyak bahan untuk menilai hasil kerja.

## Historical revision, September 14, 2026

- Build: PASS, Next.js compiled and generated seven static routes.
- ESLint: PASS.
- Strict TypeScript: PASS.
- GitHub fallback tests: three passing tests covering success, malformed responses, rate limiting, invalid counts and offline behavior.
- Content: 39 technologies transcribed from the owner's screenshot, across five categories.
- Motion source check: automatic full-motion default, persisted explicit pause, shared preference used by GSAP and Motion; no OS reduced-motion CSS block cancels the logo rail. Hover no longer pauses the logo rail. Duplicate loop groups cover wide displays.
- Navigation: Home, Work, About, Stack, Contact; each target exists in page composition.

Current browser verification is unavailable: the Codex browser kernel fails before startup with `helper_sandbox_lock_failed` / `SetNamedSecurityInfoW` error 5. The latest selector, motion override, and header changes have therefore been build-checked but not visually rechecked in this environment. No Lighthouse score is claimed.

## Earlier production browser checks, September 13

These results apply to the previous visual revision, not a full regression test of the September 14 changes.

- Widths 375, 390, 430, 768, 1024, 1280, 1440, 1920: document scroll width matched available client width, no horizontal overflow.
- Mobile menu opened; Escape closed it and returned focus to Menu. Contact anchor closed the menu.
- Email and Discord copy controls returned Copied feedback.
- One h1; all internal anchor targets existed; all three content images loaded.
- Production console: no errors or warnings during the tested static/reduced-motion path.
- Home, robots, sitemap, Open Graph image and Lanyard asset URLs returned 200; unknown page returned 404.
- Sinar Mulyo, GitHub profile, Hikalist, Calories, TaskFlow and Instagram returned 200. LinkedIn returned 999 (automated access restriction), so its live destination remains unverified.
- Isolated optional 3D smoke check produced a blank canvas and dependency warnings. Interactive rendering/dragging is not signed off; the static identity card remains the reliable fallback.

## Design review

The supplied portraits, real village capture, labelled architecture diagrams, sourced GitHub counts and owner-specified technology list avoid invented evidence. DESIGN.md records the palette, typography, hierarchy and white-light treatment. The current changes require a fresh visual and keyboard pass once browser tooling is available; this record does not claim a complete accessibility or anti-slop delivery gate.
