export function Experience() {
  return (
    <section id="experience" className="experience-section" tabIndex={-1}>
      <div className="portfolio-container">
        <h2>Experience</h2>
        <article className="experience-card">
          <header className="experience-header">
            <div>
              <h3>System Engineer Intern</h3>
              <p className="experience-employer">Schertech (SCT Bangla)</p>
            </div>
            <p className="experience-dates"><time dateTime="2026-09">Sep 2026</time> – Present</p>
          </header>
          <ul className="experience-highlights">
            <li>
              Deployed an internal Angular and Fastify assessment platform on Ubuntu Server
              with PM2 and an Nginx reverse proxy.
            </li>
            <li>
              Deployed Angular, React, and Laravel lab apps and ran multiple PHP versions
              side by side using separate PHP-FPM services.
            </li>
            <li>
              Restored a MariaDB dump into a separate database and switched a lab app
              to the restored copy.
            </li>
          </ul>
        </article>
      </div>
    </section>
  );
}
