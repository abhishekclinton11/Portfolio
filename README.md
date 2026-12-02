# Abhishek Clinton | Portfolio

Personal portfolio site: https://abhishekclinton11.github.io/Portfolio/

Built with React, TypeScript and Vite, and deployed to GitHub Pages by the workflow in `.github/workflows/static.yml` on every push to `main`.

## Updating the content

All text on the site (summary, experience, projects, skills, education and contact details) lives in `src/content.ts`. Edit that file and push; the page layout reads from it.

- Résumé PDF: `public/` (the file name is set by `RESUME_FILE` in `src/content.ts`)
- Profile photo: `public/Profile.jpeg`
- Styles: `src/index.css`

## Run locally

```bash
npm install
npm run dev
```
