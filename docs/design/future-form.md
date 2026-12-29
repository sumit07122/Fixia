# FIXIA design direction: FUTURE / FORM

## Idea
FIXIA takes a rough idea and gives it a working form. The site shows this
literally. One field of small blocks starts scattered and assembles into the
FIXIA mark, then into a browser window, a phone, a dashboard, a network. Same
blocks, new form. This is the brand signature and the only heavy effect.

- Line: **Rough idea. Working form.**
- Promise: we work out what your business needs, then design and build it.
- Voice: plain words, short sentences, no jargon, no claim we cannot show.

## System
| Token | Value | Use |
|---|---|---|
| Obsidian | `#111512` | Primary ground, all page openings, footer |
| Cloud | `#F6F7F3` | Reading and work sections |
| Electric Lime | `#C6FF4D` | One action or one active thing per view. Never text on Cloud |
| Graphite | `#242B26` | Raised areas on Obsidian |
| Sage Grey | `#8D9B91` | Secondary text on Obsidian, blocks. On Cloud use `#56625A` for contrast |

- Space Grotesk for display, Inter for reading, IBM Plex Mono only for data
  (prices, counts, addresses).
- 12 columns, square edges, hairlines only between real list rows.
- The lime block is the interface signature: it sits in every main button and
  marks the active row.

## Motion rules
1. Blocks assemble on load and when a service is chosen.
2. Statement text fills as you read it.
3. Project images reveal once.
4. Buttons lean slightly to the pointer.
5. Pages cross-fade where the browser supports it.

Everything else is still. Reduced motion shows the finished state. The 3D is
plain WebGL2 with no library, pauses off screen, and falls back to an SVG.

## Pages
| Page | Job | Opening form |
|---|---|---|
| Home | Say what FIXIA does, prove it, start a conversation | Scatter to mark |
| Work + 7 project pages | Show real, open-able projects | None: the work is the image |
| Services + 7 service pages | Help people find the right thing to build | One form per service |
| Products | Gym system in development, plus free planning tools | Dumbbell |
| Process | What happens, in order | Loop |
| Studio (`/about`) | Who you work with and what we promise | Mark |
| Pricing | How price works, outside costs | None |
| Estimator, Ideas, Results, Solution builder | Working tools, same logic, new interface | None |
| Questions, Contact, 404 | Answer, convert, recover | 404 stays scattered |

## Kept
`/api/inquiry`, `/api/generate-ideas`, `/api/generate-solution`, the inquiry
fields and honeypot, all URL parameters between tools, `ideas-data.js`,
analytics events, security headers, every existing page URL.

## Removed
- Case study figures and client quotes that nobody could verify.
- The scripted chat bubble: the "What do you run?" search does its job better.
- The savings calculator, whose results had no source.

## How pages are built
`node src/build.js` writes the HTML files from `src/`. No dependencies. Edit
`src/`, never the generated pages. CI runs `node src/build.js --check`.
