import {
  SiPython,
  SiJavascript,
  SiReact,
  SiMysql,
  SiMariadb,
  SiDocker,
  SiGit,
  SiGithub,
  SiPostman,
  SiJira,
  SiPostgresql,
  SiFastapi,
  SiNextdotjs,
  SiNginx,
  SiApache,
  SiLinux,
  SiUbuntu,
  SiNodedotjs,
  SiExpress,
  SiGnubash,
  SiPhp,
  SiAngular,
  SiLaravel,
  SiVercel,
  SiSwagger,
} from "react-icons/si";

import {
  FaNetworkWired,
  FaTerminal,
  FaServer,
  FaDatabase,
  FaKey,
  FaExchangeAlt,
  FaCog,
  FaClock,
  FaUserShield,
  FaFileCode,
  FaHdd,
  FaHeartbeat,
  FaChartLine,
  FaSearch,
  FaFileAlt,
} from "react-icons/fa";

export function Skills() {
  const skillCategories = [
    {
      title: "Systems & Servers",
      skills: [
        { name: "Linux", icon: <SiLinux />, color: "#FCC624" },
        { name: "Ubuntu Server", icon: <SiUbuntu />, color: "#E95420" },
        { name: "systemd", icon: <FaCog />, color: "#00ADEF" },
        {
          name: "User & Permission Management",
          icon: <FaUserShield />,
          color: "#64748B",
        },
      ],
    },

    {
      title: "Web Servers & Application Deployment",
      skills: [
        { name: "Nginx", icon: <SiNginx />, color: "#009639" },
        { name: "Apache", icon: <SiApache />, color: "#D22128" },
        { name: "PHP-FPM", icon: <SiPhp />, color: "#777BB4" },
        { name: "PM2", icon: <FaCog />, color: "#2B037A" },
        { name: "Soketi", icon: <FaExchangeAlt />, color: "#8B5CF6" },
        { name: "Reverse Proxy", icon: <FaServer />, color: "#8B5CF6" },
        {
          name: "Server Configuration",
          icon: <FaCog />,
          color: "#64748B",
        },
        {
          name: "Application Deployment",
          icon: <FaServer />,
          color: "#2563EB",
        },
      ],
    },

    {
      title: "Containerization",
      description: "Hands-on lab experience",
      skills: [
        { name: "Docker", icon: <SiDocker />, color: "#2496ED" },
        { name: "Docker Compose", icon: <SiDocker />, color: "#2496ED" },
        { name: "Dockerfile", icon: <FaFileCode />, color: "#2496ED" },
        {
          name: "Docker Networking",
          icon: <FaNetworkWired />,
          color: "#2563EB",
        },
        {
          name: "Persistent Volumes",
          icon: <FaHdd />,
          color: "#64748B",
        },
        {
          name: "Health Checks",
          icon: <FaHeartbeat />,
          color: "#22C55E",
        },
      ],
    },

    {
      title: "Networking",
      skills: [
        { name: "TCP/IP", icon: <FaNetworkWired />, color: "#2563EB" },
        { name: "SSH & SCP", icon: <FaTerminal />, color: "#22C55E" },
        { name: "HTTP / HTTPS", icon: <FaExchangeAlt />, color: "#0EA5E9" },
        { name: "SSH Tunneling", icon: <FaKey />, color: "#F59E0B" },
        { name: "Port Forwarding", icon: <FaExchangeAlt />, color: "#8B5CF6" },
      ],
    },

    {
      title: "Scripting & Automation",
      skills: [
        { name: "Bash", icon: <SiGnubash />, color: "#4EAA25" },
        { name: "Python", icon: <SiPython />, color: "#3776AB" },
        { name: "Cron", icon: <FaClock />, color: "#64748B" },
        { name: "systemd Timers", icon: <FaCog />, color: "#00ADEF" },
      ],
    },

    {
      title: "Databases & Recovery",
      skills: [
        { name: "MariaDB", icon: <SiMariadb />, color: "#003545" },
        { name: "MySQL", icon: <SiMysql />, color: "#4479A1" },
        { name: "PostgreSQL", icon: <SiPostgresql />, color: "#336791" },
        { name: "SQL", icon: <FaDatabase />, color: "#0EA5E9" },
        { name: "Backup & Restore", icon: <FaDatabase />, color: "#16A34A" },
      ],
    },

    {
  title: "Monitoring & Troubleshooting",
  skills: [
    { name: "journalctl", icon: <FaTerminal />, color: "#64748B" },
    {
      name: "Service Monitoring",
      icon: <FaChartLine />,
      color: "#16A34A",
    },
    {
      name: "Log Analysis",
      icon: <FaSearch />,
      color: "#2563EB",
    },
    {
      name: "System Troubleshooting",
      icon: <FaCog />,
      color: "#F59E0B",
    },
  ],
},

    {
      title: "Version Control & Tools",
      skills: [
        { name: "Git", icon: <SiGit />, color: "#F05032" },
        {
          name: "GitHub",
          icon: <SiGithub />,
          color: "var(--text-secondary)",
        },
        { name: "Postman", icon: <SiPostman />, color: "#FF6C37" },
        {
          name: "Swagger / OpenAPI",
          icon: <SiSwagger />,
          color: "#85EA2D",
        },
        { name: "Jira", icon: <SiJira />, color: "#0052CC" },
      ],
    },

    // {
    //   title: "Cloud & Hosting Platforms",
    //   skills: [
    //     { name: "Railway", icon: <FaServer />, color: "#8B5CF6" },
    //     { name: "Render", icon: <FaServer />, color: "#46E3B7" },
    //     {
    //       name: "Vercel",
    //       icon: <SiVercel />,
    //       color: "var(--text-secondary)",
    //     },
    //     { name: "Neon", icon: <SiPostgresql />, color: "#00E599" },
    //   ],
    // },

    {
      title: "Additional Development Experience",
      skills: [
        { name: "JavaScript", icon: <SiJavascript />, color: "#F7DF1E" },
        { name: "React.js", icon: <SiReact />, color: "#61DAFB" },
        { name: "Angular", icon: <SiAngular />, color: "#DD0031" },
        {
          name: "Next.js",
          icon: <SiNextdotjs />,
          color: "var(--text-secondary)",
        },
        { name: "Node.js", icon: <SiNodedotjs />, color: "#339933" },
        { name: "Laravel", icon: <SiLaravel />, color: "#FF2D20" },
        {
          name: "Express.js",
          icon: <SiExpress />,
          color: "var(--text-secondary)",
        },
        { name: "FastAPI", icon: <SiFastapi />, color: "#009688" },
        { name: "REST APIs", icon: <FaExchangeAlt />, color: "#22C55E" },
        { name: "JWT Authentication", icon: <FaKey />, color: "#F59E0B" },
      ],
    },
  ];

  return (
    <section id="skills" className="skills-section" tabIndex={-1}>
      <div className="skills-container">
        <h2 className="skills-title">Technical Skills</h2>

        {skillCategories.map((category) => (
          <div key={category.title} className="skills-row">
            <div className="skills-row-header">
              <h3 className="skills-row-title">{category.title}</h3>
            </div>

            <div className="skills-items">
              {category.skills.map((skill) => (
                <div key={skill.name} className="skill-pill">
                  <span
                    aria-hidden="true"
                    style={{
                      color: skill.color,
                      display: "flex",
                      alignItems: "center",
                      fontSize: "1.15rem",
                    }}
                  >
                    {skill.icon}
                  </span>

                  {skill.name}
                </div>
              ))}
            </div>

            {category.description && (
              <p className="skills-row-description">
                {category.description}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}