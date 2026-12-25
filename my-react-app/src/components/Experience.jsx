import { BriefcaseBusiness } from "lucide-react";

const positions = [
  {
    title: "Junior System Engineer",
    dates: "Dec 2026 – Present",
    type: "Full-time",
    tasks: [
      "Deploy Angular and Laravel applications on Ubuntu Server, from frontend builds and environment setup to database migrations, seed data and file permissions.",
      "Configure Nginx reverse proxies, PHP-FPM services and Soketi for real-time WebSocket connections.",
      "Trace failed deployments and database connection issues using service logs and Linux command-line tools.",
    ],
  },
  {
    title: "System Engineer Intern",
    dates: "Sep 2026 – Nov 2026",
    type: "Internship",
    tasks: [
      "Deployed an internal assessment platform with Angular, Fastify and MySQL, running the API with PM2 behind Nginx.",
      "Hosted Angular, React, PHP and Laravel lab applications on one server. Configured separate PHP-FPM versions and path-based routing in Nginx.",
      "Restored MariaDB dumps into a separate database and reconnected the application to verify recovery.",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="section wrap" tabIndex={-1}>
      <h2>Experience</h2>
      <div className="work-layout">
        <div className="employer">
          <div className="job-mark">
            <BriefcaseBusiness size={25} />
          </div>
          <div>
            <h3>Schertech (SCT Bangla)</h3>
            <p>Dhaka, Bangladesh · On-site</p>
          </div>
        </div>
        <div className="timeline">
          {positions.map((role) => (
            <article key={role.title} className="position">
              <h3>{role.title}</h3>
              <p className="dates">
                {role.dates} · {role.type}
              </p>
              <ul className="bullet-list">
                {role.tasks.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
