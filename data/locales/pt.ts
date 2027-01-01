import type { Messages } from "../languages";

export default {
  language: "Idioma",
  retry: "Não foi possível mudar o idioma. Tente de novo.",
  skip: "Ir para o conteúdo",
  menu: "Menu",
  close: "Fechar",
  nav: ["Início", "Projetos", "Sobre", "Tecnologias", "Contato"],
  talk: "Vamos falar",
  available: "Disponível para projetos",
  role: "Desenvolvedor full stack",
  location: "em Lampung, Indonésia.",
  intro: "Crio aplicativos para web, celular e desktop.",
  viewWork: "Ver projetos",
  featured: "Projetos em destaque",
  allRepos: "Todos os repositórios",
  visit: "Visitar site",
  repository: "Ver repositório",
  village: {
    category: "Site público",
    detail:
      "Os moradores de Pekon Sinar Mulyo encontram notícias locais, informações administrativas, dados populacionais e fotos da vila.",
    note: "Algumas publicações são identificadas como exemplos.",
  },
  hikalist: {
    category: "Desktop / Música",
    summary: "Player para Windows com playlists offline",
    detail:
      "Ouça músicas com letras sincronizadas ou baixe faixas para depois. O Hikalist salva as alterações no SQLite e sincroniza as playlists pelo Supabase quando a conexão volta.",
  },
  caloris: {
    category: "Celular / Saúde",
    summary: "Registro de alimentação e atividades pelo celular",
    detail:
      "Registre refeições, água, peso e atividades no app em Flutter. Corrija as estimativas das fotos antes de salvar. Sem internet, o SQLite coloca as alterações em uma fila local.",
  },
  taskflow: {
    category: "Web / Tempo real",
    summary: "Quadro Kanban em tempo real com backend em Go",
    detail:
      "Arraste cartões entre listas e veja as mudanças em todos os clientes abertos. A API em Go verifica o proprietário do quadro e salva a nova ordem em uma única transação.",
  },
  musicDiagram: [
    "Música e letras",
    "Sincronizar playlists",
    "Arquitetura do Hikalist · README",
  ],
  foodDiagram: [
    "Interface",
    "Armazenamento local",
    "Cache e fila do SQLite",
    "Sincronização",
    "Fluxo de dados do Caloris · README",
  ],
  stats: [
    "atualizado a cada hora",
    "registro",
    "Repositórios públicos",
    "Seguidores no GitHub",
    "Projetos em destaque",
  ],
  about: "Sobre mim",
  contact: "Entre em contato",
  skills: "O que faço",
  stack: "Tecnologias",
  top: "Voltar ao topo",
  bio: [
    "Sou Ahmad, desenvolvedor de Lampung. Estudo Engenharia de Informática no IBI Darmajaya e desenvolvo software com Next.js, Flutter e Kotlin.",
    "Tenho interesse em como os aplicativos se comportam quando a conexão cai. O Hikalist sincroniza as playlists quando a rede volta. No Caloris, dá para manter um diário alimentar offline.",
    "Também uso Rust e Blood e escrevo scripts em Python para automação e pesquisa em segurança.",
  ],
  card: [
    "Testar cartão interativo",
    "Fechar modo interativo",
    "Arraste para balançar",
    "Carregando cartão…",
    "3D indisponível neste navegador.",
  ],
  capabilities: [
    [
      "Desenvolvimento de interfaces",
      "Interfaces responsivas com React, Next.js e TypeScript, estados claros e componentes de fácil manutenção.",
    ],
    [
      "Backend e dados",
      "APIs REST, autenticação e dados relacionais. Separo a lógica da aplicação, o armazenamento e os serviços externos.",
    ],
    [
      "Celular e desktop",
      "Apps em Flutter e programas para desktop em Kotlin com armazenamento local, sincronização e integração com a plataforma.",
    ],
    [
      "Automação e ferramentas",
      "Scripts em Python para tarefas repetitivas, ferramentas de rede e pesquisa em segurança.",
    ],
  ],
  categories: [
    [
      "Linguagens",
      "Linguagens que uso na programação web, móvel, de desktop e de sistemas.",
    ],
    [
      "Frameworks e runtime",
      "A base das minhas interfaces e dos ambientes de execução.",
    ],
    [
      "Dados e nuvem",
      "Bancos relacionais e de documentos, serviços em nuvem e processamento de dados.",
    ],
    [
      "Segurança e scripts",
      "Ferramentas Python para redes, requisições HTTP, análise de dados, SSH e empacotamento.",
    ],
    [
      "Ferramentas",
      "Meu ambiente diário para controle de versão, desenvolvimento, APIs e contêineres.",
    ],
  ],
  copy: [
    "Copiar e-mail",
    "Copiar usuário do Discord",
    "Copiado",
    "Selecione o texto para copiar",
  ],
  missing: ["Página não encontrada.", "Voltar ao portfólio"],
} satisfies Messages;
