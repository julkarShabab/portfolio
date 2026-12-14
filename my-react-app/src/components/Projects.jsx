import { ExternalLink, FileText, Github } from "lucide-react";

const infrastructureProjects = [
  {
    title: "Linux Server Health Monitor",
    description: "Built a Bash monitor that checks CPU, memory, disk, SSH, and Nginx. It publishes status and usage history through Nginx and sends Telegram alerts when the status changes or recovers.",
    bullets: [
      "Runs health checks and refreshes the dashboard on separate systemd timers.",
      "Checks filesystem and inode usage, failed SSH logins, HTTP endpoints, and MariaDB.",
      "Records CPU, RAM, and disk usage for 24-hour history charts.",
    ],
    screenshot: "/projects/health-monitor-dashboard.webp",
    architectureImage: "/architecture/linux server.svg",
    tags: ["Bash", "Ubuntu Server", "systemd", "Nginx"],
    githubUrl: "https://github.com/julkarShabab/linux-health-monitor",
  },
  {
    title: "MariaDB Manager",
    description: "Built a Bash utility that schedules MariaDB backups, checks compressed dumps, and restores databases. Backups are kept for seven days.",
    bullets: [
      "Creates compressed dumps with mariadb-dump and checks their gzip integrity.",
      "Uses a persistent systemd timer so missed backup runs can catch up.",
      "Reads credentials from a protected .my.cnf and guards against dropping system databases.",
    ],
    architectureImage: "/architecture/mariadb-architecture.svg",
    tags: ["Bash", "MariaDB", "gzip", "systemd timers"],
    githubUrl: "https://github.com/julkarShabab/mariadb-manager",
  },
];

const applicationProjects = [
  {
    title: "Life OS · Personal AI System",
    description: "A personal dashboard for tracking tasks and expenses and asking questions about spending.",
    bullets: [
      "Implemented JWT authentication and REST endpoints for tasks and expenses.",
      "Built spending visualizations with Chart.js and natural-language queries with Groq.",
      "Designed the PostgreSQL schema for the connected modules.",
    ],
    architectureImage: "/architecture/lifeos_architecture_flow.svg",
    tags: ["React", "Chart.js", "FastAPI", "PostgreSQL"],
    githubUrl: "https://github.com/julkarShabab/Personal-ai-system",
  },
  {
    title: "AI Job Tracking System",
    description: "A job application tracker that analyzes job descriptions, matches CVs, and drafts cover letters.",
    bullets: [
      "Extracts requirements, experience, company, and salary from job descriptions with an LLM API.",
      "Parses PDF and DOCX résumés and saves job data in Supabase.",
    ],
    architectureImage: "/architecture/jobtracker_architecture_flow.svg",
    tags: ["React", "Tailwind CSS", "FastAPI", "Supabase", "Groq"],
    githubUrl: "https://github.com/julkarShabab/job-tracking-automation",
  },
  {
    title: "Team Hub · Collaborative Workspace",
    description: "A workspace for team goals, action items, announcements, members, and analytics.",
    bullets: [
      "Enforces Admin and Member permissions across the UI and API.",
      "Supports Kanban drag-and-drop, optimistic updates, and real-time collaboration.",
      "Includes JWT authentication, email invitations, file uploads, and Swagger API documentation.",
    ],
    architectureImage: "/architecture/team_hub_architecture_flow.svg",
    tags: ["Next.js", "Express", "PostgreSQL", "Prisma", "Socket.io", "Railway"],
    liveUrl: "https://team-hub-frontend.up.railway.app",
    apiDocsUrl: "https://team-hub-production-6ffe.up.railway.app/api/docs",
    githubUrl: "https://github.com/julkarShabab/team-hub",
  },
];

function ProjectCard({ project }) {
  return (
    <article className="project-item">
      <div className={project.screenshot ? "project-overview with-screenshot" : "project-overview"}>
        <div className="project-copy">
          <h3 className="project-title">{project.title}</h3>
          <p>{project.description}</p>
          <ul className="project-tags" aria-label="Technologies">
            {project.tags.map((tag) => (
              <li key={tag} className="project-tag">{tag}</li>
            ))}
          </ul>
          <div className="project-links">
            <a href={project.githubUrl} target="_blank" rel="noopener" aria-label={`View ${project.title} on GitHub`}>
              <Github size={16} aria-hidden="true" /> View GitHub
            </a>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener">
                <ExternalLink size={16} aria-hidden="true" /> Live Demo
              </a>
            )}
            {project.apiDocsUrl && (
              <a href={project.apiDocsUrl} target="_blank" rel="noopener">
                <FileText size={16} aria-hidden="true" /> API Docs
              </a>
            )}
          </div>
        </div>
        {project.screenshot && (
          <figure className="project-screenshot">
            <img
              src={project.screenshot}
              alt="Server Health Monitor dashboard showing service status and CPU history"
              width="880"
              height="512"
            />
            <figcaption>Dashboard preview with sample data</figcaption>
          </figure>
        )}
      </div>

      <details className="project-details">
        <summary aria-label={`View project details for ${project.title}`}>View project details</summary>
        <ul className="project-bullets">
          {project.bullets.map((point) => <li key={point}>{point}</li>)}
        </ul>
        <a className="architecture-image" href={project.architectureImage} target="_blank" rel="noopener">
          <img src={project.architectureImage} alt={`${project.title} architecture diagram`} loading="lazy" />
          <span>Open full-size architecture diagram</span>
        </a>
      </details>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="projects-section" tabIndex={-1}>
      <div className="portfolio-container">
        <h2>Featured Infrastructure Projects</h2>
        <div className="projects-list">
          {infrastructureProjects.map((project) => <ProjectCard key={project.title} project={project} />)}
        </div>
      </div>
    </section>
  );
}

export function OtherProjects() {
  return (
    <section id="other-projects" className="projects-section">
      <div className="portfolio-container">
        <h2>Other Projects</h2>
        <div className="projects-list">
          {applicationProjects.map((project) => <ProjectCard key={project.title} project={project} />)}
        </div>
      </div>
    </section>
  );
}
