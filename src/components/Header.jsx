import { useEffect, useState } from "react";
import { Link } from "react-scroll";
import { createPortal } from "react-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faBars,
  faBriefcase,
  faCertificate,
  faCode,
  faEnvelope,
  faGraduationCap,
  faHouse,
  faMoon,
  faSun,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { IconButton } from "@mui/material";
import "./header.css";

const navigationLinks = [
  { to: "home", label: "Home", icon: faHouse },
  { to: "education", label: "Education & Experience", icon: faGraduationCap },
  { to: "skills", label: "Skills", icon: faCode },
  { to: "certifications", label: "Certifications", icon: faCertificate },
  { to: "projects", label: "Projects", icon: faBriefcase },
  { to: "contact", label: "Contact", icon: faEnvelope },
];

export default function Header({ isNightMode, toggleNightMode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    const updateScrollState = () => {
      const activeLine = window.scrollY + Math.min(150, window.innerHeight * 0.2);
      const currentSection = navigationLinks.reduce((active, { to }) => {
        const section = document.getElementById(to);
        return section && section.getBoundingClientRect().top + window.scrollY <= activeLine
          ? to
          : active;
      }, "home");
      const isAtPageEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 1;

      setIsScrolled(window.scrollY > 24);
      setActiveSection(isAtPageEnd ? "contact" : currentSection);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  const hireMeLink = (className, onClick) => (
    <Link
      to="contact"
      href="#contact"
      smooth={true}
      duration={500}
      offset={-72}
      className={`hire-me ${className}`}
      onClick={onClick}
    >
      <span>Hire Me</span>
      <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
    </Link>
  );

  return (
    <header
      className={`header ${isNightMode ? "night-mode" : "day-mode"} ${isScrolled ? "scrolled" : ""}`}
    >
      <div className="header-inner">
        <div className="header-left">
          <h1 className="portfolio-name">PORTFOLIO</h1>
        </div>

        <nav className="desktop-nav" aria-label="Main navigation">
          <ul>
            {navigationLinks.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  href={`#${to}`}
                  smooth={true}
                  duration={500}
                  offset={-72}
                  className={activeSection === to ? "active" : ""}
                  onClick={() => setActiveSection(to)}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <IconButton
            className="theme-toggle"
            onClick={toggleNightMode}
            aria-label={isNightMode ? "Switch to light theme" : "Switch to dark theme"}
            aria-pressed={isNightMode}
            color="inherit"
          >
            <FontAwesomeIcon icon={isNightMode ? faSun : faMoon} />
          </IconButton>
          {hireMeLink("desktop-hire-me")}
          <IconButton
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-controls="mobile-navigation"
            aria-expanded={isMenuOpen}
            color="inherit"
          >
            <FontAwesomeIcon icon={isMenuOpen ? faXmark : faBars} />
          </IconButton>
        </div>
      </div>

      {createPortal(
        <div
          className={`mobile-menu-overlay ${isMenuOpen ? "is-open" : ""}`}
          aria-hidden={!isMenuOpen}
          onClick={closeMenu}
        >
          <nav
            id="mobile-navigation"
            className={`mobile-nav ${isNightMode ? "night-mode" : "day-mode"}`}
            aria-label="Mobile navigation"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="mobile-nav-close"
              type="button"
              onClick={closeMenu}
              aria-label="Close navigation menu"
            >
              <FontAwesomeIcon icon={faXmark} aria-hidden="true" />
            </button>
            <p className="mobile-nav-title">PORTFOLIO</p>
            <ul>
              {navigationLinks.map(({ to, label, icon }) => (
                <li key={to}>
                  <Link
                    to={to}
                    href={`#${to}`}
                    smooth={true}
                    duration={500}
                    offset={-72}
                    className={activeSection === to ? "active" : ""}
                    onClick={() => {
                      setActiveSection(to);
                      closeMenu();
                    }}
                  >
                    <FontAwesomeIcon
                      icon={icon}
                      className="nav-link-icon"
                      aria-hidden="true"
                    />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            {hireMeLink("mobile-hire-me", closeMenu)}
          </nav>
        </div>,
        document.body,
      )}
    </header>
  );
}
