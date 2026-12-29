# FIXIA design direction: bugs, fixed

## Idea
FIXIA has "fix" in its name. So the site opens with a bug: a pixel beetle made
of 3D blocks, crawling on black. Scroll, or press "Squash the bug", and it
bursts, orange floods the screen, and the same blocks rebuild as the FIXIA
mark. The blocks then take a new form for each service.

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
1. Bug to mark: the opening scene.
2. Mess to app: handwritten notes snap into a working screen.
3. The project reel moves sideways with the page on computers, by swipe on phones.
4. Giant words stretch as they cross the screen.
5. Pages wipe up into the next one where the browser supports it.

Reading sections stay still. Reduced motion shows finished states. The 3D is
plain WebGL2 with no library, pauses off screen, and falls back to an SVG.

## Pages
| Page | Job | Opening form |
|---|---|---|
| Home | Say what FIXIA does, prove it, start a conversation | Bug to mark |
| Work + 7 project pages | Show real, open-able projects | None: the work is the image |
| Services + 7 service pages | Help people find the right thing to build | One form per service |
| Products | Gym system in development, plus free planning tools | Dumbbell |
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
