export function Experience() {
  return (
    <section id="experience" className="experience-section" tabIndex={-1}>
      <div className="portfolio-container">
        <h2>Work Experience</h2>

        <article className="experience-card">
          <header className="experience-header">
            <div>
              <h3>Schertech (SCT Bangla)</h3>
              <p className="experience-employer">
                Dhaka, Bangladesh · On-site
              </p>
            </div>
          </header>

          {/* Current full-time position */}
          <div className="experience-role">
            <header className="experience-header">
              <div>
                <h3>Junior System Engineer</h3>
                <p className="experience-employer">Full-time</p>
              </div>

              <p className="experience-dates">
                <time dateTime="2026-12">Dec 2026</time> – Present
              </p>
            </header>

            <ul className="experience-highlights">
              <li>
                Configure Ubuntu server environments and perform end-to-end
                deployment of full-stack web applications.
              </li>

              <li>
                Deploy Angular and Laravel applications, including frontend
                builds, backend environment configuration, database setup,
                migrations, seeders and Linux permissions management.
              </li>

              <li>
                Configure Nginx reverse proxies, PHP-FPM services and
                Soketi for real-time WebSocket communication.
              </li>

              <li>
                Troubleshoot application deployment failures, service
                errors, database connectivity and server configuration
                issues using Linux command-line tools and service logs.
              </li>
            </ul>
          </div>

          {/* Previous internship */}
          <div className="experience-role">
            <header className="experience-header">
              <div>
                <h3>System Engineer Intern</h3>
                <p className="experience-employer">Internship</p>
              </div>

              <p className="experience-dates">
                <time dateTime="2026-09">Sep 2026</time> –{" "}
                <time dateTime="2026-11">Nov 2026</time>
              </p>
            </header>

            <ul className="experience-highlights">
              <li>
                Deployed an internal assessment platform built with
                Fastify, Angular, and MySQL on Ubuntu Server, running
                the backend API with PM2 behind Nginx.
              </li>

              <li>
                Deployed Angular, React, PHP, and Laravel lab applications
                using Nginx and PHP-FPM, resolving dependency, build,
                and file permission issues.
              </li>

              <li>
                Configured multiple PHP-FPM versions on a single server
                and implemented Nginx path-based reverse proxying with
                appropriate forwarded headers.
              </li>

              <li>
                Tested MariaDB backup and recovery using{" "}
                <code>mariadb-dump</code>, restoring backups into a
                separate database and validating application connectivity.
              </li>
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}