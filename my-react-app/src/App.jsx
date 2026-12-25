import { useState, useEffect } from "react";
import { About } from "./components/About";
import { Certifications } from "./components/Certifications";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { Leadership } from "./components/Leadership";
import { Skills } from "./components/Skills";
import { Terminal } from "./components/Terminal";
import "./App.css";

function App() {
  const [showTerminal, setShowTerminal] = useState(false);

  const [skills, setSkills] = useState(() =>
    location.hash.startsWith("#skill-")
      ? [location.hash.slice(7)]
      : []
  );

  function showSkill(id) {
    setSkills([id]);
  }

  const openTerminal = () => setShowTerminal(true);

  useEffect(() => {
    function handleKey(e) {
      if (
        (e.ctrlKey || e.metaKey) &&
        e.key.toLowerCase() === "k" &&
        !document.querySelector(".case-study")
      ) {
        e.preventDefault();
        setShowTerminal((shown) => !shown);
      }
    }

    const id = location.hash.slice(1);

    if (id) {
      requestAnimationFrame(() =>
        document
          .getElementById(
            id === "other-projects" ? "projects" : id
          )
          ?.scrollIntoView({
            behavior: "instant",
          })
      );
    }

    window.addEventListener("keydown", handleKey);

    return () =>
      window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <>
      <a className="skip" href="#about">
        Skip introduction
      </a>

      <Header openTerminal={openTerminal} />

      <main>
        <Hero
          openTerminal={openTerminal}
          onSkill={showSkill}
        />

        <About openTerminal={openTerminal} />

        <Experience />

        <Skills
          selected={skills}
          onSelect={setSkills}
        />

        <Projects />

        <Certifications />

        <Leadership />
      </main>

      <Contact />

      {showTerminal && (
        <Terminal
          onDismiss={() => setShowTerminal(false)}
        />
      )}
    </>
  );
}

export default App;