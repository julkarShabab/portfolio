export function Experience() {
  return (
    <section id="experience" className="experience-section" tabIndex={-1}>
      <div className="portfolio-container">
        <h2>Experience</h2>
        <article className="experience-card">
          <header className="experience-header">
            <div>
              <h3>System Engineer Intern</h3>
              <p>Schertech (SCT Bangla)</p>
            </div>
            <p><time dateTime="2026-09">Sep 2026</time> – Present</p>
          </header>
          <ul>
            <li>
              Set up an internal Angular and Fastify assessment platform on Ubuntu Server,
              running the API with PM2 behind an Nginx reverse proxy.
            </li>
            <li>
              Deployed Angular, React, and Laravel applications in the lab and configured
              separate PHP-FPM services so legacy and newer sites could run side by side.
            </li>
            <li>
              Practiced MariaDB recovery by restoring a dump into a separate database and
              switching a lab application to the restored copy.
            </li>
          </ul>
        </article>
      </div>
    </section>
  );
}
