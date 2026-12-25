import { useState, useEffect, useRef } from "react";
import { SquareTerminal } from "lucide-react";
import { Dialog } from "./Dialog";
import { projects } from "../projects";
import { useTheme } from "./useTheme";
import { email, cvUrl } from "./Links";

const quickCommands = ["whoami", "skills", "projects", "contact", "help"];
const sections = [
  "home",
  "about",
  "experience",
  "skills",
  "projects",
  "certifications",
  "leadership",
  "contact",
];
const prompt = "julkar@portfolio:~$";

function response(command, close) {
  switch (command) {
    case "help":
      return "whoami, experience, skills, projects, resume, contact, date\nls — list sections\ncd <section> — jump to a section\ntheme light | dark | system — set appearance\nclear — clear screen\nexit — close terminal";
    case "whoami":
      return "Julkar Niene Shabab · Junior System Engineer at Schertech\nDhaka, Bangladesh · Open to systems engineering and DevOps roles";
    case "experience":
      return "Schertech (SCT Bangla)\nDec 2026 – Present   Junior System Engineer\nSep – Nov 2026       System Engineer Intern";
    case "skills":
      return "Ubuntu · systemd · Bash · Python · Git\nNginx · Apache · PHP-FPM · PM2 · Soketi\nMariaDB · MySQL · PostgreSQL · SSH\nDocker & Docker Compose (lab)\nTry cd skills for the full list.";
    case "projects":
      return (
        <>
          {projects.map((p) => (
            <div key={p.title}>
              <a href={p.githubUrl} target="_blank" rel="noopener noreferrer">
                {p.shortTitle}
              </a>
            </div>
          ))}
          <a href="#projects" onClick={close}>
            Explore projects on this page
          </a>
        </>
      );
    case "contact":
      return <a href={"mailto:" + email}>{email}</a>;
    case "resume":
      return (
        <a href={cvUrl} target="_blank" rel="noopener">
          View resume (PDF)
        </a>
      );
    case "ls":
      return sections.join("   ");
    case "date":
      return (
        new Date().toLocaleString("en-GB", { timeZone: "Asia/Dhaka", timeZoneName: "short" }) +
        " · Dhaka"
      );
    default:
      return "Unknown command. Type help for the available commands.";
  }
}

// This terminal only interprets the portfolio commands listed above.
export function Terminal({ onDismiss }) {
  const [line, setLine] = useState("");
  const [log, setLog] = useState([]);
  const [history, setHistory] = useState([]);
  const [index, setIndex] = useState(0);
  const [cleared, setCleared] = useState(false);
  const { setMode } = useTheme();
  const input = useRef(null);
  const output = useRef(null);

  useEffect(() => {
    output.current.scrollTop = output.current.scrollHeight;
  }, [log]);

  function run(value) {
    const command = value.trim().toLowerCase().replace(/\s+/g, " ");
    if (!command) return;
    const [verb, arg] = command.split(" ");
    input.current.focus();
    setLine("");
    setHistory((prev) => [...prev, command].slice(-50));
    setIndex(0);
    if (command === "exit") return onDismiss();
    if (command === "clear") {
      setCleared(true);
      return setLog([]);
    }
    let result;
    if (verb === "cd") {
      const target = (arg || "home").replace(/^\//, "").replace(/\/$/, "") || "home";
      if (sections.includes(target)) {
        onDismiss();
        requestAnimationFrame(() => {
          window.location.hash = target;
          document.getElementById(target)?.scrollIntoView();
        });
        return;
      }
      result = "No such section. Type ls to see the list.";
    } else if (verb === "theme") {
      if (["dark", "light", "system"].includes(arg)) {
        setMode(arg);
        result = "Theme set to " + arg + ".";
      } else result = "Use theme dark, theme light or theme system.";
    } else result = response(command, onDismiss);
    setLog((prev) => [...prev, { command, result }].slice(-50));
  }

  function recall(e) {
    if (!["ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    const next = Math.max(0, Math.min(history.length, index + (e.key === "ArrowUp" ? 1 : -1)));
    setIndex(next);
    setLine(next ? history.at(-next) : "");
  }

  return (
    <Dialog
      styleName="terminal"
      onDismiss={onDismiss}
      title={
        <>
          <SquareTerminal size={20} /> Portfolio terminal
        </>
      }
    >
      <div className="console" ref={output}>
        {!cleared && (
          <div className="welcome">
            Welcome to Julkar’s portfolio.
            <br />
            Type <b>help</b> or choose a command below.
          </div>
        )}
        <div role="log">
          {log.map(({ command, result }, i) => (
            <div className="output" key={i}>
              <span>{prompt}</span> {command}
              <div>{result}</div>
            </div>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            run(line);
          }}
        >
          <label htmlFor="command">{prompt}</label>
          <input
            id="command"
            ref={input}
            value={line}
            onChange={(e) => setLine(e.target.value)}
            onKeyDown={recall}
            maxLength={80}
            aria-label="Portfolio command"
            autoComplete="off"
            spellCheck={false}
            autoCapitalize="none"
          />
        </form>
      </div>
      <div className="quick">
        {quickCommands.map((cmd) => (
          <button key={cmd} onClick={() => run(cmd)}>
            {cmd}
          </button>
        ))}
      </div>
    </Dialog>
  );
}
