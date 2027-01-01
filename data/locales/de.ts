import type { Messages } from "../languages";

export default {
  language: "Sprache",
  retry: "Sprachwechsel fehlgeschlagen. Bitte erneut versuchen.",
  skip: "Zum Inhalt",
  menu: "Menü",
  close: "Schließen",
  nav: ["Start", "Projekte", "Über mich", "Technik", "Kontakt"],
  talk: "Schreib mir",
  available: "Offen für neue Projekte",
  role: "Full-Stack-Entwickler",
  location: "aus Lampung, Indonesien.",
  intro: "Ich entwickle Web-, Mobil- und Desktop-Apps.",
  viewWork: "Projekte ansehen",
  featured: "Ausgewählte Projekte",
  allRepos: "Alle Repositorys",
  visit: "Website öffnen",
  repository: "Repository ansehen",
  village: {
    category: "Öffentliche Website",
    detail:
      "Auf der Dorfwebsite von Pekon Sinar Mulyo finden Einwohner lokale Nachrichten, Verwaltungsinformationen, Bevölkerungsdaten und Fotos.",
    note: "Einige Einträge sind als Beispiele gekennzeichnet.",
  },
  hikalist: {
    category: "Desktop / Musik",
    summary: "Windows-Musikplayer mit Offline-Playlists",
    detail:
      "Musik mit synchronisierten Songtexten streamen oder Titel herunterladen. Hikalist speichert Änderungen in SQLite und synchronisiert sie über Supabase, sobald die Verbindung wieder steht.",
  },
  caloris: {
    category: "Mobil / Gesundheit",
    summary: "Ernährung und Bewegung mobil erfassen",
    detail:
      "Die Flutter-App erfasst Mahlzeiten, Wasser, Gewicht und Aktivitäten. Schätzungen aus Fotos lassen sich vor dem Speichern korrigieren. Offline merkt SQLite Änderungen lokal vor.",
  },
  taskflow: {
    category: "Web / Echtzeit",
    summary: "Echtzeit-Kanban-Board mit Go-Backend",
    detail:
      "Karten zwischen Listen verschieben und Änderungen auf allen offenen Clients sehen. Die Go-API prüft die Eigentümerschaft und speichert die neue Reihenfolge in einer Transaktion.",
  },
  musicDiagram: [
    "Wiedergabe und Texte",
    "Playlist-Abgleich",
    "Hikalist-Architektur · README",
  ],
  foodDiagram: [
    "Oberfläche",
    "Lokaler Speicher",
    "SQLite-Cache und Warteschlange",
    "Abgleich",
    "Caloris-Datenfluss · README",
  ],
  stats: [
    "stündlich aktualisiert",
    "Datenstand",
    "Öffentliche Repositorys",
    "GitHub-Follower",
    "Ausgewählte Projekte",
  ],
  about: "Über mich",
  contact: "Kontakt aufnehmen",
  skills: "Was ich mache",
  stack: "Technologien",
  top: "Nach oben",
  bio: [
    "Ich bin Ahmad, Entwickler aus Lampung. Ich studiere Informatik am IBI Darmajaya und entwickle Software mit Next.js, Flutter und Kotlin.",
    "Mich interessiert besonders, wie Apps bei Verbindungsabbrüchen reagieren. Hikalist gleicht Playlists ab, sobald das Netz zurück ist. In Caloris lässt sich das Ernährungstagebuch offline führen.",
    "Ich nutze auch Rust und Blood und schreibe Python-Skripte für Automatisierung und Sicherheitsforschung.",
  ],
  card: [
    "Interaktive Karte testen",
    "Interaktive Ansicht schließen",
    "Zum Schwingen ziehen",
    "Karte wird geladen…",
    "Dieser Browser unterstützt kein 3D.",
  ],
  capabilities: [
    [
      "Oberflächenentwicklung",
      "Responsive Weboberflächen mit React, Next.js und TypeScript. Klare Interaktionszustände und wartbare Komponenten.",
    ],
    [
      "Backend und Daten",
      "REST-APIs, Authentifizierung und relationale Datenbanken. Anwendungslogik, Speicherung und externe Dienste sind getrennt.",
    ],
    [
      "Mobil und Desktop",
      "Flutter-Apps und Kotlin-Desktop-Software mit lokaler Speicherung, Synchronisation und Plattformintegration.",
    ],
    [
      "Automatisierung und Werkzeuge",
      "Python-Skripte für wiederkehrende Aufgaben, Netzwerktools und Sicherheitsforschung.",
    ],
  ],
  categories: [
    [
      "Sprachen",
      "Sprachen für Web-, Mobil-, Desktop- und Systemprogrammierung.",
    ],
    [
      "Frameworks und Laufzeit",
      "Bausteine meiner Oberflächen und Laufzeitumgebungen.",
    ],
    [
      "Daten und Cloud",
      "Relationale und dokumentenbasierte Datenbanken, Cloud-Dienste und Datenverarbeitung.",
    ],
    [
      "Sicherheit und Skripte",
      "Python-Werkzeuge für Netzwerke, HTTP-Anfragen, Parsing, SSH und Paketierung.",
    ],
    [
      "Werkzeuge",
      "Meine täglichen Werkzeuge für Versionsverwaltung, Entwicklung, APIs und Container.",
    ],
  ],
  copy: [
    "E-Mail kopieren",
    "Discord-Namen kopieren",
    "Kopiert",
    "Text zum Kopieren auswählen",
  ],
  missing: ["Seite nicht gefunden.", "Zurück zum Portfolio"],
} satisfies Messages;
