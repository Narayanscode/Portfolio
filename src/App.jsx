import { useState, useEffect } from 'react';
import Header from './components/Header';
import Home from './components/Home';
import CombinedComponent from './components/CombinedComponent';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import './App.css';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material'; // Import MUI ThemeProvider
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  const [isNightMode, setIsNightMode] = useState(true
  ); // Track night mode state

  useEffect(() => {
    const handlePointerMove = (event) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 2;
      const y = (event.clientY / window.innerHeight - 0.5) * 2;
      document.documentElement.style.setProperty("--scene-x", `${x * 18}px`);
      document.documentElement.style.setProperty("--scene-y", `${y * 14}px`);
      document.documentElement.style.setProperty("--scene-rx", `${y * -4}deg`);
      document.documentElement.style.setProperty("--scene-ry", `${x * 5}deg`);
    };

    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  // Define MUI light and dark themes
  const lightTheme = createTheme({
    palette: {
      mode: 'light', // Light mode
    },
  });

  const darkTheme = createTheme({
    palette: {
      mode: 'dark', // Dark mode
    },
  });

  // Toggle night mode
  const toggleNightMode = () => {
    setIsNightMode((prevMode) => !prevMode);
  };

  // Apply night mode on body using effect
  useEffect(() => {
    if (isNightMode) {
      document.body.classList.add("night-mode");
    } else {
      document.body.classList.remove("night-mode");
    }
  }, [isNightMode]);
  return (
    <ThemeProvider theme={isNightMode ? darkTheme : lightTheme}>
      <CssBaseline /> {/* This ensures the global styles (background, text color) are applied */}
      <div className={`portfolio-app ${isNightMode ? "night-mode" : "day-mode"}`}>
        <div className="scene-background" aria-hidden="true">
          <div className="scene-haze scene-haze-one" />
          <div className="scene-haze scene-haze-two" />
          <div className="scene-orb scene-orb-one" />
          <div className="scene-orb scene-orb-two" />
          <div className="scene-orb scene-orb-three" />
          <div className="scene-ring scene-ring-one" />
          <div className="scene-ring scene-ring-two" />
          <div className="scene-cube" aria-hidden="true">
            <span className="scene-cube-face scene-cube-front" />
            <span className="scene-cube-face scene-cube-back" />
            <span className="scene-cube-face scene-cube-right" />
            <span className="scene-cube-face scene-cube-left" />
            <span className="scene-cube-face scene-cube-top" />
            <span className="scene-cube-face scene-cube-bottom" />
          </div>
          <div className="scene-beam scene-beam-one" />
          <div className="scene-beam scene-beam-two" />
          <div className="scene-grid" />
          <div className="scene-stars scene-stars-one" />
          <div className="scene-stars scene-stars-two" />
        </div>
        <Header isNightMode={isNightMode} toggleNightMode={toggleNightMode} />
        <Home isNightMode={isNightMode}/>
        <CombinedComponent isNightMode={isNightMode}/>
        <Skills isNightMode={isNightMode}/>
        <Certifications isNightMode={isNightMode}/>
        <Projects isNightMode={isNightMode}/>
        <Contact  isNightMode={isNightMode}/>
      </div>
    </ThemeProvider>
  );
}

export default App;
