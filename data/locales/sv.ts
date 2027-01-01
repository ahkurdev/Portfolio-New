import type { Messages } from "../languages";

export default {
  language: "Språk",
  retry: "Kunde inte byta språk. Försök igen.",
  skip: "Gå till innehållet",
  menu: "Meny",
  close: "Stäng",
  nav: ["Hem", "Projekt", "Om mig", "Teknik", "Kontakt"],
  talk: "Hör av dig",
  available: "Tillgänglig för nya projekt",
  role: "Fullstackutvecklare",
  location: "i Lampung, Indonesien.",
  intro: "Jag bygger appar för webben, mobilen och datorn.",
  viewWork: "Se projekt",
  featured: "Utvalda projekt",
  allRepos: "Alla kodförråd",
  visit: "Besök webbplatsen",
  repository: "Visa kodförråd",
  village: {
    category: "Offentlig webbplats",
    detail:
      "På byns webbplats kan invånarna i Pekon Sinar Mulyo läsa lokala nyheter, hitta information om förvaltningen och se befolkningsstatistik och bilder.",
    note: "Vissa inlägg är märkta som exempel.",
  },
  hikalist: {
    category: "Dator / Musik",
    summary: "Musikspelare för Windows med spellistor offline",
    detail:
      "Strömma musik med synkroniserade låttexter eller ladda ner låtar. Hikalist sparar ändringar i SQLite och synkar dem via Supabase när du är uppkopplad igen.",
  },
  caloris: {
    category: "Mobil / Hälsa",
    summary: "Mobil dagbok för mat och aktivitet",
    detail:
      "Logga mat, vatten, vikt och aktivitet i Flutter. Justera uppskattningar från matbilder innan du sparar. Utan uppkoppling köas ändringarna lokalt i SQLite.",
  },
  taskflow: {
    category: "Webb / Realtid",
    summary: "Kanbantavla i realtid med backend i Go",
    detail:
      "Dra kort mellan listor och se ändringarna i alla öppna klienter. API:et i Go kontrollerar vem som äger tavlan och sparar den nya ordningen i en transaktion.",
  },
  musicDiagram: [
    "Musik och låttext",
    "Synka spellistor",
    "Hikalists arkitektur · README",
  ],
  foodDiagram: [
    "Gränssnitt",
    "Lokal lagring",
    "SQLite-cache och kö",
    "Synkronisering",
    "Dataflöde i Caloris · README",
  ],
  stats: [
    "uppdateras varje timme",
    "ögonblicksbild",
    "Öppna kodförråd",
    "GitHub-följare",
    "Utvalda projekt",
  ],
  about: "Om mig",
  contact: "Kontakta mig",
  skills: "Det jag gör",
  stack: "Teknikstack",
  top: "Till toppen",
  bio: [
    "Jag heter Ahmad och är utvecklare från Lampung. Jag studerar datateknik på IBI Darmajaya och bygger program med Next.js, Flutter och Kotlin.",
    "Jag intresserar mig för vad som händer när uppkopplingen bryts. Hikalist synkar spellistor när nätet kommer tillbaka. I Caloris kan du föra matdagbok offline.",
    "Jag använder även Rust och Blood och skriver Python-skript för automatisering och säkerhetsforskning.",
  ],
  card: [
    "Prova det interaktiva kortet",
    "Stäng interaktiv vy",
    "Dra för att gunga",
    "Laddar kortet…",
    "Webbläsaren saknar stöd för 3D.",
  ],
  capabilities: [
    [
      "Gränssnittsutveckling",
      "Responsiva webbgränssnitt med React, Next.js och TypeScript. Tydlig återkoppling och komponenter som är lätta att underhålla.",
    ],
    [
      "Backend och data",
      "REST-API:er, autentisering och relationsdata. Jag skiljer programlogik från lagring och externa tjänster.",
    ],
    [
      "Mobil och dator",
      "Flutter-appar och datorprogram i Kotlin med lokal lagring, synkronisering och plattformsintegration.",
    ],
    [
      "Automatisering och verktyg",
      "Python-skript för återkommande uppgifter, nätverksverktyg och säkerhetsforskning.",
    ],
  ],
  categories: [
    ["Språk", "Språk för webb-, mobil-, dator- och systemprogrammering."],
    ["Ramverk och körmiljö", "Grunden för mina gränssnitt och körmiljöer."],
    [
      "Data och moln",
      "Relations- och dokumentdatabaser, molntjänster och databehandling.",
    ],
    [
      "Säkerhet och skript",
      "Python-verktyg för nätverk, HTTP-anrop, tolkning, SSH och paketering.",
    ],
    [
      "Verktyg",
      "Mina dagliga verktyg för versionshantering, utveckling, API:er och containrar.",
    ],
  ],
  copy: [
    "Kopiera e-postadress",
    "Kopiera Discord-namn",
    "Kopierat",
    "Markera texten för att kopiera",
  ],
  missing: ["Sidan hittades inte.", "Tillbaka till portföljen"],
} satisfies Messages;
