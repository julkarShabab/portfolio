import {
  Mail,
  Menu,
  SquareTerminal,
  X,
} from "lucide-react";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import { ThemeToggle } from "./ThemeToggle";

const links = [
  "Home",
  "About",
  "Experience",
  "Skills",
  "Projects",
  "Certifications",
];

const sectionIds = [
  "home",
  "about",
  "experience",
  "skills",
  "projects",
  "certifications",
  "contact",
];

export function Brand() {
  return (
    <a
      href="#home"
      className="brand"
      aria-label="Julkar Niene Shabab, home"
    >
      <img
        src="/DP.png"
        alt=""
        width="46"
        height="46"
      />
    </a>
  );
}

export function Header({ openTerminal }) {
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState("home");

  const header = useRef(null);
  const menu = useRef(null);

  // Detect the section currently visible below the header.
  useEffect(() => {
    let animationFrame = null;

    function updateActiveSection() {
      animationFrame = null;

      const sections = sectionIds
        .map((id) => document.getElementById(id))
        .filter(Boolean);

      const headerBottom =
        header.current?.getBoundingClientRect().bottom ?? 0;

      // Detection point immediately below the sticky header.
      const detectionPoint = Math.min(
        window.innerHeight - 1,
        Math.max(0, headerBottom) + 20
      );

      const scrollTop = window.scrollY;
      const viewportHeight = window.innerHeight;
      const documentHeight =
        document.documentElement.scrollHeight;

      const atBottom =
        documentHeight > viewportHeight &&
        scrollTop + viewportHeight >= documentHeight - 5;

      // Highlight Contact when the bottom is reached.
      if (atBottom && document.getElementById("contact")) {
        setActive("contact");
        return;
      }

      let currentSection = "home";
      let closestTop = -Infinity;

      for (const section of sections) {
        const rect = section.getBoundingClientRect();

        // Select the nearest section that has reached
        // the detection point below the header.
        if (
          rect.top <= detectionPoint &&
          rect.top > closestTop
        ) {
          currentSection = section.id;
          closestTop = rect.top;
        }
      }

      setActive(currentSection);
    }

    // Limit scroll calculations to one per animation frame.
    function scheduleUpdate() {
      if (animationFrame !== null) {
        return;
      }

      animationFrame = requestAnimationFrame(
        updateActiveSection
      );
    }

    // Recalculate if content changes size.
    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(scheduleUpdate)
        : null;

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);

      if (section) {
        resizeObserver?.observe(section);
      }
    });

    if (header.current) {
      resizeObserver?.observe(header.current);
    }

    scheduleUpdate();

    window.addEventListener(
      "scroll",
      scheduleUpdate,
      {
        passive: true,
        capture: true,
      }
    );

    window.addEventListener(
      "resize",
      scheduleUpdate
    );

    window.addEventListener(
      "hashchange",
      scheduleUpdate
    );

    window.addEventListener(
      "load",
      scheduleUpdate
    );

    return () => {
      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
      }

      resizeObserver?.disconnect();

      window.removeEventListener(
        "scroll",
        scheduleUpdate,
        true
      );

      window.removeEventListener(
        "resize",
        scheduleUpdate
      );

      window.removeEventListener(
        "hashchange",
        scheduleUpdate
      );

      window.removeEventListener(
        "load",
        scheduleUpdate
      );
    };
  }, []);

  // Handle mobile navigation dismissal.
  useEffect(() => {
    function dismiss(event) {
      if (
        header.current &&
        !header.current.contains(event.target)
      ) {
        setExpanded(false);
      }
    }

    function onKey(event) {
      if (event.key === "Escape" && expanded) {
        setExpanded(false);
        menu.current?.focus();
      }
    }

    document.addEventListener(
      "pointerdown",
      dismiss
    );

    document.addEventListener(
      "focusin",
      dismiss
    );

    document.addEventListener(
      "keydown",
      onKey
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        dismiss
      );

      document.removeEventListener(
        "focusin",
        dismiss
      );

      document.removeEventListener(
        "keydown",
        onKey
      );
    };
  }, [expanded]);

  return (
    <header
      ref={header}
      className="top"
      onClick={(event) => {
        if (event.target.closest("a")) {
          setExpanded(false);
        }
      }}
    >
      <nav
        className="wrap navbar"
        aria-label="Main navigation"
      >
        <Brand />

        <div
          className={
            "links" + (expanded ? " expanded" : "")
          }
          id="site-nav"
        >
          {links.map((name) => {
            const id = name.toLowerCase();

            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={
                  active === id
                    ? "location"
                    : undefined
                }
                onClick={() => setExpanded(false)}
              >
                {name}
              </a>
            );
          })}

          <button
            type="button"
            className="mobile-terminal"
            onClick={() => {
              setExpanded(false);
              openTerminal();
            }}
          >
            <SquareTerminal size={18} />
            Open terminal
          </button>
        </div>

        <div className="nav-tools">
          <button
            type="button"
            className="icon-button terminal-button"
            aria-label="Open portfolio terminal"
            title="Open terminal (Ctrl / ⌘ K)"
            onClick={openTerminal}
          >
            <SquareTerminal />
          </button>

          <ThemeToggle />

          <a
            href="#contact"
            className="contact-link"
            aria-current={
              active === "contact"
                ? "location"
                : undefined
            }
          >
            <Mail size={17} />
            Contact
          </a>

          <button
            type="button"
            className="icon-button menu-toggle"
            ref={menu}
            aria-label={
              expanded ? "Close menu" : "Open menu"
            }
            aria-expanded={expanded}
            aria-controls="site-nav"
            onClick={() =>
              setExpanded((current) => !current)
            }
          >
            {expanded ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
    </header>
  );
}