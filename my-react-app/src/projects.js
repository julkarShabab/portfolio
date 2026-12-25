const infrastructureProjects = [
  {
    title: "Linux Server Health Monitor",
    cover: "/projects/cover-0.webp",
    summary: "Tracks Linux server health and sends Telegram alerts when services fail or recover.",
    description:
      "Built a Bash monitor that checks CPU, memory, disk, SSH, and Nginx. It publishes status and usage history through Nginx and sends Telegram alerts when the status changes or recovers.",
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
    cover: "/projects/cover-1.webp",
    summary: "Schedules backups, verifies compressed database dumps and restores MariaDB data.",
    description:
      "Built a Bash utility that schedules MariaDB backups, checks compressed dumps, and restores databases. Backups are kept for seven days.",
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
    title: "AI Secretary · Aria",
    cover: "/projects/ai-secretary.webp",
    summary: "A conversational AI assistant for email, calendars, Slack messages, Jira tasks and web search.",
    description:
      "An agentic personal secretary built with Next.js and FastAPI. Aria uses an LLM orchestrator and a tool router to interact with productivity services through a chat interface.",
    bullets: [
      "Connects a Next.js chat interface to FastAPI over authenticated WebSocket connections and stores conversations in PostgreSQL.",
      "Routes LLM tool calls to Gmail, Google Calendar, Slack, Jira and web search integrations.",
      "Uses Redis for short-term memory and supports optional Pinecone vector storage with sentence-transformer embeddings.",
      "Supports document text extraction and Gemini-based image analysis through upload endpoints.",
      "Defines frontend, backend, PostgreSQL and Redis services in Docker Compose, with database health checks and persistent data volumes.",
    ],
    architectureImage: "/architecture/ai-secretary-architecture.svg",
    tags: ["Next.js", "FastAPI", "PostgreSQL", "Redis", "WebSocket", "Groq", "Gemini", "Docker Compose", "Pinecone (optional)"],
    githubUrl: "https://github.com/julkarShabab/AI-secratary",
  },
  {
    title: "AI Job Tracking System",
    cover: "/projects/cover-3.webp",
    summary: "Extracts job requirements, compares résumés and drafts cover letters.",
    description:
      "A job application tracker that analyzes job descriptions, matches CVs, and drafts cover letters.",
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
    cover: "/projects/cover-4.webp",
    summary: "Brings team goals, announcements and real-time task boards into one workspace.",
    description: "A workspace for team goals, action items, announcements, members, and analytics.",
    bullets: [
      "Enforces Admin and Member permissions across the UI and API.",
      "Supports Kanban drag-and-drop, optimistic updates, and real-time collaboration.",
      "Includes JWT authentication, email invitations, file uploads, and Swagger API documentation.",
    ],
    architectureImage: "/architecture/team_hub_architecture_flow.svg",
    tags: ["Next.js", "Express", "PostgreSQL", "Prisma", "Socket.io", "Railway"],
    githubUrl: "https://github.com/julkarShabab/team-hub",
  },
];

export const projects = [
  ...infrastructureProjects.map((project) => ({ ...project, category: "Infrastructure" })),
  ...applicationProjects.map((project) => ({ ...project, category: "Applications" })),
].map((project) => ({ ...project, shortTitle: project.title.split(" · ")[0] }));
