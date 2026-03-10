# Donatus Zagla — Portfolio Website

A professional portfolio website built with **Angular 21** (standalone components, SCSS).

## Features
- Dark / Light theme toggle (persists via localStorage, respects OS preference on first visit)
- Fully responsive (mobile, tablet, desktop)
- Single-page layout with smooth scrolling
- Sections: Hero, About, Skills, Experience, Projects, Contact
- IBM Plex fonts for a clean, professional typographic system

## Getting Started

### Prerequisites
- Node.js >= 18.19 (Node 20+ recommended; Angular 21 supports up to Node 24)
- npm >= 9

### Install & Run
```bash
npm install
npm start
```
Open [http://localhost:4200](http://localhost:4200) in your browser.

### Build for Production
```bash
npm run build:prod
```
Output will be in `dist/portfolio/browser/`. Upload this folder to any static hosting provider.

## Deployment Options
- **Netlify**: Drag and drop `dist/portfolio/browser/`, or connect your GitHub repo (build command: `npm run build:prod`, publish dir: `dist/portfolio/browser`).
- **Vercel**: Connect repo, set framework preset to Angular.
- **GitHub Pages**: Use `npx angular-cli-ghpages` after building.
- **Firebase Hosting**: `firebase init hosting` then `firebase deploy`.

## Customization
- Update personal content in each component's `.ts` file
- Modify the color palette in `src/styles.scss` under `:root` (light) and `[data-theme='dark']`
- Swap the `DZ` initials avatar in `hero.component.html` with a real `<img>` tag

## Project Structure
```
src/
  app/
    components/
      navbar/       — Fixed navigation bar with theme toggle + mobile menu
      hero/         — Landing section with name, role, CTA buttons
      about/        — Bio, personal details table, education cards
      skills/       — Categorised technical skill groups
      experience/   — Timeline work history + volunteering grid
      projects/     — Featured project cards with tech stack tags
      contact/      — Contact info cards + referee section
      footer/       — Minimal footer
    services/
      theme.service.ts  — Reactive dark/light theme (Angular signals)
  styles.scss       — Design tokens (CSS variables), global utilities
  index.html
  main.ts
```
