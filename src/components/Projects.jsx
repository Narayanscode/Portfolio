import './projects.css'; // Include the custom styles
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { faGlobe } from '@fortawesome/free-solid-svg-icons';
import { faCheckCircle, faSpinner } from '@fortawesome/free-solid-svg-icons';

import pro6 from '../assets/pro6.png';
import healthAiAssistant from '../assets/healthAiAssistant.png';

const projectsData = [
  {
    title: "Portfolio Website",
    technologies: ["React JS", "HTML", "CSS", "JSX"],
    description:
      "A sleek and responsive portfolio website built with React JS, showcasing my projects, skills, and experiences. It is optimized for all devices, offering a smooth and engaging user experience.",
    githubLink: "https://github.com/Narayanscode/Portfolio",
    deploymentLink: "https://narayanscode.github.io/Portfolio/",
    status: "Completed",
    image: pro6,
  },
  {
    title: "Health Assistant AI 🏥🤖",
    technologies: ["Next.js 15", "TypeScript", "Firebase", "Google Gemini", "Tailwind CSS", "Shadcn/UI"],
    description:
      "AI-powered personal health assistant built with Next.js 15, Firebase, and Google Gemini. The public homepage previews the project; Google sign-in protects personal health features and data.",
    githubLink: "https://github.com/Narayanscode/Health-Ai-Assistant-/tree/main/Health-Assistant-AI-main",
    deploymentLink: "https://health-assistant-ai-ashen.vercel.app/",
    status: "Completed",
    image: healthAiAssistant,
  },
];

const getStatusIcon = (status) => {
  switch (status) {
    case "Completed":
      return (
        <FontAwesomeIcon
          icon={faCheckCircle}
          className="icon-status-completed-icon"
          title="Completed"
        />
      );
    case "In Progress":
      return (
        <FontAwesomeIcon
          icon={faSpinner}
          className="status-progress-icon"
          spin
          title="In Progress"
        />
      );
    default:
      return null;
  }
};

const Projects = ({ isNightMode }) => {
  return (
    <div
      id="projects"
      className={`projects-container ${isNightMode ? "night-mode" : "day-mode"}`}
    >
      <h1>My Projects</h1>
      <div className="projects-grid">
        {projectsData.map((project, index) => (
          <div className="project-card" key={index}>
            <img
              src={project.image}
              alt={project.title}
              className="project-image"
              loading="lazy"
              decoding="async"
            />
            <h2>{project.title}</h2>
            <div className="technologies">
              {project.technologies.map((tech, idx) => (
                <p key={idx} className="tech-chip">
                  {tech}
                </p>
              ))}
            </div>
            <p className="short-description">{project.description}</p>
            <div className="project-icons">
              {project.githubLink && (
                <a
                  href={project.githubLink}
                  className="icon-link"
                  aria-label={`View ${project.title} source code on GitHub`}
                  title="View source code on GitHub"
                >
                  <FontAwesomeIcon
                    icon={faGithub}
                    className="icon-github-icon"
                    title="GitHub"
                  />
                </a>
              )}
              {project.deploymentLink && (
                <a
                  href={project.deploymentLink}
                  className="icon-link"
                  aria-label={`Open ${project.title} live website`}
                  title="Open live website"
                >
                  <FontAwesomeIcon
                    icon={faGlobe}
                    className="icon-deployment-icon"
                    title="Deployed Site"
                  />
                </a>
              )}
              <p className="status-icon">{getStatusIcon(project.status)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
