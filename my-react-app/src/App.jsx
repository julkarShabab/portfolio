import { About } from './components/About';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects, OtherProjects } from './components/Projects';
import { Leadership } from './components/Leadership';
import { Resume } from './components/Resume';
import { Skills } from './components/Skills';

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <OtherProjects />
        <Certifications />
        <Leadership />
        <div className="closing-section">
          <div className="portfolio-container closing-panel">
            <Contact />
            <Resume />
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
