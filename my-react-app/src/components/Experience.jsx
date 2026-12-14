export function Experience() {
  return (
    <section id="experience" className="experience-section" tabIndex={-1}>
      <div className="portfolio-container">
        <h2>Work Experience</h2>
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
              Set up an internal assessment platform built with Fastify, Angular,
              and MySQL on Ubuntu Server using the team’s deployment guide. Installed
              prerequisites, configured <code>.env</code>, generated application secrets,
              built the app, and set up the database. Ran the API with PM2 behind Nginx.
            </li>
            <li>
              Deployed Angular, React (Vite), PHP, and Laravel lab apps on Ubuntu Server
              using Nginx and PHP-FPM. Installed dependencies, built production bundles,
              and resolved build errors.
            </li>
            <li>
              Ran multiple PHP versions as separate PHP-FPM services and configured
              Nginx to route each site to the version it required. This kept legacy and
              newer applications running on the same server.
            </li>
            <li>
              Configured Nginx to proxy requests from a specific URL path to a local
              backend, handling forwarded headers and the URL path prefix.
            </li>
            <li>
              Tested MariaDB recovery with a PHP app hosted through Nginx. Created a
              dump with <code>mariadb-dump</code>, restored it into a separate database,
              and switched the app to the restored copy.
            </li>
          </ul>
        </article>
      </div>
    </section>
  );
}
