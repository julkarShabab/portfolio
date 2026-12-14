import { Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
  { label: "Resume", href: "#resume" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButton = useRef(null);

  const closeOnEscape = (event) => {
    if (event.key === "Escape" && isMenuOpen) {
      setIsMenuOpen(false);
      menuButton.current?.focus();
    }
  };

  return (
    <header className="header" onKeyDown={closeOnEscape}>
      <nav className="nav-container" aria-label="Main navigation">
        <div className="nav-inner">
          <a href="#home" className="logo" onClick={() => setIsMenuOpen(false)}>
            <img src="/DP.png" alt="Julkar Niene Shabab home" className="logo-img" />
          </a>
          <div className="nav-links">
            {navItems.map(({ label, href }) => (
              <a key={href} href={href} className="nav-button">{label}</a>
            ))}
          </div>
          <ThemeToggle />
          <button
            type="button"
            ref={menuButton}
            className="menu-button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
        <div id="mobile-navigation" className="mobile-menu" hidden={!isMenuOpen}>
          {navItems.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="mobile-nav-link"
              onClick={() => {
                document.getElementById(href.slice(1))?.focus({ preventScroll: true });
                setIsMenuOpen(false);
              }}
            >
              {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
