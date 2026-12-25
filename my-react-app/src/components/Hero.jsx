import { FileText, FolderOpen, MapPin } from "lucide-react";
import { SiLinux, SiDocker, SiGnubash, SiNginx, SiPython, SiMariadb, SiGit } from "react-icons/si";
import { cvUrl, Socials } from "./Links";
import { useTheme } from "./useTheme";

const stack = [
  ["Linux", SiLinux, "linux"],
  ["Docker", SiDocker, "containers"],
  ["Nginx", SiNginx, "web"],
  ["MariaDB", SiMariadb, "database"],
  ["Bash", SiGnubash, "automation"],
  ["Python", SiPython, "automation"],
  ["Git", SiGit, "tools"],
];

function Scene({ openTerminal }) {
  const { theme } = useTheme();
  return (
    <div className="scene">
      <div className="illustration">
        <img
          src={theme === "dark" ? "/scene/night.webp" : "/scene/day.webp"}
          alt=""
          fetchPriority="high"
          width="1942"
          height="809"
        />
        {theme === "dark" && (
          <div className="sky" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
        )}
        <span className="steam" aria-hidden="true" />
        <button
          className="screen"
          onClick={openTerminal}
          aria-label="Launch interactive portfolio terminal"
        >
          <span>Open terminal</span>
        </button>
      </div>
    </div>
  );
}

export function Hero({ openTerminal, onSkill }) {
  return (
    <section id="home" tabIndex={-1} aria-labelledby="intro">
      <div className="hero">
        <div className="wrap intro">
          <a className="available" href="#contact">
            <span /> Open to work
          </a>
          <h1 id="intro">
            Julkar Niene{" "}
            <span>
              Shabab
              <span aria-hidden="true" className="caret" />
            </span>
          </h1>
          <p className="role">
            Junior System Engineer{" "}
            <span>
              at <a href="#experience">Schertech</a>
            </span>
          </p>
          <p className="specialties">
            Linux <b>·</b> Infrastructure <b>·</b> Automation
          </p>
          <div className="hero-actions">
            <a className="btn primary" href="#projects">
              <FolderOpen /> View Projects
            </a>
            <a className="btn secondary" href={cvUrl} target="_blank" rel="noopener">
              <FileText /> View Resume
            </a>
          </div>
          <div className="social-row">
            <Socials withEmail />
            <span className="location">
              <MapPin size={17} /> Dhaka, Bangladesh
            </span>
          </div>
        </div>
        <Scene openTerminal={openTerminal} />
      </div>
      <div className="tech-band">
        <div className="wrap tech-strip">
          {stack.map(([name, Icon, id]) => (
            <a
              key={name}
              href={"#skill-" + id}
              onClick={() => onSkill(id)}
              title={"Explore " + name + " skills"}
            >
              <Icon aria-hidden="true" />
              {name}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
