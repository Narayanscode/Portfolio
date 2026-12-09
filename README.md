# Narayan Sharma Portfolio

[![Live Portfolio](https://img.shields.io/badge/Live-Portfolio-0A66C2?style=for-the-badge)](https://narayanscode.github.io/Portfolio/)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)

A responsive personal portfolio built with React and Vite to showcase Narayan Sharma's profile, education, experience, skills, certifications, coding profiles, projects, and contact information.

## Live Website

[https://narayanscode.github.io/Portfolio/](https://narayanscode.github.io/Portfolio/)

## Highlights

- Responsive single-page portfolio
- Education and professional experience
- Technical skills and coding profiles
- Internship and certification records
- Project cards with live and source-code links
- Downloadable resume
- GitHub Pages deployment

## Technologies

- React
- Vite
- JavaScript
- CSS
- Material UI
- Font Awesome
- GitHub Pages
- ESLint

## Local Development

Requirements: Node.js 18 or newer and npm.

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production Build

```powershell
npm run build
npm run preview
```

## Deployment

The repository uses the `gh-pages` npm package to publish the Vite `dist` directory:

```powershell
npm run deploy
```

This runs `npm run build` first and pushes the generated site to the `gh-pages` branch. GitHub Pages should be configured to serve from:

- **Source:** Deploy from a branch
- **Branch:** `gh-pages`
- **Folder:** `/ (root)`

The Vite base path is configured as `/Portfolio/` in `vite.config.js`.

## Project Structure

```text
src/
  assets/       Images and downloadable certificates
  components/  Portfolio sections and component styles
  App.jsx       Application layout and theme state
  main.jsx      React entry point
public/         Public files such as resume and favicon
```

## Internship

- **Organization:** Blackbucks Education Pvt. Ltd.
- **Program:** 12-Week Short-Term Internship in Full Stack Software Developer (MERN)
- **Duration:** 1 June 2026 to 31 July 2026
- **Certificate ID:** BBEDP2026SIP00080
- **Certificate Date:** 4 August 2026

