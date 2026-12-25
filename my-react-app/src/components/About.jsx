import { BriefcaseBusiness, GraduationCap, SquareTerminal } from "lucide-react";

export function About({ openTerminal }) {
  return (
    <section id="about" className="section wrap about" tabIndex={-1}>
      <div className="portrait">
        <img src="/portrait.webp" width="760" height="831" alt="Julkar Niene Shabab" loading="lazy" />
      </div>
      <div className="about-text">
        <h2>About Me</h2>
        <p>
          I'm a Junior System Engineer at Schertech (SCT Bangla) and a Computer Science and Engineering
          graduate from United International University, with hands-on experience in Linux administration,
          server configuration, application deployment, and infrastructure automation.
        </p>
        <p>
          My experience includes setting up Ubuntu server environments, deploying full-stack applications,
          configuring Nginx, Apache, PHP-FPM, PM2, and Soketi, managing database backups and recovery, and
          automating routine tasks using Bash and systemd. I also work with Docker and Docker Compose in
          lab environments.
        </p>
        <div className="education">
          <BriefcaseBusiness aria-hidden="true" />
          <div>
            <p className="about-fact-label">Current role</p>
            <strong><a href="#experience">Junior System Engineer</a></strong>
            <p>Schertech (SCT Bangla)</p>
          </div>
        </div>
        <div className="education">
          <GraduationCap aria-hidden="true" />
          <div>
            <p className="about-fact-label">Education</p>
            <strong>BSc in Computer Science &amp; Engineering</strong>
            <p>United International University (UIU) · 2022–2026</p>
          </div>
        </div>
        <button className="text-button" onClick={openTerminal}>
          <SquareTerminal size={20} /> Explore in terminal <kbd>Ctrl K</kbd>
        </button>
      </div>
    </section>
  );
}
