# ABTalks — Redesign Concept

A mobile-first redesign of the ABTalks 60-day build challenge, built for the
"Redesign ABTalks" hackathon brief. Plain HTML/CSS/JS static site — no build
step, no framework, so it runs anywhere and deploys in one command.

## Route map

```
/
/dashboard
/day/12
```

Each is a real folder with its own `index.html`, so they work as clean URLs
on any static host without extra routing config.

## The one idea: Streak Freeze + the Streak Stack

The brief's core mechanic is a *streak* — but real streak products (Duolingo,
GitHub) all learn the same lesson: a rigid streak that resets to zero on one
bad night quietly trains students to give up entirely after their first miss,
which is exactly the wrong lesson for students already juggling college.

**Streak Freeze**: every 10 days of the challenge, a student banks one
automatic freeze. Miss a night and a freeze is spent silently instead of the
whole streak resetting — visible on the dashboard as a shield badge, and on
the calendar as a distinct tile state instead of a hidden system rule.

**The Streak Stack** (visual signature): instead of a flat heatmap grid, each
day of proof-of-work is treated as a physical card. The landing hero shows
the top card of a real 3D stack (CSS `perspective` + `transform-style:
preserve-3d`, tilts on pointer move / drifts gently on touch devices). The
dashboard calendar is 60 small cards that flip in 3D to reveal their status.
The day page opens one card fully. It's the same object at three sizes,
which is what makes the "proof" language in the brief feel physical rather
than just a progress bar.

## Edge cases handled

- **No streak yet** — `streak.current: 0` renders a cooled-down flame icon
  and swaps the encouragement copy (see `dashboard/index.html`, `is-cold`
  class), rather than showing a broken "0-day streak" as if it were an
  achievement.
- **Missed days** — the calendar distinguishes *missed* (red) from *frozen*
  (violet, protected by Streak Freeze) from *future* (locked), so a gap in
  the log reads as information, not just a blank.
- **Empty activity / empty profile** — `Recent activity` and `rank` are
  driven by the mock data: if `recentActivity` is empty or `user.rank` is
  `null`, the UI shows an explicit empty state with a next action, instead
  of an empty table or a `null` on screen.

All of this is driven by one file, `assets/data/mock.json` — edit the numbers
there and every screen re-renders accordingly (no other code changes needed).

## Run locally

No build step. Any static file server works:

```bash
python3 -m http.server 8080
# or
npx serve .
```

Then open `http://localhost:8080/`. (Opening `index.html` directly via
`file://` won't work — the pages `fetch()` the mock JSON, which browsers
block over `file://`.)

## Deploy (for your submission's live URL)

**Vercel**
```bash
npm i -g vercel   # if you don't have it
vercel --prod
```
No config needed — Vercel serves each folder's `index.html` at its clean path.

**Netlify**
```bash
npm i -g netlify-cli
netlify deploy --prod --dir .
```

Either way, your three URLs will resolve as:
```
https://<your-deployment>/
https://<your-deployment>/dashboard
https://<your-deployment>/day/12
```

## File structure

```
/
├── index.html              → route /
├── dashboard/index.html    → route /dashboard
├── day/12/index.html       → route /day/12
└── assets/
    ├── css/base.css        → design tokens, layout, components
    ├── css/stack.css       → the Streak Stack 3D system
    ├── js/app.js            → tilt, reveal-on-scroll, count-up, tile flip
    └── data/mock.json       → all content — the only file you need to edit
```
