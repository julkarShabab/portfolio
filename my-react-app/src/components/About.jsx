export function About() {
  return (
    <section id="about" className="about-section" tabIndex={-1}>
      <div className="portfolio-container about-panel">
        <div className="about-summary">
          <h2>About Me</h2>
          <p>
           I'm a Junior System Engineer at Schertech (SCT Bangla) and a Computer Science and Engineering graduate from United International University, with hands-on experience in Linux administration, server configuration, application deployment, and infrastructure automation.
          </p>
          <p>
            My experience includes setting up Ubuntu server environments, deploying full-stack applications, configuring Nginx, Apache, PHP-FPM, PM2, and Soketi, managing database backups and recovery, and automating routine tasks using Bash and systemd. I also work with Docker and Docker Compose in lab environments.
          </p>
        </div>

        <div className="about-facts">
          <div className="about-fact">
            <h3>Current role</h3>
            <p className="about-fact-title">
              <a href="#experience">Junior System Engineer</a>
            </p>
            <p>Schertech (SCT Bangla)</p>
          </div>

          <div className="about-fact">
            <h3>Education</h3>
            <p className="about-fact-title">BSc in Computer Science &amp; Engineering</p>
            <p>United International University (UIU) · 2022–2026</p>
          </div>
        </div>
      </div>
    </section>
  );
}
