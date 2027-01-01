import type { Messages } from "../languages";

export default {
  language: "Taal",
  retry: "Kan de taal niet wijzigen. Probeer het opnieuw.",
  skip: "Naar de inhoud",
  menu: "Menu",
  close: "Sluiten",
  nav: ["Home", "Projecten", "Over mij", "Techniek", "Contact"],
  talk: "Neem contact op",
  available: "Beschikbaar voor projecten",
  role: "Fullstackontwikkelaar",
  location: "uit Lampung, Indonesië.",
  intro: "Ik bouw apps voor web, mobiel en desktop.",
  viewWork: "Mijn projecten",
  featured: "Uitgelichte projecten",
  allRepos: "Alle repository’s",
  visit: "Bezoek de site",
  repository: "Bekijk repository",
  village: {
    category: "Publieke website",
    detail:
      "Op de dorpssite van Pekon Sinar Mulyo vinden inwoners lokaal nieuws, informatie over het bestuur, bevolkingscijfers en foto’s.",
    note: "Sommige berichten zijn als voorbeeld gemarkeerd.",
  },
  hikalist: {
    category: "Desktop / Muziek",
    summary: "Muziekspeler voor Windows met offline afspeellijsten",
    detail:
      "Stream muziek met gesynchroniseerde teksten of download nummers. Hikalist bewaart wijzigingen in SQLite en synchroniseert ze via Supabase zodra je weer online bent.",
  },
  caloris: {
    category: "Mobiel / Gezondheid",
    summary: "Voeding en beweging bijhouden op je telefoon",
    detail:
      "Registreer maaltijden, water, gewicht en beweging in Flutter. Pas schattingen op basis van foto’s aan voor je ze opslaat. Offline zet SQLite wijzigingen lokaal in de wachtrij.",
  },
  taskflow: {
    category: "Web / Realtime",
    summary: "Realtime kanbanbord met een backend in Go",
    detail:
      "Sleep kaarten tussen lijsten en zie de wijziging op alle open clients. De Go-API controleert wie het bord bezit en slaat de nieuwe volgorde in één transactie op.",
  },
  musicDiagram: [
    "Muziek en tekst",
    "Lijsten synchroniseren",
    "Architectuur van Hikalist · README",
  ],
  foodDiagram: [
    "Interface",
    "Lokale opslag",
    "SQLite-cache en wachtrij",
    "Synchronisatie",
    "Gegevensstroom van Caloris · README",
  ],
  stats: [
    "elk uur bijgewerkt",
    "momentopname",
    "Openbare repository’s",
    "GitHub-volgers",
    "Gekozen projecten",
  ],
  about: "Over mij",
  contact: "Neem contact op",
  skills: "Wat ik doe",
  stack: "Technologieën",
  top: "Naar boven",
  bio: [
    "Ik ben Ahmad, een ontwikkelaar uit Lampung. Ik studeer informatica aan IBI Darmajaya en bouw software met Next.js, Flutter en Kotlin.",
    "Ik vind het interessant hoe apps werken als de verbinding wegvalt. Hikalist synchroniseert afspeellijsten zodra er weer internet is. In Caloris kun je offline een eetdagboek bijhouden.",
    "Ik werk ook met Rust en Blood en schrijf Python-scripts voor automatisering en beveiligingsonderzoek.",
  ],
  card: [
    "Probeer de kaart",
    "Interactieve weergave sluiten",
    "Sleep om te slingeren",
    "Kaart laden…",
    "Deze browser ondersteunt geen 3D.",
  ],
  capabilities: [
    [
      "Interfaces bouwen",
      "Responsieve webinterfaces met React, Next.js en TypeScript, duidelijke interacties en onderhoudbare componenten.",
    ],
    [
      "Backend en data",
      "REST-API’s, authenticatie en relationele data. Ik scheid de applicatielogica van opslag en externe diensten.",
    ],
    [
      "Mobiel en desktop",
      "Flutter-apps en desktopsoftware in Kotlin met lokale opslag, synchronisatie en platformintegratie.",
    ],
    [
      "Automatisering en tools",
      "Python-scripts voor terugkerend werk, netwerktools en beveiligingsonderzoek.",
    ],
  ],
  categories: [
    ["Talen", "Talen voor web-, mobiele, desktop- en systeemontwikkeling."],
    [
      "Frameworks en runtimes",
      "De basis van mijn interfaces en uitvoeromgevingen.",
    ],
    [
      "Data en cloud",
      "Relationele en documentdatabases, clouddiensten en gegevensverwerking.",
    ],
    [
      "Beveiliging en scripts",
      "Python-tools voor netwerken, HTTP-verzoeken, ontleden van data, SSH en pakketten.",
    ],
    [
      "Gereedschap",
      "Mijn dagelijkse tools voor versiebeheer, ontwikkeling, API’s en containers.",
    ],
  ],
  copy: [
    "E-mail kopiëren",
    "Discord-naam kopiëren",
    "Gekopieerd",
    "Selecteer de tekst om te kopiëren",
  ],
  missing: ["Deze pagina bestaat niet.", "Terug naar het portfolio"],
} satisfies Messages;
