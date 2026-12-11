<div align="center">

# Personal Portfolio

Personal portfolio built with Next.js (App Router) + TypeScript + Tailwind CSS, two-column layout inspired by [brittanychiang.com](https://brittanychiang.com).

</div>

## 🛠 Installation & Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000 (if port 3000 is busy, Next.js automatically switches to 3001 and reports it in the terminal).

## 🚀 Building and Running for Production

```bash
npm run build
npm start
```

## 🎨 Color Reference

Declared in `src/app/globals.css`.

| Color | Hex |
|---|---|
| Charcoal | `#1b1c1e` |
| Charcoal Soft | `#24262a` |
| Cream | `#f4f0e8` |
| Cream Muted | `#9c9a96` |
| Terracotta | `#d1703f` |

## What to edit in `src/data/portfolio.ts`

Any field marked `// TODO` is sample data — replace with real data:

- `profile.name`, `profile.role`, `profile.summary`, `profile.about` — name, role, one-sentence tagline in the left column, and the longer bio for the About section (falls back to `summary` if `about` is unset).
- `socialLinks` — list of links (GitHub, etc.). An empty array `[]` hides this block entirely.
- `cvUrl` — path to your CV file (see "Adding project images and a CV" below). Leave empty `""` to hide the CV link.
- `skills` — array of skill groups, each with `category` and `items` (chip list). Customize freely; an empty array `[]` hides the "Skills" section entirely.
- `projects` — each project has `name`, `problem`, `myRole`, `tech`, and optional `result`, `demoUrl`, `githubUrl`. An empty array `[]` hides the "Featured Projects" section entirely.
- `experience` — each item has `role`, `company`, `period`, `description`, optional `tech`. An empty array `[]` hides the "Experience" section entirely.
- `contact` — `email` and/or `message`. Leave both empty/`undefined` to hide the "Contact" section entirely.

The "About" section always shows (uses `profile.about` or `profile.summary`). Other sections hide automatically when their data is empty.

Also update `title`/`description`/`openGraph` in `src/app/layout.tsx`.

## Adding project images and a CV

Place files in the `public/` directory (e.g. `public/cv.pdf`, `public/projects/project-1.png`), then:

- CV: set `cvUrl = "/cv.pdf"` in `src/data/portfolio.ts`.
- Project images: `Project` has no image field yet — if needed, add an `imageUrl` field to the `Project` type and render it with `next/image` in `src/components/sections.tsx`.

## Deploying to Vercel

1. Push this repo to GitHub (create a new repo, add remote, push the current branch).
2. Go to https://vercel.com, choose **Add New Project**, and connect the GitHub repo you just created.
3. Vercel automatically detects this as a Next.js project — no build configuration needed.
4. Push to the production branch (usually `main`) for Vercel to auto-deploy.

## Check commands

```bash
npm run lint       # ESLint
npx tsc --noEmit   # Type-check
npm run build      # Production build
```
