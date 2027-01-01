import type { Messages } from "../languages";

export default {
  language: "Dil",
  retry: "Dil değiştirilemedi. Yeniden deneyin.",
  skip: "İçeriğe geç",
  menu: "Menü",
  close: "Kapat",
  nav: ["Ana sayfa", "Projeler", "Hakkımda", "Teknoloji", "İletişim"],
  talk: "Konuşalım",
  available: "Yeni projelere açığım",
  role: "Full stack geliştirici",
  location: "olarak Endonezya’nın Lampung bölgesinde çalışıyorum.",
  intro: "Web, mobil ve masaüstü uygulamaları geliştiriyorum.",
  viewWork: "Projelerim",
  featured: "Seçili projeler",
  allRepos: "Tüm depolar",
  visit: "Siteyi ziyaret et",
  repository: "Depoyu görüntüle",
  village: {
    category: "Kamu sitesi",
    detail:
      "Pekon Sinar Mulyo sakinleri köyün haberlerine, idari bilgilere, nüfus verilerine ve fotoğraflara buradan ulaşabilir.",
    note: "Bazı içerikler örnek olarak işaretlenmiştir.",
  },
  hikalist: {
    category: "Masaüstü / Müzik",
    summary: "Çevrimdışı listeleri destekleyen Windows müzik çalar",
    detail:
      "Şarkıları eş zamanlı sözlerle dinleyin veya indirin. Hikalist liste değişikliklerini SQLite’a kaydeder ve bağlantı döndüğünde Supabase üzerinden eşitler.",
  },
  caloris: {
    category: "Mobil / Sağlık",
    summary: "Mobil beslenme ve aktivite günlüğü",
    detail:
      "Flutter uygulamasında öğün, su, kilo ve aktivite kaydı tutun. Fotoğraflardan yapılan tahminleri kaydetmeden önce düzeltebilirsiniz. Çevrimdışıyken değişiklikler SQLite’ta sıraya alınır.",
  },
  taskflow: {
    category: "Web / Gerçek zamanlı",
    summary: "Go altyapılı gerçek zamanlı Kanban panosu",
    detail:
      "Kartları listeler arasında sürüklediğinizde tüm açık istemciler güncellenir. Go API’si pano sahibini doğrular ve yeni sıralamayı tek işlemde kaydeder.",
  },
  musicDiagram: [
    "Oynatma ve sözler",
    "Liste eşitleme",
    "Hikalist mimarisi · README",
  ],
  foodDiagram: [
    "Arayüz",
    "Yerel depolama",
    "SQLite önbelleği ve kuyruğu",
    "Eşitleme",
    "Caloris veri akışı · README",
  ],
  stats: [
    "her saat güncellenir",
    "anlık görüntü",
    "Herkese açık depolar",
    "GitHub takipçileri",
    "Seçili projeler",
  ],
  about: "Hakkımda",
  contact: "İletişime geç",
  skills: "Neler yapıyorum",
  stack: "Teknolojiler",
  top: "Başa dön",
  bio: [
    "Ben Ahmad, Lampunglu bir geliştiriciyim. IBI Darmajaya’da bilişim mühendisliği okuyorum. Next.js, Flutter ve Kotlin ile yazılım geliştiriyorum.",
    "Bağlantı kesildiğinde uygulamaların nasıl çalıştığı ilgimi çekiyor. Hikalist ağ geri geldiğinde listeleri eşitliyor. Caloris’te internet olmadan beslenme günlüğü tutulabiliyor.",
    "Rust ve Blood da kullanıyorum. Otomasyon ve güvenlik araştırmaları için Python betikleri yazıyorum.",
  ],
  card: [
    "Etkileşimli kartı dene",
    "Etkileşimli görünümü kapat",
    "Sallamak için sürükle",
    "Kart yükleniyor…",
    "Bu tarayıcıda 3D kullanılamıyor.",
  ],
  capabilities: [
    [
      "Arayüz geliştirme",
      "React, Next.js ve TypeScript ile duyarlı web arayüzleri, anlaşılır etkileşimler ve bakımı kolay bileşenler.",
    ],
    [
      "Sunucu ve veri",
      "REST API’leri, kimlik doğrulama ve ilişkisel veriler. Uygulama mantığını, depolamayı ve dış hizmetleri birbirinden ayırıyorum.",
    ],
    [
      "Mobil ve masaüstü",
      "Yerel depolama, eşitleme ve platform entegrasyonu sunan Flutter uygulamaları ve Kotlin masaüstü yazılımları.",
    ],
    [
      "Otomasyon ve araçlar",
      "Tekrarlanan görevler, ağ araçları ve güvenlik araştırmaları için Python betikleri.",
    ],
  ],
  categories: [
    [
      "Diller",
      "Web, mobil, masaüstü ve sistem programlamada kullandığım diller.",
    ],
    [
      "Çatılar ve çalışma ortamları",
      "Arayüzlerimin ve uygulama çalışma ortamlarının temel bileşenleri.",
    ],
    [
      "Veri ve bulut",
      "İlişkisel ve belge tabanlı veritabanları, bulut hizmetleri ve veri işleme.",
    ],
    [
      "Güvenlik ve betikler",
      "Ağ, HTTP istekleri, ayrıştırma, SSH ve paketleme için Python araçları.",
    ],
    [
      "Araçlar",
      "Sürüm kontrolü, geliştirme, API ve konteynerler için günlük araçlarım.",
    ],
  ],
  copy: [
    "E-postayı kopyala",
    "Discord adını kopyala",
    "Kopyalandı",
    "Kopyalamak için metni seçin",
  ],
  missing: ["Sayfa bulunamadı.", "Portföye dön"],
} satisfies Messages;
