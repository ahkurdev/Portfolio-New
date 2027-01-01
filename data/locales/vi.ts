import type { Messages } from "../languages";

export default {
  language: "Ngôn ngữ",
  retry: "Không thể đổi ngôn ngữ. Vui lòng thử lại.",
  skip: "Đến nội dung",
  menu: "Menu",
  close: "Đóng",
  nav: ["Trang chủ", "Dự án", "Giới thiệu", "Công nghệ", "Liên hệ"],
  talk: "Trò chuyện",
  available: "Sẵn sàng nhận dự án mới",
  role: "Lập trình viên full-stack",
  location: "tại Lampung, Indonesia.",
  intro: "Tôi xây dựng ứng dụng web, di động và máy tính.",
  viewWork: "Xem dự án",
  featured: "Dự án tiêu biểu",
  allRepos: "Tất cả kho mã",
  visit: "Truy cập trang",
  repository: "Xem kho mã",
  village: {
    category: "Trang thông tin công cộng",
    detail:
      "Người dân Pekon Sinar Mulyo có thể xem tin tức địa phương, thông tin chính quyền, số liệu dân số và hình ảnh của làng.",
    note: "Một số mục được đánh dấu là nội dung mẫu.",
  },
  hikalist: {
    category: "Máy tính / Âm nhạc",
    summary: "Trình phát nhạc Windows có danh sách ngoại tuyến",
    detail:
      "Nghe nhạc với lời bài hát đồng bộ hoặc tải về để nghe sau. Hikalist lưu thay đổi vào SQLite và đồng bộ danh sách qua Supabase khi có mạng trở lại.",
  },
  caloris: {
    category: "Di động / Sức khỏe",
    summary: "Theo dõi ăn uống và vận động trên điện thoại",
    detail:
      "Ghi lại bữa ăn, nước uống, cân nặng và hoạt động trong ứng dụng Flutter. Bạn có thể sửa ước tính từ ảnh món ăn trước khi lưu. SQLite xếp hàng các thay đổi khi mất mạng.",
  },
  taskflow: {
    category: "Web / Thời gian thực",
    summary: "Bảng Kanban thời gian thực với máy chủ Go",
    detail:
      "Kéo thẻ giữa các danh sách để thấy thay đổi trên mọi máy khách đang mở. API Go kiểm tra chủ sở hữu bảng và lưu thứ tự mới trong một giao dịch.",
  },
  musicDiagram: [
    "Phát nhạc và lời bài hát",
    "Đồng bộ danh sách",
    "Kiến trúc Hikalist · README",
  ],
  foodDiagram: [
    "Giao diện",
    "Lưu trữ cục bộ",
    "Bộ nhớ đệm và hàng đợi SQLite",
    "Đồng bộ",
    "Luồng dữ liệu Caloris · README",
  ],
  stats: [
    "cập nhật mỗi giờ",
    "bản ghi",
    "Kho mã công khai",
    "Người theo dõi GitHub",
    "Dự án tiêu biểu",
  ],
  about: "Về tôi",
  contact: "Liên hệ với tôi",
  skills: "Công việc của tôi",
  stack: "Công nghệ",
  top: "Lên đầu trang",
  bio: [
    "Tôi là Ahmad, lập trình viên đến từ Lampung. Tôi học kỹ thuật tin học tại IBI Darmajaya và phát triển phần mềm với Next.js, Flutter và Kotlin.",
    "Tôi quan tâm đến cách ứng dụng hoạt động khi mất mạng. Hikalist đồng bộ danh sách phát khi có mạng trở lại. Caloris cho phép ghi nhật ký ăn uống ngoại tuyến.",
    "Tôi cũng dùng Rust và Blood, đồng thời viết mã Python để tự động hóa và nghiên cứu bảo mật.",
  ],
  card: [
    "Thử thẻ tương tác",
    "Đóng chế độ tương tác",
    "Kéo để đung đưa",
    "Đang tải thẻ…",
    "Trình duyệt này không hỗ trợ 3D.",
  ],
  capabilities: [
    [
      "Phát triển giao diện",
      "Giao diện web thích ứng với React, Next.js và TypeScript. Trạng thái tương tác rõ ràng và thành phần dễ bảo trì.",
    ],
    [
      "Máy chủ và dữ liệu",
      "API REST, xác thực và dữ liệu quan hệ. Tôi tách logic ứng dụng khỏi lưu trữ và dịch vụ bên ngoài.",
    ],
    [
      "Di động và máy tính",
      "Ứng dụng Flutter và phần mềm máy tính viết bằng Kotlin với lưu trữ cục bộ, đồng bộ và tích hợp nền tảng.",
    ],
    [
      "Tự động hóa và công cụ",
      "Mã Python cho công việc lặp lại, công cụ mạng và nghiên cứu bảo mật.",
    ],
  ],
  categories: [
    [
      "Ngôn ngữ",
      "Các ngôn ngữ tôi dùng để lập trình web, di động, máy tính và hệ thống.",
    ],
    [
      "Khung và môi trường chạy",
      "Nền tảng xây dựng giao diện và chạy ứng dụng.",
    ],
    [
      "Dữ liệu và đám mây",
      "Cơ sở dữ liệu quan hệ và tài liệu, dịch vụ đám mây và xử lý dữ liệu.",
    ],
    [
      "Bảo mật và tập lệnh",
      "Công cụ Python cho mạng, yêu cầu HTTP, phân tích dữ liệu, SSH và đóng gói.",
    ],
    [
      "Công cụ",
      "Công cụ hằng ngày để quản lý phiên bản, phát triển, làm việc với API và container.",
    ],
  ],
  copy: [
    "Sao chép email",
    "Sao chép tên Discord",
    "Đã sao chép",
    "Chọn văn bản để sao chép",
  ],
  missing: ["Không tìm thấy trang này.", "Quay về hồ sơ"],
} satisfies Messages;
