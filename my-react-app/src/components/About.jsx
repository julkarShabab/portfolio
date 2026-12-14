export function About() {
  return (
    <section id="about" className="about-section" tabIndex={-1}>
      <div className="portfolio-container about-panel">
        <div className="about-summary">
          <h2>About Me</h2>
          <p>
            I’m a CSE graduate with a Data Science major and a System Engineer Intern
            at Schertech. In my Ubuntu Server labs, I’ve hosted Angular, React, PHP, and
            Laravel apps, configured Nginx reverse proxies, and run multiple PHP versions
            side by side with PHP-FPM. I use Bash and systemd timers to automate MariaDB
            backups and work with Linux users, permissions, services, and cron.
          </p>
          <p>
            Building full-stack apps helps me trace failures from the browser through
            the API to the Linux server. I’ve deployed apps on Vercel, Render, and
            Railway, used Neon for database hosting, and documented setup and API
            behaviour in READMEs and API specs.
          </p>
        </div>

        <div className="about-facts">
          <div className="about-fact">
            <h3>Current role</h3>
            <p className="about-fact-title">
              <a href="#experience">System Engineer Intern</a>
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
