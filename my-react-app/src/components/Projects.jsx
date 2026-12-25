import { useState } from "react";
import { Github, Layers, Maximize2 } from "lucide-react";
import { projects } from "../projects";
import { Dialog } from "./Dialog";

function ProjectDetails({ project, onDismiss }) {
  return (
    <Dialog title={project.title} styleName="case-study" onDismiss={onDismiss}>
      <div className="case-content">
        <p>{project.description}</p>
        <ul className="tags">
          {project.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <ul className="bullet-list">
          {project.bullets.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <a className="text-button" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
          <Github size={19} /> View on GitHub
        </a>
        {project.screenshot && (
          <figure>
            <img
              src={project.screenshot}
              width="880"
              height="512"
              alt="Service status and CPU history charts"
            />
            <figcaption>Dashboard preview with sample data</figcaption>
          </figure>
        )}
        <div className="diagram-heading">
          <h3>Architecture</h3>
          <a href={project.architectureImage} target="_blank" rel="noopener">
            <Maximize2 size={16} /> Full size
          </a>
        </div>
        <a className="diagram" href={project.architectureImage} target="_blank" rel="noopener">
          <img src={project.architectureImage} alt={project.title + " architecture diagram"} />
        </a>
      </div>
    </Dialog>
  );
}

export function Projects() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  return (
    <section id="projects" tabIndex={-1} className="section wrap">
      <div className="projects-heading">
        <h2>Projects</h2>
        <div className="project-filters" role="group" aria-label="Filter projects">
          {["All", "Infrastructure", "Applications"].map((name) => (
            <button key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="gallery" aria-live="polite">
        {projects
          .filter((p) => filter === "All" || p.category === filter)
          .map((project) => (
            <article
              key={project.title}
              className={"project " + (project.category === "Infrastructure" ? "featured" : "")}
            >
              <div className="cover">
                <img src={project.cover} alt="" width="720" height="358" loading="lazy" />
              </div>
              <div className="project-body">
                <h3>{project.shortTitle}</h3>
                <p>{project.summary}</p>
                <div className="project-links">
                  <button
                    className="text-button"
                    onClick={() => setSelected(project)}
                    aria-label={"View details for " + project.title}
                  >
                    <Layers size={17} /> View details
                  </button>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={"View " + project.title + " on GitHub"}
                  >
                    <Github size={17} /> GitHub
                  </a>
                </div>
              </div>
            </article>
          ))}
      </div>
      {selected && <ProjectDetails project={selected} onDismiss={() => setSelected(null)} />}
    </section>
  );
}
