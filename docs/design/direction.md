# FIXIA design direction: bugs, fixed

## Idea
FIXIA has "fix" in its name. So the site opens
with a bug: a pixel beetle made of 3D blocks, on black. Press "Squash the bug",
or wait a moment, and it bursts, orange floods the screen, and the same blocks
rebuild as the FIXIA mark. It plays once. The blocks then take a new form for
each service.

- Line: **Your business has bugs. We fix them.**
- Closing question: **What's bugging you?**
- Voice: plain, quick, a little cheeky. No jargon, no claim we cannot show.

## System
| Token | Value | Use |
|---|---|---|
| Black | `#050505` | Main ground |
| Fire | `#FF4A1C` | Actions, active things, full-screen moments. Black text on it, never white |
| White | `#FFFFFF` | Type on black, reading sections |
| Coal | `#171717` | Raised areas on black |

- Anybody for display: its letters stretch, and that stretch is the type
  signature. Inter for reading, IBM Plex Mono for data, Kalam only for the
  handwritten notes.
- Square edges, 12 columns, hairlines only between list rows.

## Motion rules
Scroll drives the story. Each scene shows one thing:
1. The bug bursts, orange floods in, the FIXIA mark is built.
2. Each project gets a full screen. The real site scrolls inside a laptop and a phone.
3. Handwritten notes become a tidy app.
4. The gym app screens fan out.
5. Four giant words stretch: Talk, See, Try, Own.

Tapes are the only looping motion. Reading sections stay still. Reduced motion
shows finished states. The 3D is plain WebGL2 with no library.

## Layout rules
New layouts start from the phone and add columns from 700, 861 and 1100px.
Content stops widening at 1720px. Lists of phones and ideas swipe on small
screens and become grids on large ones. Check 320px to 2560px and landscape.

## Images
Never show a flat screenshot on its own. Projects appear in `scene()` from
`src/parts.js`, on a ground colour taken from the client's own site.
`{id}-long-d` and `{id}-long-m` are tall captures of the best sections of each
live site, with popups and floating widgets hidden. One Shot uses a single
screen because its live page shows club data. `gym-*` are app screens from the
FIXIA GMS public page.

## Pages
| Page | Job | Opening form |
|---|---|---|
| Home | Say what FIXIA does, prove it, start a conversation | Bug to mark, then project scenes |
| Work + 7 project pages | Show real, open-able projects | None: the work is the image |
| Services + 7 service pages | Help people find the right thing to build | One form per service |
| Products | FIXIA GMS with real screens and prices, next ideas, planning tools | None: the app screens are the image |
| Process | What happens, in order | Loop |
| Studio (`/about`) | Who you work with and what we promise | Mark |
| Pricing | How price works, outside costs | None |
| Estimator, Ideas, Results, Solution builder | Working tools, same logic, new interface | None |
| Questions, Contact, 404 | Answer, convert, recover | 404 shows the bug |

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
