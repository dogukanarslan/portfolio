# Portfolio

A personal portfolio website built with [Next.js](https://nextjs.org/) (App Router), React, TypeScript, and Tailwind CSS. The resume content (name, role, about, socials, experience, education, projects) is loaded from `app/data.json` and rendered by reusable components.

## Tech Stack

- [Next.js](https://nextjs.org/) (App Router)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [react-feather](https://react-feather.netlify.app/) (icons)

## Getting Started

Requires Node.js.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — build for production
- `npm run start` — start the production server
- `npm run lint` — run ESLint

## Project Structure

- `app/page.tsx` — home page (hero, socials, experience, education, projects)
- `app/data.json` — portfolio data (name, role, about, socials, experience, education, projects)
- `app/Navbar.tsx` — navigation links (not currently used)
- `app/components/` — `Experience`, `Education`, `Projects`, `Card`
- `app/globals.css`, `app/design-tokens.css` — styling

## Customization

Edit the data in `app/data.json` to update the portfolio content.

## Deployment

The site is a static export deployed to GitHub Pages via `.github/workflows/deploy.yml`.
