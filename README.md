# eugensong.github.io

Personal portfolio — data engineering work, projects, and resume.

**Live:** [https://eugensong.github.io/](https://eugensong.github.io/)

## Stack

Plain HTML, CSS, and vanilla JavaScript. No frameworks, no build step —
what's in the repo is what ships.

- Dark-first design with a light theme toggle (persisted to `localStorage`)
- Single scrolling page: experience, featured data projects, project archive, skills, contact
- Inline SVG icons, system-quality typography (Inter + JetBrains Mono)
- Scroll reveals via `IntersectionObserver`, disabled for `prefers-reduced-motion` and no-JS visitors

## Local preview

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy

Push to `master` — GitHub Pages serves the repo root directly (`.nojekyll` present).

© 2026 Eugene Song. All rights reserved.
