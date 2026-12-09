# Narayan Sharma Portfolio

[![Live Portfolio](https://img.shields.io/badge/Live-Portfolio-0A66C2?style=for-the-badge)](https://narayanscode.github.io/Portfolio/)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![GitHub Pages](https://img.shields.io/badge/Deployed-GitHub%20Pages-181717?style=for-the-badge&logo=github&logoColor=white)](https://narayanscode.github.io/Portfolio/)

A responsive personal portfolio built with React and Vite. It presents my profile, education, technical skills, certifications, coding profiles, projects, downloadable resume, and contact links.

## Live Website

[https://narayanscode.github.io/Portfolio/](https://narayanscode.github.io/Portfolio/)

## Portfolio Sections

- **Home:** Introduction, rotating roles, profile image, resume viewer, and contact action
- **Education:** Undergraduate education and academic history
- **Coding Profiles:** LinkedIn, GitHub, LeetCode, GeeksforGeeks, and HackerRank
- **Skills:** React, Node.js, Express, Java, Python, C++, MySQL, MongoDB, TensorFlow, and more
- **Certifications:** Certificate cards with full-size previews and credential links
- **Projects:** Portfolio website and Health Assistant AI
- **Contact:** Email, phone, LinkedIn, and FormSubmit contact form

## Featured Projects

### Health Assistant AI

An AI-powered personal health assistant built with Next.js 15, TypeScript, Firebase, Google Gemini, Tailwind CSS, and Shadcn/UI.

- AI health chatbot and symptom analysis
- Medical report analysis
- Medication scheduling and health notes
- Firebase authentication and Firestore data management

**Links:** [Live website](https://health-assistant-ai-ashen.vercel.app/) · [Source code](https://github.com/Narayanscode/Health-Ai-Assistant-)

### Portfolio Website

A responsive React portfolio deployed with GitHub Pages.

**Links:** [Live website](https://narayanscode.github.io/Portfolio/) · [Source code](https://github.com/Narayanscode/Portfolio)

## Tech Stack

- React 18
- Vite 5
- JavaScript and JSX
- CSS
- Material UI
- Font Awesome
- GitHub Pages
- ESLint

## Recent Highlight

Completed a 12-week **Short-Term Internship in Full Stack Software Developer (MERN)** with Blackbucks Education Pvt. Ltd. from 1 June 2026 to 31 July 2026.

## Local Development

Requirements: Node.js 18 or newer and npm.

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`.

## Production Commands

```powershell
npm install
npm run lint
npm run build
npm run preview
```

## Deployment

The portfolio is configured for the GitHub Pages project URL `/Portfolio/`.

To publish the current branch manually:

```powershell
npm run deploy
```

This runs the production build and pushes `dist` to the `gh-pages` branch. The repository also includes a GitHub Actions workflow for automatic deployment to GitHub Pages after changes are pushed to `main`.

In the GitHub repository settings:

1. Open **Settings → Pages**
2. Set **Source** to **GitHub Actions**
3. Push the changes to `main`

## Project Structure

```text
src/
  assets/       Portfolio images, project assets, and certificates
  components/   Portfolio sections and component styles
  App.jsx       Application layout and theme toggle
  main.jsx      React entry point
public/         Resume, favicon, and public assets
.github/
  workflows/    GitHub Pages deployment workflow
```

