import { ArrowDown, FileText, Github, Linkedin } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="hero-section" tabIndex={-1}>
      <div className="hero-container">
        <div className="hero-left">
          <h1><span className="hero-name">Julkar Niene Shabab</span></h1>
          <p className="hero-role">System Engineer · Linux &amp; Infrastructure</p>
          <p className="hero-description">
            I deploy and troubleshoot web applications on Ubuntu, automate MariaDB
            backups, and build Bash tools for server monitoring.
          </p>
          <p className="hero-availability">
            Open to junior System Engineer and Linux Support roles in Dhaka.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="hero-button">
              View Infrastructure Projects <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a href="/Julkar_niene.pdf" target="_blank" rel="noopener" className="hero-button secondary">
              <FileText size={17} aria-hidden="true" /> View Résumé
            </a>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/julkarShabab" target="_blank" rel="noopener">
              <Github size={16} aria-hidden="true" /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/julkar-niene/" target="_blank" rel="noopener">
              <Linkedin size={16} aria-hidden="true" /> LinkedIn
            </a>
          </div>
        </div>

        <div className="hero-right">
          <img src="/PP.png" alt="Julkar Niene Shabab" className="hero-photo" />
        </div>
      </div>
    </section>
  );
}
