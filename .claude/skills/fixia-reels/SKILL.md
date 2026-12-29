---
name: fixia-reels
description: Plan, write and render fast Hinglish animated reels and Shorts (3D toy characters, cartoon story comedy, kinetic tech explainers, neon product launches) for FIXIA, FIXIA GMS and other local-business apps. Use this whenever the user asks for a reel, short, Instagram video, ad video, explainer video, character animation, viral hook, reel script, or says "make a video like these", even if they do not name a style.
---

# FIXIA reels

Make reels that hold attention because something changes every second and the joke or number pays off. The styles here were studied from four Hindi Shorts channels the user likes. Borrow the grammar: pacing, structure, caption behaviour. Make characters, scripts, logos and jokes our own. Copying another creator's cast, script, brand pill or voice can get the account reported and makes FIXIA look like a clone.

## What the user has already rejected

- Stock footage of foreign actors with Hindi labels on top
- Slow computer voice reading ad copy
- Template-looking cards, stock-ad grading, generic motion
- Anything that feels like an advert before it feels like entertainment

## Pick the style

Read `references/styles.md` for the measured details of the one you pick.

| Style | Use it for | Length |
|---|---|---|
| A. 3D toy cast | Product jokes, tips, comparisons. The default: the engine here renders it | 25–40 s |
| B. Story comedy | A money problem with a twist, two recurring neighbours | 60–100 s |
| C. System explainer | "How does X work" for a famous thing | 60–120 s |
| D. Neon launch | News, speed, before and after, new feature | 30–45 s |

The bundled engine has been built and tested for style A only. B, C and D are documented well enough to build new scenes or a new renderer, so allow time for that and tell the user it is a first attempt.

Reach clue: at the time of study, the most viewed samples were B and C (about 574 thousand and 1.3 million views), while the sampled A-style channel mostly had under 1,500. Channels differ in size, so this is a hint, not proof. It suggests the look does not carry a reel; the story does. When using A, give it a B-style story: a person, an exact rupee amount, a twist.

## Workflow

1. **Write the script first** using `references/scripts.md`. Show it to the user if they want a say; the joke matters more than the render.
2. **Create a project**: `bash scripts/setup.sh <dir>`. It copies the engine and the working Rahul example.
3. **Edit `beats.json`**: one spoken line per beat, 8–14 beats. `say` is Devanagari for the voice, `words` is the on-screen Hinglish. Prefix a word with `*` for the yellow sticker and join words with `_`.
4. **Voice**: ask for the user's own recording first, one file per line, saved as `vo/<id>.wav`. A real voice always wins. Otherwise run `voice.py`. The generator sometimes adds nonsense after a line ends, so transcribe every clip; fix it with `"trim": <seconds>` or another `"seed"` on that beat. Never clone a creator's or any person's voice without their consent.
5. **`python timeline.py`** makes `timeline.json` and `audio.wav`. Voice length sets every cut, so pictures land on words.
6. **Edit `scene.js`**: one `case` per beat. Everything is a pure function of time, so any frame can be rendered alone.
7. **`node render.js preview 0.3,0.75`** and look at `preview.jpg`. Fix it before a full render.
8. **`node render.js full`**, in the background, writes `reel.mp4`. Delete `frames/` after any edit, or old frames stay.
9. **Check it**: pull frames from the finished mp4, and transcribe the audio to confirm the words are understandable. Say plainly that you cannot judge by ear how natural the voice sounds.

## Rules that make it work

- **First frame is already the punch.** No logo, no fade-in. A contradiction plus a face or object, within 1.5 s.
- **Change something every 1–2 s**: world colour, camera, character, or a slam. Colour changes signal a new thought.
- **One idea on screen.** One title or tile, one or two characters, one or two emoji. Captions show 1–3 words at a time.
- **Every noun gets a picture** at the moment it is spoken. "Salary" shows money flying off, not a talking head.
- **Safe area**: keep all text between y 230 and y 1440, and keep the right 230 px clear of small text. Instagram's buttons, audio strip and caption cover the rest. Titles sit at y 235–450, captions near y 1290. Show the FIXIA pill only at the end.
- **Faces carry the comedy**: exaggerate brows, eyes and arms; make the listener react.
- **End with one ask**: a question people can answer in one word or number. Put the DM keyword in the caption, not on screen, because two asks weaken both.
- **Loop**: let the last line connect back to the first.

## Truth rules

- Show only features GMS really has. Reminders are one tap, not automatic; there is no fingerprint machine link yet.
- Use demo data, never a real member's name or phone. Mark unbuilt apps "Sample design".
- Rupee amounts, laws and rules need a source checked that day. No made-up results or customers.
- Voices are synthetic unless recorded, so tell the user to use Instagram's AI label where it applies.

## FIXIA cast

- **Bhaiya**: gym owner. Green tracksuit, cap, beard, whistle. Patient, then sly.
- **Rahul**: member who never pays. Orange striped vest, white headband. Shameless and lovable.
- **Fixi**: green cube with one big eye, drawn from the FIXIA mark. Appears only when the problem gets solved.

Reuse them. A recurring cast is what makes people follow. Add one new customer character per business, such as salon, dukaan or coaching.

## Engine quick reference (`scripts/engine.js`)

- `toy({skin,shirt,pants,shoes,hair:'curl|flat|cap',beard,mus,band,tank,stripe,zip,whistle,fat})` makes a character.
- `pose(toy,t,{x,z,ry,mood:'ok|happy|sad|angry|shock|sly',arms:'idle|up|hips|point|phone|shrug|fist|wave',talk,jump,look})`; pass two arm names for left and right.
- `world(color)`, `camera(pos,look)`, `board()` for signs and phones, `coin()`, `group()` for props.
- Overlays: `slam`, `tile`, `emo`, `caps`, `lines`, `flash`, `confetti`. Each takes seconds since it began.
- Sound cues in `beats.json`: `["hit",0.5]` plays halfway through the line. Available: hit, pop, ding, boing, coins, count.
- `examples/rahul/` needs two app screenshots at `assets/list.png` and `assets/remind.png` (390:844 portrait), taken from GMS in demo mode. Leave out screens that show phone numbers.
