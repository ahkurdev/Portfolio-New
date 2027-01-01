# Ahmad Kurniawan portfolio

## Welcome and language selection

The opening uses a single centered greeting on graphite. The first and last phrases stay longer to frame the sequence. The panel lifts from the bottom edge to reveal the portfolio. A tap, click, scroll or Escape skips the sequence and Tab goes straight to keyboard navigation. The globe in the header opens a two-column list of native language names. The check marks the current choice. Arabic mirrors the layout while names, the technology marquee and email addresses retain their original direction.

## Identity and audience

Ahmad Kurniawan, Full-Stack Developer, Lampung, Indonesia. A personal portfolio for engineering teams, recruiters, and collaborators. The supplied build brief is the design source; repository READMEs establish project facts.

## Design read

A Dark Luminous developer portfolio in a precise, interactive visual language. ENERGY 2 / RHYTHM 3 / MOTION 2. Professional, independent, technical. Medium energy with confident scale. The revised September 13 brief supersedes the original flat monochrome direction.

## Palette

Near-black #050505 canvas, #090909 surfaces, #0d0d0d elevated graphite, translucent white hairlines, #a3a3a3 secondary text, #fafafa primary text. White light is the accent: soft portrait illumination and luminous project edges. Natural color remains in lightly desaturated photographs, project screenshots, and technology logos. UI chrome stays neutral. Dark presentation is explicitly requested by the owner.

## Typography

Geist for its compact neutral grotesk proportions and readable engineering detail. Geist Mono for small project indices and technology metadata only. Large tightly tracked name, fluid section titles, comfortable paragraph line-height. Maximum two families. Uppercase limited to the name and short metadata.

## Composition and rhythm

Wide margins, an asymmetric portrait-led hero, a compact live-data strip, broad project case studies, a quieter text entry for TaskFlow, a portrait identity card beside profile prose, capabilities as ruled rows, then a typographic contact close. Hairline divisions and aligned indices repeat as an editorial motif. Project imagery depicts actual software; absent screenshots are replaced by clearly named architecture diagrams, never fabricated interfaces.

## Responsive states

Small screens use a labelled compact menu, a separate portrait composition, wrapping metadata, sequential projects, and a static identity card. No pinned project stacks on mobile. Content-driven breakpoints around 720 and 1050px. Targets at least 44px, meaningful focus outlines, 320px minimum viewport support.

## Motion and purpose

Shared timing: fast 180ms, normal 450ms, slow 700ms; controlled ease-out. SplitText establishes the name once; BlurText introduces the statement once; RotatingText cycles disciplines briefly, then settles. ScrollFloat and ScrollReveal lightly guide reading. ScrollStack adds desktop chapter depth without changing scroll ownership. LogoLoop is a curated technology strip with pause and reduced-motion support. AnimatedNumber uses real GitHub counts on entry. GooeyNav identifies the current section with restrained monochrome movement. ClickSpark is limited to copy feedback. Lanyard identifies the person in About, with lazy desktop interaction and static fallbacks. All primary content remains visible when JavaScript or motion is unavailable.

## Technique decisions

Lucide arrows indicate external navigation; copy/check icons communicate clipboard state; menu/close icons operate navigation. Portrait masking blends the supplied cutout into soft studio-style white illumination. Desaturation preserves real image information. One translucent navigation surface uses blur for separation while scrolling. Project frames receive luminous edges to distinguish software evidence from surrounding prose. Hover briefly increases light on actions. The About badge uses dark silver material with a restrained reflection. CSS glow tokens prevent arbitrary values. Rounded corners stay small. Larger whitespace separates chapters; tighter metadata keeps evidence together.

## Anti-motifs

No colorful gradients, RGB neon, glass repetition, fake terminal, background grid, bento repetition, fictional metrics, testimonials, skill percentages, or generic sales copy. Avoid uniform cards and animation spectacle. White illumination is purposeful identity, not a decorative effect on every element.

## Evidence

Research snapshots in research/ are retrieved public sources, not build instructions. GitHub profile and Hikalist, Calories, TaskFlow READMEs inspected on 2026-09-12. Sinar Mulyo has live routes and explicitly marked example content, so no adoption or traffic claims. Statistics are server-fetched with a dated verified snapshot fallback.

## Owner-directed revision, September 14

Replace the redundant four-column technology list with a five-category interactive selector and a detailed icon-based toolkit panel. All 39 technologies come from the owner's supplied screenshot. Keep the neutral surfaces and small natural icon colors. A compact continuous logo rail anchors the section. The owner explicitly requests motion on by default, including in an OS reduced-motion environment; provide a persistent explicit pause control instead. Navigation follows the content order: Home, Work, About, Stack, Contact.

## Portfolio review, January 1, 2027

The current composition keeps the dark portrait direction and Geist pair. These implementation choices supersede the corresponding September layout notes.

- Set the name in mixed case to keep both lines legible at phone widths. The introduction states the role, location and platforms once. The white action leads straight to the work. The green point identifies the availability statement.
- Place a silver arc behind the portrait and a fine elliptical path across the jacket. They separate the silhouette from the dark background and frame the face without adding a second caption. Short landscape screens use the side-by-side composition.
- Use separate springs so the portrait follows the pointer first and the orbit trails it. At the edge, the portrait settles at 9 px horizontally and 6 px vertically. The two arcs share a target of 17 px horizontally and 11 px vertically with 1.5 degrees of rotation. Touch gestures scroll the page normally.
- Use the same portrait crop and silver name panel for both badge states. The preview sways gently from the strap. The interactive card turns toward the cursor and rises in an arc as it is pulled sideways. Resistance increases near the edges. The release velocity carries into the swing. Leave room for the corners to pass beyond the panel and fade out the hint during a drag.
- Keep the eight technology marks monochrome under the portrait. The full selector retains color to help locate a specific tool. Rust and Blood are the two additions to the original 39 entries.
- Lead with the real Sinar Mulyo image. Expandable rows let readers compare three other projects before opening technical details. Keep the repository links visible with every disclosure closed. GitHub counts follow the work.
- The lights travel behind the head and in front of the jacket in a 16-second orbit. The availability dot pulses gently and the technology rail scrolls continuously. These effects, the name introduction, navigation, reading transitions and count-up run even when the system requests reduced motion. The desktop badge remains interactive on request. Keep its static version visible while the 3D assets load and restore it on WebGL failure.
