import { About } from './components/About';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects, OtherProjects } from './components/Projects';
import { Resume } from './components/Resume';
import { Skills } from './components/Skills';

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Certifications />
        <OtherProjects />
        <About />
        <Resume />
        <Contact />
      </main>
    </>
  );
}

export default App;
