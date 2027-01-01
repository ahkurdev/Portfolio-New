import type { Messages } from "../languages";

export default {
  language: "语言",
  retry: "无法切换语言，请重试。",
  skip: "跳到正文",
  menu: "菜单",
  close: "关闭",
  nav: ["首页", "作品", "关于我", "技术栈", "联系"],
  talk: "联系我",
  available: "可接新项目",
  role: "全栈开发者",
  location: "，现居印度尼西亚楠榜省。",
  intro: "我开发网页、移动端和桌面应用。",
  viewWork: "查看作品",
  featured: "精选作品",
  allRepos: "全部代码仓库",
  visit: "访问网站",
  repository: "查看代码仓库",
  village: {
    category: "公共网站",
    detail:
      "Pekon Sinar Mulyo 村的居民可以在这里查看当地新闻、政务信息、人口数据和村庄照片。",
    note: "网站将部分条目标注为示例内容。",
  },
  hikalist: {
    category: "桌面 / 音乐",
    summary: "支持离线歌单的 Windows 音乐播放器",
    detail:
      "在线播放时同步显示歌词，也可下载歌曲。Hikalist 将歌单改动保存在 SQLite 中，恢复联网后通过 Supabase 同步。",
  },
  caloris: {
    category: "移动端 / 健康",
    summary: "记录饮食和活动的移动应用",
    detail:
      "用 Flutter 应用记录饮食、饮水、体重和活动。保存前可以修正从食物照片估算的结果。离线时，改动会进入本地 SQLite 队列。",
  },
  taskflow: {
    category: "网页 / 实时系统",
    summary: "采用 Go 后端的实时看板",
    detail:
      "在列表间拖动卡片，所有打开的客户端都会实时更新。Go API 检查看板归属，并在一次事务中保存卡片的新顺序。",
  },
  musicDiagram: ["播放和歌词", "歌单同步", "Hikalist 架构 · 项目 README"],
  foodDiagram: [
    "界面",
    "本地存储",
    "SQLite 缓存和发送队列",
    "同步",
    "Caloris 数据流 · 项目 README",
  ],
  stats: ["每小时更新", "数据快照", "公开仓库", "GitHub 关注者", "精选项目"],
  about: "关于我",
  contact: "与我联系",
  skills: "专业技能",
  stack: "技术栈",
  top: "回到顶部",
  bio: [
    "我是 Ahmad，来自楠榜省的开发者。我在 IBI Darmajaya 学习信息工程，用 Next.js、Flutter 和 Kotlin 开发软件。",
    "我尤其关注网络中断时应用的表现。Hikalist 会在恢复联网后同步歌单，Caloris 则可以离线记录每日饮食。",
    "我也使用 Rust 和 Blood，并编写 Python 脚本来自动处理任务、开展安全研究。",
  ],
  card: [
    "体验互动卡片",
    "关闭互动模式",
    "拖动卡片让它摆动",
    "正在准备卡片…",
    "此浏览器无法显示 3D。",
  ],
  capabilities: [
    [
      "界面开发",
      "使用 React、Next.js 和 TypeScript 构建响应式网页，确保交互状态清晰、组件易于维护。",
    ],
    [
      "后端与数据",
      "开发 REST API、身份验证和关系型数据服务，将应用逻辑、存储与外部服务分开。",
    ],
    [
      "移动端与桌面端",
      "用 Flutter 开发应用，用 Kotlin 编写桌面软件，支持本地存储、同步和平台集成。",
    ],
    [
      "自动化与工具",
      "编写 Python 脚本，处理重复任务、开发网络工具并开展安全研究。",
    ],
  ],
  categories: [
    ["编程语言", "用于网页、移动端、桌面端和系统编程的语言。"],
    ["框架与运行时", "构建界面和运行应用所需的基础技术。"],
    ["数据与云服务", "关系型数据库、文档数据库、云服务和数据处理。"],
    ["安全与脚本", "用于网络、HTTP 请求、解析、SSH 和打包的 Python 工具。"],
    ["开发工具", "日常使用的版本控制、开发、API 和容器工具。"],
  ],
  copy: ["复制邮箱地址", "复制 Discord 用户名", "已复制", "请选择要复制的文字"],
  missing: ["找不到此页面。", "返回作品集"],
} satisfies Messages;
