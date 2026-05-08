export interface Post {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorAvatar: string;
  date: string;
  readTime: number;
  tags: string[];
  category: string;
  featured?: boolean;
}

export const posts: Post[] = [
  {
    id: 1,
    title: "React 19 – Co nowego? Przegląd najważniejszych zmian",
    excerpt:
      "React 19 wprowadza Actions, nowe hooki i wiele usprawnień. Sprawdź co zmienia się w codziennej pracy front-end developera.",
    content: `React 19 to jedno z największych wydań od czasów Hooks. Wprowadza Actions — nowy sposób obsługi asynchronicznych mutacji bez potrzeby ręcznego zarządzania stanem ładowania i błędów.

**Co nowego w React 19?**

- **Actions** — funkcje przekazywane do formularzy, które automatycznie zarządzają pending state
- **useOptimistic** — hook do natychmiastowego aktualizowania UI przed odpowiedzią serwera
- **use()** — nowy prymityw do odczytywania zasobów i kontekstów
- **Server Components** — stabilna integracja z Next.js i innymi frameworkami
- **Ulepszone Error Boundaries** — lepsza obsługa błędów hydratacji

Migracja z React 18 jest stosunkowo bezbolesna — większość breaking changes dotyczy rzadko używanych API.`,
    author: "Marek Kowalski",
    authorAvatar: "MK",
    date: "2025-01-15",
    readTime: 8,
    tags: ["React", "JavaScript", "Frontend"],
    category: "Frontend",
    featured: true,
  },
  {
    id: 2,
    title: "TypeScript 5.4 – Inferred Type Predicates i inne nowości",
    excerpt:
      "TypeScript 5.4 przynosi inferred type predicates, NoInfer utility type i wiele poprawek wydajności kompilatora.",
    content: `TypeScript 5.4 to kolejna iteracja ulepszająca system typów i developer experience.

**Najważniejsze zmiany:**

- **Inferred Type Predicates** — TypeScript teraz automatycznie wnioskuje type predicates z ciał funkcji
- **NoInfer<T>** — nowy utility type zapobiegający niepożądanemu wnioskowaniu typów
- **Zachowanie wąskich typów w zamknięciach** — lepsza analiza przepływu w closures
- **Poprawa wydajności** — kompilator jest do 10% szybszy

\`\`\`typescript
// Nowe inferred type predicates
function isString(value: unknown) {
  return typeof value === "string";
}
// TypeScript teraz wie, że isString jest (value: unknown) => value is string
\`\`\``,
    author: "Anna Nowak",
    authorAvatar: "AN",
    date: "2025-01-10",
    readTime: 6,
    tags: ["TypeScript", "JavaScript"],
    category: "Języki",
  },
  {
    id: 3,
    title: "Docker dla Front-end Developerów – Praktyczny Przewodnik",
    excerpt:
      "Nie jesteś DevOps-em, ale chcesz używać Dockera? Ten przewodnik przeprowadzi Cię przez konteneryzację aplikacji React od zera.",
    content: `Docker nie jest już tylko domeną back-endu i DevOps-ów. Front-end developerzy coraz częściej korzystają z kontenerów do lokalnego developmentu i CI/CD.

**Podstawy Dockerfile dla React:**

\`\`\`dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
\`\`\`

**Docker Compose do lokalnego dev:**

Używanie docker-compose pozwala na łatwe uruchamianie całego stacku — frontendu, backendu i bazy danych jedną komendą.`,
    author: "Piotr Wiśniewski",
    authorAvatar: "PW",
    date: "2025-01-05",
    readTime: 12,
    tags: ["Docker", "DevOps", "React"],
    category: "DevOps",
    featured: true,
  },
  {
    id: 4,
    title: "Tailwind CSS v4 – Rewolucja w konfiguracji",
    excerpt:
      "Tailwind CSS v4 całkowicie przepisuje silnik i przenosi konfigurację do CSS. Zero pliku tailwind.config.js!",
    content: `Tailwind CSS v4 to gruntowne przepisanie frameworka. Największa zmiana? Koniec z \`tailwind.config.js\` — konfiguracja trafia do CSS.

**Nowa konfiguracja w CSS:**

\`\`\`css
@import "tailwindcss";

@theme {
  --color-brand: #6366f1;
  --font-display: "Inter", sans-serif;
}
\`\`\`

**Inne nowości:**

- Nowy silnik Lightning CSS (do 10x szybszy)
- Automatyczne wykrywanie plików bez konfiguracji content
- Natywne CSS nesting
- Container queries out of the box`,
    author: "Marek Kowalski",
    authorAvatar: "MK",
    date: "2024-12-28",
    readTime: 7,
    tags: ["CSS", "Tailwind", "Frontend"],
    category: "Frontend",
  },
  {
    id: 5,
    title: "Node.js 22 – Co powinieneś wiedzieć",
    excerpt:
      "Node.js 22 LTS wprowadza natywne require() dla ES modules, ulepszone WebSocket API i wiele poprawek wydajności.",
    content: `Node.js 22 wszedł w fazę LTS (Long Term Support), co oznacza że czas na migrację dla projektów produkcyjnych.

**Najważniejsze zmiany:**

- **require() dla ESM** — możesz teraz używać require() do importowania modułów ES bez flagi
- **Stabilne WebSocket API** — natywny klient WebSocket bez potrzeby zewnętrznych bibliotek
- **URLPattern API** — routing wzorców URL prosto w Node
- **Ulepszone glob API** — natywne wsparcie dla globów w fs module

\`\`\`javascript
// Teraz działa bez --experimental-require-module!
const { something } = require('./es-module.mjs');
\`\`\``,
    author: "Anna Nowak",
    authorAvatar: "AN",
    date: "2024-12-20",
    readTime: 9,
    tags: ["Node.js", "JavaScript", "Backend"],
    category: "Backend",
  },
  {
    id: 6,
    title: "Git – 10 komend, które zmienią Twoją pracę",
    excerpt:
      "Znasz add, commit i push. Ale czy znasz git bisect, git worktree i git reflog? Oto komendy, które warto poznać.",
    content: `Większość developerów zna zaledwie kilka komend Git. Tymczasem narzędzie to oferuje znacznie więcej.

**10 niedocenianych komend Git:**

1. \`git bisect\` — binarnie szuka commita, który wprowadził błąd
2. \`git worktree\` — wiele branchy w osobnych katalogach jednocześnie
3. \`git reflog\` — historia WSZYSTKICH operacji, nawet tych utraconych
4. \`git stash push -m "opis"\` — stash z opisem
5. \`git log --graph --oneline\` — wizualizacja historii
6. \`git cherry-pick\` — przeniesienie konkretnego commita
7. \`git rebase -i\` — interaktywne przepisywanie historii
8. \`git blame\` — kto i kiedy zmodyfikował każdą linię
9. \`git shortlog\` — statystyki commitów per autor
10. \`git archive\` — eksport projektu bez historii Git`,
    author: "Piotr Wiśniewski",
    authorAvatar: "PW",
    date: "2024-12-15",
    readTime: 10,
    tags: ["Git", "Narzędzia", "Produktywność"],
    category: "Narzędzia",
  },
];

export const categories = ["Wszystkie", "Frontend", "Backend", "DevOps", "Języki", "Narzędzia"];

export const allTags = Array.from(new Set(posts.flatMap((p) => p.tags)));
