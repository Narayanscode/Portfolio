# Narayan Sharma Portfolio

[![Live Portfolio](https://img.shields.io/badge/Live-Portfolio-0A66C2?style=for-the-badge)](https://narayanscode.github.io/Portfolio/)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![GitHub Pages](https://img.shields.io/badge/Deployed-GitHub%20Pages-181717?style=for-the-badge&logo=github&logoColor=white)](https://narayanscode.github.io/Portfolio/)

A responsive, interactive personal portfolio built with React and Vite. It brings together my profile, education, coding profiles, technical skills, certifications, projects, resume, and contact options.

## Live Website

[https://narayanscode.github.io/Portfolio/](https://narayanscode.github.io/Portfolio/)

## Portfolio Sections

- **Home:** Introduction with rotating roles, profile image, an in-page resume preview and download, and a contact action
- **Education:** Interactive education history for undergraduate, higher-secondary, and secondary studies
- **Coding Profiles:** Links to LinkedIn, GitHub, LeetCode, GeeksforGeeks, and HackerRank
- **Skills:** HTML, CSS, React, Node.js, Express, Python, C++, Java, MySQL, MongoDB, TensorFlow, scikit-learn, Streamlit, PHP, and Git
- **Certifications:** Certificate cards with enlarged previews and credential links
- **Projects:** Portfolio website and Health Assistant AI, with source and live-site links
- **Contact:** Email, phone, LinkedIn, and a FormSubmit contact form

The interface includes a light/dark theme toggle, responsive navigation with a mobile menu, and pointer-responsive background effects on supported desktop devices.

## Featured Projects

### Health Assistant AI

An AI-powered personal health assistant built with Next.js 15, TypeScript, Firebase, Google Gemini, Tailwind CSS, and Shadcn/UI. The public homepage is viewable without signing in; Google sign-in is required for personal health features.

- AI health chatbot and symptom analysis
- Medical report analysis
- Medication scheduling and health notes
- Firebase authentication and Firestore data management

**Links:** [Live website](https://health-assistant-ai-ashen.vercel.app/) · [Source code](https://github.com/Narayanscode/Health-Ai-Assistant-/tree/main/Health-Assistant-AI-main)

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

The Vite base path is configured for the GitHub Pages project URL `/Portfolio/`.

- Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.
- To deploy the current local checkout manually instead, run:

```powershell
npm run deploy
```

The manual command builds the site and publishes `dist` to the `gh-pages` branch. For the Actions workflow, set the repository's Pages source to **GitHub Actions** under **Settings → Pages**.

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

