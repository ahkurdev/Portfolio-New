# Ahmad Kurniawan Portfolio

A Dark Luminous portfolio built with Next.js App Router, React, strict TypeScript, Tailwind CSS, shadcn/ui, Motion and GSAP. Four selected projects are based on public project evidence. Supplied portraits retain their natural tones.

## Run

Requires Node.js 24 and pnpm 11.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000. For production use `pnpm build` then `pnpm start`.

## Validate

```sh
pnpm lint
pnpm typecheck
node --experimental-strip-types --test tests/github.test.ts tests/strap-geometry.test.ts tests/languages.test.ts
pnpm build
```

The data tests exercise successful responses, invalid counts, rate limiting, malformed JSON and offline fallback. See AUDIT.md for browser checks and remaining verification limits.

## Deployment

Deploy to a Node-compatible Next.js host. Set `NEXT_PUBLIC_SITE_URL` to the actual HTTPS origin before building. This enables the canonical URL and sitemap and gives generated Open Graph images an absolute production URL. Without this setting, metadata uses localhost and the sitemap is empty; this is intended for local preview only. No private API token is required. Copy `.env.example` to `.env.local` for local configuration. This workspace has not been published.

## Edit content

- `data/portfolio.ts` stores profile details, project links and technology groups.
- `data/languages.ts` defines the supported languages, greeting sequence and translation schema. Each language has its own file under `data/locales/`.
- `components/language.tsx` loads the selected dictionary on demand. English is the default. The browser remembers the choice in `ahkur-language` when local storage is available.
- `components/sections.tsx` renders the translated portfolio sections.
- `app/globals.css`: responsive layout and luminous design tokens.
- `lib/github.ts`: cached public GitHub statistics, four-second timeout and dated fallback.
- `public/images/`: owner-provided portraits and the actual Sinar Mulyo capture.
- `components/portrait.tsx`: original portrait with layered SVG lighting.
- `DESIGN.md`: typography, palette, composition, motion and rationale.

Hikalist and Caloris use labelled architecture diagrams because no verified application screenshots were supplied. Sinar Mulyo's published example content is explicitly disclosed. Do not replace diagrams with invented interfaces or imply unverified adoption.

## Motion components

React Bits source is installed locally and adapted to this design:

| Component    | Purpose / adaptation                                                              |
| ------------ | --------------------------------------------------------------------------------- |
| SplitText    | One-time name introduction, visible server text, scoped GSAP cleanup              |
| GooeyNav     | Restrained animated active marker over native anchor links                        |
| ScrollFloat  | Small heading translation, no hidden headings                                     |
| ScrollReveal | Gentle reading entry, visible text without JavaScript                             |
| LogoLoop     | Eight technology logos scroll continuously below the introduction                 |
| ClickSpark   | Short clipboard feedback; animation frames run only during a click                |
| Lanyard      | Draggable 3D badge with a gently swaying CSS fallback on mobile or WebGL failure   |

Motion Primitives AnimatedNumber introduces real repository/follower counts. Base UI-backed shadcn Button supplies shared action styling. Native anchors preserve keyboard navigation and browser scrolling. Clipboard failure produces actionable feedback; contact details remain selectable.

The card loads its 3D dependencies on demand. Narrow windows support the interactive card when a mouse or another fine pointer is available. Drag the badge to swing it. Release it while moving to carry the momentum through the swing. Press Escape or use the close button to return to the preview. Both versions share the artwork in `public/lanyard/badge.svg` and `public/lanyard/strap.svg`. Leaving the viewport unmounts the scene. Local variable fonts avoid third-party font requests.

## Sources and attribution

See THIRD_PARTY_NOTICES.md. Personal photographs were supplied by the owner. Public GitHub data is fetched hourly on the server and falls back to the dated research snapshot.

## Technology and motion

The technology selector contains the original 39 items plus Rust and Blood. The five groups include 11 languages and 30 other technologies. Rust uses Simple Icons. Blood uses a Lucide droplet as a visual cue. The introduction shows a subset of eight technologies. Navigation follows Home, Work, About, Stack, Contact.

The portrait lights, availability indicator and logo strip animate automatically, even when the operating system requests reduced motion. The name and reading transitions start after hydration. The desktop 3D card still requires a click. Native project disclosures, the navigation links and a text version of all five technology categories remain available without JavaScript.

## Production project

Git remote: https://github.com/ahkurdev/Protofolio (main).
Vercel project: portofolio, team allans-projects-f2f44acb.
Production domain: https://ahkur.my.id. The existing Vercel project is connected to this repository so future main-branch pushes can deploy automatically. The site origin defaults to this domain and can be overridden with NEXT_PUBLIC_SITE_URL. Local .vercel metadata and authentication files are ignored.
