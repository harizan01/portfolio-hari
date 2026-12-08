# portfolio-hari

Personal site of Harikrishnan P R, DevOps engineer — live at https://harikrishnanpr.vercel.app

React 19 + Vite + Tailwind 3 + framer-motion, deployed by Vercel from `main`.

## Edit the content

All copy lives in [`src/data/profile.js`](src/data/profile.js): hero text, stats, the career "pipeline" stages,
projects, skills, certs. Components in `src/components/` only handle layout, so a résumé update is usually a
change to that one file plus `public/resume.pdf`.

## Run locally

```bash
npm ci
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run lint
```

## Notes

- `public/og.png` is the 1200×630 link preview (LinkedIn, WhatsApp, Slack). Regenerate it after big hero changes.
- Fonts: Inter, Inter Tight, Instrument Serif, JetBrains Mono (Google Fonts, linked in `index.html`).
- Motion respects the OS "reduce motion" setting.
