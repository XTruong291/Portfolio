# Nguyễn Xuân Trường — Portfolio

A bilingual English / Vietnamese portfolio built with React, TypeScript, Vite, Tailwind CSS, Framer Motion and Lucide React.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Build with `npm run build`, then check the production build with `npm run preview`. Deploy the generated `dist` directory to a static hosting service. No backend or environment variables are required.

## Edit your content

- `src/data.ts`: profile, project information, optional demo/repository URLs, screenshots and skill groups. Project text supports `en` and `vi`. Replace the three clearly labeled examples with your real work and set `isPlaceholder: false`. Add `demoUrl` and `repositoryUrl` to enable their links.
- `src/i18n.ts`: all translated interface text, introduction, education and experience. English is the default; the language selector stores the choice locally.
- `public/images`: original SVG placeholder artwork for the project cards and marquee. Replace these with your screenshots and update the paths in the project data. Decorative images from the reference use local SVG fallbacks when unavailable.
- `public/NguyenXuanTruong_CV.pdf`: replace this file to update the downloadable CV, keeping the filename or updating `profile.cv`.
- `src/styles.css`: design, layout and responsive rules. Theme uses #0C0C0C, Kanit, silver gradient headings and purple gradient buttons. Google Fonts requires network access; the site falls back to sans-serif.

Projects stack on desktop and flow normally on mobile. Reduced-motion preferences disable magnetic, scroll-reveal and stacking motion. Contact links open the visitor's mail application. External project/demo links should be full HTTPS URLs.
