import type { Messages } from "../languages";

export default {
  language: "Langue",
  retry: "Impossible de changer de langue. Réessayez.",
  skip: "Aller au contenu",
  menu: "Menu",
  close: "Fermer",
  nav: ["Accueil", "Projets", "À propos", "Technos", "Contact"],
  talk: "Parlons-en",
  available: "Disponible pour de nouveaux projets",
  role: "Développeur full stack",
  location: "à Lampung, en Indonésie.",
  intro: "Je crée des applications web, mobiles et de bureau.",
  viewWork: "Voir mes projets",
  featured: "Projets choisis",
  allRepos: "Tous les dépôts",
  visit: "Voir le site",
  repository: "Voir le dépôt",
  village: {
    category: "Site public",
    detail:
      "Les habitants de Pekon Sinar Mulyo y trouvent les actualités locales, les informations municipales, les données démographiques et les photos du village.",
    note: "Certains contenus sont signalés comme des exemples.",
  },
  hikalist: {
    category: "Bureau / Musique",
    summary: "Lecteur Windows avec playlists hors ligne",
    detail:
      "Écoutez de la musique avec les paroles synchronisées ou téléchargez des titres. Hikalist enregistre les modifications des playlists dans SQLite et les synchronise via Supabase au retour du réseau.",
  },
  caloris: {
    category: "Mobile / Santé",
    summary: "Suivi des repas et des activités sur mobile",
    detail:
      "Cette application Flutter suit repas, eau, poids et activités. Les estimations tirées des photos sont modifiables avant enregistrement. Hors ligne, SQLite met les changements en attente.",
  },
  taskflow: {
    category: "Web / Temps réel",
    summary: "Tableau Kanban en temps réel avec un backend Go",
    detail:
      "Déplacez une carte entre les listes pour voir le changement sur tous les clients ouverts. L’API Go vérifie le propriétaire du tableau et enregistre le nouvel ordre en une transaction.",
  },
  musicDiagram: [
    "Lecture et paroles",
    "Synchro des playlists",
    "Architecture de Hikalist · README",
  ],
  foodDiagram: [
    "Interface",
    "Stockage local",
    "Cache et file SQLite",
    "Synchronisation",
    "Flux de données de Caloris · README",
  ],
  stats: [
    "mise à jour horaire",
    "instantané",
    "Dépôts publics",
    "Abonnés GitHub",
    "Projets choisis",
  ],
  about: "À propos de moi",
  contact: "Me contacter",
  skills: "Mon métier",
  stack: "Technologies",
  top: "Haut de page",
  bio: [
    "Je m’appelle Ahmad, je suis développeur à Lampung. J’étudie le génie informatique à IBI Darmajaya et je crée des logiciels avec Next.js, Flutter et Kotlin.",
    "Je m’intéresse au comportement des applications quand le réseau tombe. Hikalist synchronise les playlists à la reconnexion. Caloris permet de tenir un journal alimentaire hors ligne.",
    "J’utilise aussi Rust et Blood et j’écris des scripts Python pour automatiser des tâches et mener des recherches en sécurité.",
  ],
  card: [
    "Essayer la carte interactive",
    "Fermer la vue interactive",
    "Faites glisser la carte",
    "Chargement de la carte…",
    "La 3D est indisponible dans ce navigateur.",
  ],
  capabilities: [
    [
      "Développement d’interfaces",
      "Interfaces web adaptatives avec React, Next.js et TypeScript. Des interactions claires et des composants faciles à maintenir.",
    ],
    [
      "Backend et données",
      "API REST, authentification et bases relationnelles. Je sépare la logique applicative, le stockage et les services externes.",
    ],
    [
      "Mobile et bureau",
      "Applications Flutter et logiciels de bureau en Kotlin avec stockage local, synchronisation et intégration à la plateforme.",
    ],
    [
      "Automatisation et outils",
      "Scripts Python pour les tâches récurrentes, les outils réseau et la recherche en sécurité.",
    ],
  ],
  categories: [
    [
      "Langages",
      "Mes langages pour le web, le mobile, le bureau et la programmation système.",
    ],
    [
      "Frameworks et moteurs",
      "Les bases de mes interfaces et des environnements d’exécution.",
    ],
    [
      "Données et cloud",
      "Bases relationnelles et documentaires, services cloud et traitement de données.",
    ],
    [
      "Sécurité et scripts",
      "Outils Python pour les réseaux, les requêtes HTTP, l’analyse, SSH et la création de paquets.",
    ],
    [
      "Outils",
      "Mes outils quotidiens pour les versions, le développement, les API et les conteneurs.",
    ],
  ],
  copy: [
    "Copier l’adresse e-mail",
    "Copier le pseudo Discord",
    "Copié",
    "Sélectionnez le texte à copier",
  ],
  missing: ["Page introuvable.", "Retour au portfolio"],
} satisfies Messages;
