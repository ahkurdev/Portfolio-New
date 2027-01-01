import type { Messages } from "../languages";

export default {
  language: "Język",
  retry: "Nie udało się zmienić języka. Spróbuj ponownie.",
  skip: "Przejdź do treści",
  menu: "Menu",
  close: "Zamknij",
  nav: ["Start", "Projekty", "O mnie", "Technologie", "Kontakt"],
  talk: "Porozmawiajmy",
  available: "Przyjmuję nowe projekty",
  role: "Programista full stack",
  location: "z Lampung w Indonezji.",
  intro: "Tworzę aplikacje internetowe, mobilne i komputerowe.",
  viewWork: "Zobacz projekty",
  featured: "Wybrane projekty",
  allRepos: "Wszystkie repozytoria",
  visit: "Odwiedź stronę",
  repository: "Zobacz repozytorium",
  village: {
    category: "Strona publiczna",
    detail:
      "Mieszkańcy wsi Pekon Sinar Mulyo znajdą tu lokalne wiadomości, informacje urzędowe, dane demograficzne i zdjęcia.",
    note: "Niektóre wpisy oznaczono jako przykładowe.",
  },
  hikalist: {
    category: "Komputer / Muzyka",
    summary: "Odtwarzacz dla Windows z listami utworów offline",
    detail:
      "Słuchaj muzyki z tekstem zsynchronizowanym z utworem lub pobierz nagrania. Hikalist zapisuje zmiany w SQLite i synchronizuje je przez Supabase po odzyskaniu połączenia.",
  },
  caloris: {
    category: "Telefon / Zdrowie",
    summary: "Mobilny dziennik posiłków i aktywności",
    detail:
      "Aplikacja we Flutterze rejestruje posiłki, wodę, wagę i ruch. Przed zapisem możesz poprawić szacunki ze zdjęć. Bez sieci zmiany trafiają do lokalnej kolejki SQLite.",
  },
  taskflow: {
    category: "Sieć / Czas rzeczywisty",
    summary: "Tablica Kanban na żywo z backendem w Go",
    detail:
      "Przesuwaj karty między listami, a zmiany od razu pojawią się u wszystkich klientów. API w Go sprawdza właściciela tablicy i zapisuje kolejność kart w jednej transakcji.",
  },
  musicDiagram: [
    "Muzyka i tekst",
    "Synchronizacja list",
    "Architektura Hikalist · README",
  ],
  foodDiagram: [
    "Interfejs",
    "Zapis lokalny",
    "Pamięć i kolejka SQLite",
    "Synchronizacja",
    "Przepływ danych Caloris · README",
  ],
  stats: [
    "aktualizacja co godzinę",
    "stan na dzień",
    "Publiczne repozytoria",
    "Obserwujący na GitHubie",
    "Wybrane projekty",
  ],
  about: "O mnie",
  contact: "Napisz do mnie",
  skills: "Czym się zajmuję",
  stack: "Technologie",
  top: "Do góry",
  bio: [
    "Mam na imię Ahmad i jestem programistą z Lampung. Studiuję informatykę w IBI Darmajaya i tworzę oprogramowanie w Next.js, Flutterze i Kotlinie.",
    "Interesuje mnie działanie aplikacji po utracie połączenia. Hikalist synchronizuje listy po powrocie sieci. W Caloris można prowadzić dziennik posiłków offline.",
    "Używam też języków Rust i Blood. Piszę skrypty w Pythonie do automatyzacji i badań nad bezpieczeństwem.",
  ],
  card: [
    "Wypróbuj kartę",
    "Zamknij widok interaktywny",
    "Przeciągnij, by rozkołysać",
    "Wczytywanie karty…",
    "Przeglądarka nie obsługuje 3D.",
  ],
  capabilities: [
    [
      "Tworzenie interfejsów",
      "Responsywne interfejsy w React, Next.js i TypeScript z jasnymi stanami interakcji i łatwymi w utrzymaniu komponentami.",
    ],
    [
      "Backend i dane",
      "API REST, uwierzytelnianie i relacyjne bazy danych. Oddzielam logikę aplikacji od zapisu i usług zewnętrznych.",
    ],
    [
      "Aplikacje mobilne i komputerowe",
      "Aplikacje we Flutterze i programy w Kotlinie z lokalnym zapisem, synchronizacją i integracją z systemem.",
    ],
    [
      "Automatyzacja i narzędzia",
      "Skrypty w Pythonie do powtarzalnych zadań, pracy z siecią i badań nad bezpieczeństwem.",
    ],
  ],
  categories: [
    [
      "Języki",
      "Języki do tworzenia aplikacji internetowych, mobilnych, komputerowych i systemowych.",
    ],
    [
      "Frameworki i środowiska",
      "Podstawy interfejsów i środowisk wykonawczych moich aplikacji.",
    ],
    [
      "Dane i chmura",
      "Relacyjne i dokumentowe bazy danych, usługi w chmurze i przetwarzanie danych.",
    ],
    [
      "Bezpieczeństwo i skrypty",
      "Narzędzia Python do sieci, żądań HTTP, analizy danych, SSH i pakowania.",
    ],
    [
      "Narzędzia",
      "Codzienne narzędzia do kontroli wersji, programowania, API i kontenerów.",
    ],
  ],
  copy: [
    "Kopiuj adres e-mail",
    "Kopiuj nazwę na Discordzie",
    "Skopiowano",
    "Zaznacz tekst do skopiowania",
  ],
  missing: ["Nie znaleziono strony.", "Wróć do portfolio"],
} satisfies Messages;
