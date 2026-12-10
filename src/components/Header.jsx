import { useState } from "react";
import { Link } from "react-scroll";
import { createPortal } from "react-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBriefcase,
  faCertificate,
  faCode,
  faEllipsisV,
  faEnvelope,
  faGraduationCap,
  faHouse,
  faMoon,
  faSun,
} from "@fortawesome/free-solid-svg-icons";
import { IconButton } from "@mui/material"; // Import MUI components
import './header.css';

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
  return (
    <header className={`header ${isNightMode ? 'night-mode' : 'day-mode'}`}>
      <div className="header-left">
        <h1 className="portfolio-name">PORTFOLIO</h1>
        <IconButton onClick={toggleNightMode} color="inherit">
          <FontAwesomeIcon  className="faicon" icon={isNightMode ? faSun : faMoon} /> {/* Toggle between Sun and Moon icon */}
        </IconButton>
      </div>

      <div className="header-right">
        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <ul>
            {navigationLinks.map(({ to, label }) => (
              <li className="effect" key={to}>
                <Link to={to} smooth={true} duration={500}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Menu Button */}
        <IconButton
          className="mobile-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          color="inherit"
        >
          <FontAwesomeIcon icon={faEllipsisV} />
        </IconButton>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && createPortal(
          <div className="mobile-menu-overlay" onClick={() => setIsMenuOpen(false)}>
            <nav className="mobile-nav" onClick={(e) => e.stopPropagation()}>
              <span
                className="mobile-nav-close"
                onClick={() => setIsMenuOpen(false)}
              >
                &times;
              </span>
              <ul>
                {navigationLinks.map(({ to, label, icon }) => (
                  <li key={to}>
                    <Link
                      to={to}
                      smooth={true}
                      duration={500}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <FontAwesomeIcon icon={icon} className="nav-link-icon" aria-hidden="true" />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>,
          document.body
        )}
      </div>
    </header>
  );
}
