import {
  Server,
  Network,
  Box,
  Terminal,
  Database,
  Braces,
  GitBranch,
  ChartLine,
  Globe,
} from "lucide-react";

import {
  SiLinux,
  SiUbuntu,
  SiNginx,
  SiApache,
  SiPhp,
  SiPm2,
  SiDocker,
  SiGnubash,
  SiPython,
  SiMariadb,
  SiMysql,
  SiPostgresql,
  SiGit,
  SiGithub,
  SiPostman,
  SiSwagger,
  SiJira,
  SiJavascript,
  SiReact,
  SiAngular,
  SiNextdotjs,
  SiNodedotjs,
  SiLaravel,
  SiExpress,
  SiFastapi,
  SiJsonwebtokens,
} from "react-icons/si";

import {
  FaCog,
  FaUserShield,
  FaFileAlt,
  FaExchangeAlt,
  FaServer,
  FaFileCode,
  FaNetworkWired,
  FaHdd,
  FaHeartbeat,
  FaGlobe,
  FaTerminal,
  FaKey,
  FaClock,
  FaDatabase,
  FaChartLine,
  FaSearch,
} from "react-icons/fa";

import "./Skills.css";

const groups = [
  {
    id: "linux",
    title: "Linux administration",
    icon: Server,
    tools: [
      ["Linux", SiLinux, "#FCC624"],
      ["Ubuntu Server", SiUbuntu, "#E95420"],
      ["systemd", FaCog, "#00ADEF"],
      ["Users & groups management", FaUserShield, "#94A3B8"],
      ["File permissions", FaFileAlt, "#94A3B8"],
    ],
  },

  {
    id: "web",
    title: "Web servers & deployment",
    icon: Globe,
    tools: [
      ["Nginx", SiNginx, "#009639"],
      ["Apache", SiApache, "#D22128"],
      ["PHP-FPM", SiPhp, "#777BB4"],
      ["PM2", SiPm2, "var(--text)"],
      ["Soketi", FaExchangeAlt, "#8B5CF6"],
      ["Reverse proxies", FaServer, "#8B5CF6"],
      ["Virtual hosts", FaServer, "#2563EB"],
      ["Server Configuration", FaCog, "#64748B"],
      ["Application Deployment", FaServer, "#2563EB"],
    ],
  },

  {
    id: "containers",
    title: "Containerization",
    icon: Box,
    tools: [
      ["Docker", SiDocker, "#2496ED"],
      ["Docker Compose", SiDocker, "#2496ED"],
      ["Dockerfile", FaFileCode, "#2496ED"],
      ["Docker Networking", FaNetworkWired, "#2563EB"],
      ["Docker Volume", FaHdd, "#94A3B8"],
      ["Health checks", FaHeartbeat, "#22C55E"],
    ],
  },

  {
    id: "network",
    title: "Networking",
    icon: Network,
    tools: [
      ["TCP/IP", FaNetworkWired, "#2563EB"],
      ["DNS", FaGlobe, "#0EA5E9"],
      ["HTTP / HTTPS", FaExchangeAlt, "#0EA5E9"],
      ["SSH", FaTerminal, "#22C55E"],
      ["SCP", FaTerminal, "#22C55E"],
      ["SSH tunnels", FaKey, "#F59E0B"],
      ["Port forwarding", FaExchangeAlt, "#8B5CF6"],
    ],
  },

  {
    id: "automation",
    title: "Scripting & automation",
    icon: Terminal,
    tools: [
      ["Bash", SiGnubash, "#4EAA25"],
      ["Python", SiPython, "#3776AB"],
      ["cron", FaClock, "#94A3B8"],
      ["systemd timers", FaCog, "#00ADEF"],
    ],
  },

  {
    id: "database",
    title: "Databases & recovery",
    icon: Database,
    tools: [
      ["MariaDB", SiMariadb, "#C49A6C"],
      ["MySQL", SiMysql, "#4479A1"],
      ["PostgreSQL", SiPostgresql, "#336791"],
      ["SQL", FaDatabase, "#0EA5E9"],
      ["mariadb-dump", SiMariadb, "#C49A6C"],
      ["Backup & restore", FaDatabase, "#16A34A"],
    ],
  },

  {
    id: "monitor",
    title: "Monitoring & troubleshooting",
    icon: ChartLine,
    tools: [
      ["journalctl", FaTerminal, "#94A3B8"],
      ["Service checks", FaHeartbeat, "#22C55E"],
      ["Log analysis", FaSearch, "#2563EB"],
      ["Resource monitoring", FaChartLine, "#16A34A"],
      ["Troubleshooting", FaCog, "#F59E0B"],
    ],
  },

  {
    id: "tools",
    title: "Version control & tools",
    icon: GitBranch,
    tools: [
      ["Git", SiGit, "#F05032"],
      ["GitHub", SiGithub, "var(--text)"],
      ["Postman", SiPostman, "#FF6C37"],
      ["Swagger / OpenAPI", SiSwagger, "#85EA2D"],
      ["Jira", SiJira, "#0052CC"],
    ],
  },

  {
    id: "development",
    title: "Additional Deployment Experience",
    icon: Braces,
    tools: [
      ["JavaScript", SiJavascript, "#F7DF1E"],
      ["React", SiReact, "#61DAFB"],
      ["Angular", SiAngular, "#DD0031"],
      ["Next.js", SiNextdotjs, "var(--text)"],
      ["Node.js", SiNodedotjs, "#339933"],
      ["Laravel", SiLaravel, "#FF2D20"],
      ["Express", SiExpress, "var(--text)"],
      ["FastAPI", SiFastapi, "#009688"],
      ["REST APIs", FaExchangeAlt, "#22C55E"],
      ["JWT", SiJsonwebtokens, "var(--text)"],
    ],
  },
];

export function Skills() {
  return (
    <section
      id="skills"
      className="section wrap"
      tabIndex={-1}
    >
      <h2>Technical skills</h2>

      <div className="skill-groups">
        {groups.map(
          ({
            id,
            title,
            icon: CategoryIcon,
            tools,
          }) => (
            <div
              id={`skill-${id}`}
              key={id}
              className="skill"
            >
              <h3 className="skill-heading">
                <CategoryIcon
                  className="tint"
                  aria-hidden="true"
                />

                <span>{title}</span>
              </h3>

              <div className="skill-info">
                <ul className="tags">
                  {tools.map(
                    ([name, SkillIcon, color]) => (
                      <li
                        key={name}
                        className="skill-tag"
                      >
                        <SkillIcon
                          size={17}
                          aria-hidden="true"
                          style={{ color }}
                        />

                        <span>{name}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>
          )
        )}
      </div>
    </section>
  );
}