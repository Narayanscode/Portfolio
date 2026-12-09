import myPic from "../assets/narayan.jpg";
import "./home.css";
import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";

export default function Home({ isNightMode }) {
  const texts = [
    "Software Engineer",
    "AI Enthusiast",
    "Web Developer",
    "Tech Explorer",
  ];
  const [currentText, setCurrentText] = useState(texts[0]);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const profileRef = useRef(null);

  const handleProfileMove = (event) => {
    if (!profileRef.current || isMobile) return;
    const rect = profileRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    profileRef.current.style.setProperty("--tilt-x", `${x * 12}deg`);
    profileRef.current.style.setProperty("--tilt-y", `${y * -12}deg`);
  };

  const resetProfileTilt = () => {
    if (!profileRef.current) return;
    profileRef.current.style.setProperty("--tilt-x", "0deg");
    profileRef.current.style.setProperty("--tilt-y", "0deg");
  };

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
    const interval = setInterval(() => {
      setCurrentText((prevText) => {
        const currentIndex = texts.indexOf(prevText);
        const nextIndex = (currentIndex + 1) % texts.length;
        return texts[nextIndex];
      });
    }, 3000);

    const handleResize = () => setIsMobile(window.innerWidth <= 768);

    window.addEventListener("resize", handleResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", handleResize);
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
      <div className={`home-container ${isMobile ? "mobile" : ""}`}>
        <div
          className="profile-pic"
          ref={profileRef}
          onMouseMove={handleProfileMove}
          onMouseLeave={resetProfileTilt}
        >
          <span className="profile-orbit profile-orbit-one" aria-hidden="true" />
          <span className="profile-orbit profile-orbit-two" aria-hidden="true" />
          <img src={myPic} alt="Narayan Sharma" />
        </div>

        <section className="intro">
          <h2 className="welcome">Welcome to my portfolio website!</h2>
          <h1 className="hero">
            Hey folks, I'm <span className="hero2">{currentText}</span>
          </h1>
          <h2 className="aboutme">
            I am Narayan Sharma, a passionate Software Engineer in the making
            with interests in AI, Web Development, and building creative
            projects.
          </h2>

          <div className="buttons">
            <button className="quote-btn" type="button" onClick={openResume}>
              View My Resume
            </button>
            <button className="quote-btn" type="button" onClick={scrollToContact}>
              Connect
            </button>
          </div>
        </section>
      </div>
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
