import myPic from "../assets/narayan.jpg";
import "./home.css";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "motion/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { ArrowDown, ArrowUpRight, Code2 } from "lucide-react";

const roles = [
  "Full Stack Developer",
  "Software Engineer",
  "AI Enthusiast",
  "Web Developer",
];

const technologies = [
  { name: "HTML5", icon: `${import.meta.env.BASE_URL}icons/html5.svg` },
  { name: "CSS3", icon: `${import.meta.env.BASE_URL}icons/css3.svg` },
  { name: "Java", icon: `${import.meta.env.BASE_URL}icons/java.svg` },
  { name: "React.js", icon: `${import.meta.env.BASE_URL}icons/react.svg` },
  { name: "JavaScript", icon: `${import.meta.env.BASE_URL}icons/javascript.svg` },
  { name: "Python", icon: `${import.meta.env.BASE_URL}icons/python.svg` },
];

export default function Home({ isNightMode }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedRole, setTypedRole] = useState(roles[0]);
  const [isDeletingRole, setIsDeletingRole] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const openResume = () => {
    setIsResumeOpen(true);
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (prefersReducedMotion) {
      setTypedRole(roles[0]);
      return undefined;
    }

    const currentRole = roles[roleIndex];
    const isRoleComplete = !isDeletingRole && typedRole === currentRole;
    const delay = isRoleComplete ? 1400 : isDeletingRole ? 38 : 82;
    const timeout = window.setTimeout(() => {
      if (isDeletingRole) {
        if (typedRole.length === 0) {
          setRoleIndex((index) => (index + 1) % roles.length);
          setIsDeletingRole(false);
        } else {
          setTypedRole((role) => role.slice(0, -1));
        }
      } else if (typedRole.length < currentRole.length) {
        setTypedRole(currentRole.slice(0, typedRole.length + 1));
      } else {
        setIsDeletingRole(true);
      }
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [isDeletingRole, prefersReducedMotion, roleIndex, typedRole]);

  useEffect(() => {
    let frameId = null;
    const updateScrollProgress = () => {
      if (frameId !== null) return;
      frameId = window.requestAnimationFrame(() => {
        const scrollableHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(
          scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0,
        );
        frameId = null;
      });
    };

    updateScrollProgress();
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    window.addEventListener("resize", updateScrollProgress);

    return () => {
      window.removeEventListener("scroll", updateScrollProgress);
      window.removeEventListener("resize", updateScrollProgress);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, []);

  useEffect(() => {
    if (!isResumeOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsResumeOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isResumeOpen]);

  return (
    <main
      id="home"
      className={`home ${isNightMode ? "night-mode" : "day-mode"}`}
    >
      <div
        className="scroll-progress"
        role="progressbar"
        aria-label="Page scroll progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(scrollProgress * 100)}
      >
        <span style={{ transform: `scaleX(${scrollProgress})` }} />
      </div>
      <div className="home-container">
        <motion.div
          className="hero-visual"
          initial={prefersReducedMotion ? false : { opacity: 0, x: -28, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-particles" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
          <div
            className="profile-pic"
          >
            <span className="profile-orbit profile-orbit-one" aria-hidden="true" />
            <span className="profile-orbit profile-orbit-two" aria-hidden="true" />
            <div className="profile-image-frame">
              <img src={myPic} alt="Narayan Sharma" />
            </div>
            <div className="tech-orbit">
              {technologies.map((technology, index) => {
                const angle = (index * 360) / technologies.length;
                return (
                  <div
                    className="tech-float"
                    key={technology.name}
                    role="img"
                    aria-label={technology.name}
                    style={{
                      "--orbit-angle": `${angle}deg`,
                      "--orbit-counter-angle": `${-angle}deg`,
                    }}
                  >
                    <div className="tech-badge">
                      <img src={technology.icon} alt="" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="visual-caption">
            <span className="caption-dot" />
            Building thoughtful digital experiences
          </div>
        </motion.div>

        <motion.section
          className="intro"
          aria-labelledby="hero-title"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="welcome">WELCOME TO MY DIGITAL WORLD</p>
          <div className="availability-badge">
            <span className="availability-dot" />
            Open to Opportunities
          </div>
          <h1 className="hero" id="hero-title">
            Hey, I&apos;m <span className="hero-name">Narayan Sharma</span>
          </h1>
          <p className="hero-role">
            <Code2 aria-hidden="true" />
            <span>{typedRole}</span>
            <span className="typing-caret" aria-hidden="true" />
          </p>
          <p className="aboutme">
            I build modern web applications, explore artificial intelligence
            and turn creative ideas into practical digital experiences.
          </p>

          <div className="buttons">
            <button className="quote-btn resume-cta" type="button" onClick={openResume}>
              View My Resume <ArrowUpRight aria-hidden="true" />
            </button>
            <a className="quote-btn projects-cta" href="#projects">
              Explore My Projects <ArrowDown aria-hidden="true" />
            </a>
          </div>

          <div className="hero-footer">
            <div className="hero-socials" aria-label="Social profiles">
              <a
                href="https://github.com/Narayanscode"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
              >
                <FontAwesomeIcon icon={faGithub} aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/narayan-sharma-8b39852b4/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
              >
                <FontAwesomeIcon icon={faLinkedin} aria-hidden="true" />
              </a>
              <a
                href="https://leetcode.com/u/_narayan_sharma/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode profile (opens in a new tab)"
              >
                <Code2 aria-hidden="true" />
              </a>
            </div>
            <button className="connect-link" type="button" onClick={scrollToContact}>
              Let&apos;s connect <ArrowUpRight aria-hidden="true" />
            </button>
          </div>
        </motion.section>
      </div>
      <a className="scroll-cue" href="#projects">
        <span>Scroll to explore</span>
        <ArrowDown aria-hidden="true" />
      </a>
      {isResumeOpen && createPortal(
        <div
          className="resume-overlay"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setIsResumeOpen(false);
            }
          }}
        >
          <section
            className="resume-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-name"
          >
            <header className="resume-toolbar">
              <h2>My Resume</h2>
              <div>
                <a
                  className="resume-download"
                  href={`${import.meta.env.BASE_URL}Narayan_Sharma_Resume.docx`}
                  download="Narayan_Sharma_Resume.docx"
                >
                  Download Resume
                </a>
                <button
                  className="resume-close"
                  type="button"
                  onClick={() => setIsResumeOpen(false)}
                  aria-label="Close resume"
                >
                  ×
                </button>
              </div>
            </header>
            <article className="resume-page">
              <h1 id="resume-name">NARAYAN SHARMA</h1>
              <p className="resume-contact">
                +91-9858187555 | gopichandan555@gmail.com | Jammu, Jammu &amp;
                Kashmir
              </p>
              <p className="resume-links">LINKEDIN | LEETCODE | GFG | GITHUB</p>

              <h2>OBJECTIVE</h2>
              <p>
                Aspiring Full Stack Developer with hands-on experience in
                React.js, Next.js, TypeScript, Firebase, Java, Python, and
                MySQL. Completed a MERN full stack internship and built
                AI-powered and responsive web applications. Eager to contribute
                to innovative software development teams.
              </p>

              <h2>INTERNSHIP</h2>
              <p>
                <strong>
                  Full Stack Software Developer (MERN) Intern – Blackbucks
                  Education Pvt. Ltd.
                </strong>
                <span className="resume-date">June 2026 – July 2026</span>
              </p>
              <ul>
                <li>
                  Completed a 12-week short-term internship with structured
                  training sessions, practical assignments, and project-based
                  learning focused on industry-relevant skills.
                </li>
              </ul>

              <h2>PROJECTS</h2>
              <h3>Health Assistant AI</h3>
              <p>
                <strong>Tech Stack:</strong> Next.js 15, TypeScript, Firebase,
                Google Gemini{" "}
                <span className="resume-date">September 2025 – December 2025</span>
              </p>
              <ul>
                <li>
                  Developed an AI-powered personal health assistant with an AI
                  health chatbot, symptom analyzer, medical report analysis,
                  health notes, and medication scheduling.
                </li>
                <li>
                  Implemented Firebase Authentication and Firestore for secure
                  user data management, along with server-side validation and
                  security headers.
                </li>
                <li>
                  Built an interactive dashboard for accessing AI-powered
                  health features and managing personal health information.
                </li>
              </ul>
              <h3>Personal Portfolio Website</h3>
              <p>
                <strong>Tech Stack:</strong> React.js, CSS, Bootstrap, GitHub
                Pages{" "}
                <span className="resume-date">June 2026 – August 2026</span>
              </p>
              <ul>
                <li>
                  Developed a responsive portfolio website to showcase
                  education, technical skills, projects, experience, and
                  contact information.
                </li>
                <li>
                  Designed an interactive, user-friendly interface using CSS
                  and Bootstrap and deployed it on GitHub Pages.
                </li>
                <li>
                  Demonstrated frontend development, responsive web design,
                  component-based development, and Git/GitHub deployment.
                </li>
              </ul>

              <h2>SKILLS</h2>
              <p>
                <strong>Tech Skills:</strong> React.js, Next.js, TypeScript,
                Java, Python, HTML, CSS, Bootstrap, MySQL, Firebase (Firestore),
                Git, GitHub, GitHub Pages
              </p>
              <p>
                <strong>Languages Known:</strong> English, Hindi
              </p>

              <h2>EDUCATION</h2>
              <p>
                <strong>
                  B.Tech in Computer Science and Engineering
                </strong>
                <span className="resume-date">2023 – 2027</span>
                <br />
                Sri Venkateswara College of Engineering and Technology,
                Chittoor, Andhra Pradesh. CGPA: 7.5 out of 10.
              </p>
              <p>
                <strong>Class XII – J &amp; K Board (English Medium)</strong>
                <span className="resume-date">2023</span>
                <br />
                Score: 79%
              </p>
              <p>
                <strong>Class X – J &amp; K Board (English Medium)</strong>
                <span className="resume-date">2021</span>
                <br />
                Score: 70%
              </p>

              <h2>CERTIFICATIONS</h2>
              <ul>
                <li>
                  12-Week Short-Term Internship in Full Stack Software
                  Developer (MERN) – Blackbucks Education Pvt. Ltd.
                </li>
                <li>Getting Started with Artificial Intelligence</li>
              </ul>

              <h2>ACHIEVEMENTS</h2>
              <ul>
                <li>Participated in Smart India Hackathon 2025.</li>
              </ul>
            </article>
          </section>
        </div>,
        document.body
      )}
    </main>
  );
}
