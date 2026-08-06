# RAZANDRIMALALA Veloniaina Emilien — Portfolio

A modern, responsive bilingual (FR/EN) portfolio site built from a CV. It showcases
projects, expertise, profile, education and contact channels for a back-end focused
Full Stack developer based in Antananarivo.

- Live demo: <https://katsatsamy.github.io/Katsatsamy-Portfolio/>
- Repository: <https://github.com/Katsatsamy/Katsatsamy-Portfolio>
- Author: **RAZANDRIMALALA Veloniaina Emilien** (alias *Katsatsamy*)

---

## Highlights

- **Bilingual** content with a persistent FR/EN switcher (default: English).
- **Editorial design** with a sticky scroll progress bar, scroll-driven reveals,
  pointer glow and a circular scroll stamp.
- **Project showcase** with interactive filters, project cards and custom-made
  mock visuals for each project.
- **Profile section** with a circular photo, social and contact information.
- **Accessible**: semantic landmarks, focus states, reduced motion support and
  keyboard-friendly controls.
- **Downloadable CV** available as `public/CV_RAZANDRIMALALA_Emilien.pdf`.

## Tech stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite 8](https://vite.dev/) for the dev server and the production build
- [lucide-react](https://lucide.dev/) for the icon set
- [Oxlint](https://oxc.rs/) for linting
- Plain CSS (no framework) for the design system

## Project structure

```
.
├── public/
│   ├── CV_RAZANDRIMALALA_Emilien.pdf   # résumé available for download
│   ├── profile-photo.jpg               # portrait used in the profile section
│   ├── favicon.svg                     # VE favicon
│   └── icons.svg
├── src/
│   ├── App.tsx                         # main component with all sections
│   ├── App.css                         # design system and section styles
│   ├── main.tsx                        # React entry point
│   └── index.css                       # global tokens (colors, fonts, body)
├── index.html
├── package.json
└── tsconfig*.json
```

## Getting started

### Prerequisites

- Node.js 18 or higher
- pnpm (recommended) or npm/yarn

### Install and run

```bash
# install dependencies
pnpm install

# start the dev server
pnpm dev

# build for production
pnpm build

# preview the production build locally
pnpm preview

# run the linter
pnpm lint
```

The dev server runs on <http://localhost:5173> by default; the production preview
runs on <http://localhost:4173>.

## Customisation tips

- Update the project list, skills and education in `src/App.tsx` (`projects`,
  `skillGroups`, `education` constants).
- Edit the translation table at the top of `src/App.tsx` to add or adjust
  English strings.
- Tweak the design tokens (colors, fonts) in `src/index.css`.
- Replace `public/profile-photo.jpg` and
  `public/CV_RAZANDRIMALALA_Emilien.pdf` with your own assets.

## Deployment

The repository is a static site, so any static host works:

```bash
pnpm build
# then deploy the contents of the `dist/` folder
```

For GitHub Pages, you can wire up a workflow that builds the project and
publishes `dist/` to the `gh-pages` branch.

## License

The source code is released under the MIT License. Feel free to fork and adapt it
for your own portfolio. Photo and résumé assets belong to
RAZANDRIMALALA Veloniaina Emilien — please replace them before publishing your
own version.
