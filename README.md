# mitchou10.github.io

Personal Data/AI portfolio built with React + Vite, deployed on GitHub Pages.

## Live

- Site: https://mitchou10.github.io

## Stack

- React 19
- Vite 8
- Tailwind CSS 4
- shadcn/ui primitives (Card, Badge, Separator, Button) with cva, clsx and tailwind-merge
- Lucide React (icons)
- JetBrains Mono (self-hosted through Fontsource)

## Features

- One-page portfolio with a terminal look: hero, search, about, experience, projects, skills, contact
- FR / EN: browser language detection, language toggle, choice kept in `localStorage`
- Keyword search over the whole portfolio (Ctrl+K / Cmd+K): case and accent insensitive, every word must match
- `llms.txt`, `llms-full.txt` and `llms-full.fr.txt`, generated from the same content as the page
- macOS-style window title bar on Safari (preview it anywhere with `?titlebar=mac`)
- App version shown in the footer, linked to its GitHub release

## Editable content

Everything shown on the page lives in `src/content/`, no JSX to touch:

- `shared.js`: facts that do not depend on the language (links, experiences with dates and stack, project ids)
- `en.js` and `fr.js`: texts, one file per language, same structure

Experience example (`shared.js`), its bullets are in `en.js` and `fr.js` under `experiences.<id>`:

```js
{
  id: 'dtnum',
  company: "Ministère de l'Intérieur - DTNUM",
  role: 'Lead Data Scientist',
  start: '2024-12',
  end: null,
  location: 'Paris, France',
  tech: ['Python', 'PyTorch', 'Kubernetes'],
}
```

The `llms*.txt` files are rebuilt from these files by `scripts/generate-llms.mjs` on every `npm run dev` and
`npm run build`. They are not committed.

## Run locally

```bash
npm install
npm run dev
```

Build production:

```bash
npm run build
npm run preview
```

## Docker

```bash
make docker-build
make docker-dev
make docker-watch
make docker-debug
make docker-down
```

App runs on http://localhost:5173.

## App version

The version shown in the footer comes from `package.json`:

- source: `package.json` -> `version`
- build injection: `vite.config.js` via `import.meta.env.VITE_APP_VERSION`

It is bumped by release-please when a release pull request is merged. For a local change, update `package.json` and
restart `npm run dev` (or rebuild Docker).

## Project structure

```text
scripts/
	generate-llms.mjs        builds public/llms*.txt from src/content
src/
	components/
		Navbar.jsx           navigation, search shortcut, language toggle
		sections/            Hero, Search, About, Experience, Projects, Skills, Contact, Footer
		terminal/            TerminalWindow (title bar) and Prompt
		icons/               brand icons (GitHub, LinkedIn)
		ui/                  shadcn primitives
	content/                 shared.js, en.js, fr.js
	i18n/                    language provider and useLanguage hook
	lib/                     search engine, browser detection, class-name helper
	App.jsx
	main.jsx
	index.css                Tailwind 4 entry, theme tokens
```

## Deployment GitHub Pages

Deployment is handled by GitHub Actions on the main branch.

Quick checklist:

1. Settings -> Pages -> Source = GitHub Actions
2. Deploy workflow is green after push
3. Hard-refresh your browser after release
