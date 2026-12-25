import { Check, Copy, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { email, Socials } from "./Links";
import { Resume } from "./Resume";
import { Brand } from "./Header";

export function Contact() {
  const [status, setStatus] = useState("");
  const textRef = useRef(null);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied");
    } catch {
      const selection = window.getSelection();
      selection?.selectAllChildren(textRef.current);
      setStatus("Email selected. Use your device’s copy command.");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(""), 4000);
  }

  return (
    <footer id="contact" tabIndex={-1}>
      <div className="wrap">
        <div className="closing">
          <div>
            <h2>Get in touch</h2>
            <p>I’m open to systems engineering and DevOps roles.</p>
            <div className="email">
              <a href={"mailto:" + email}>
                <Mail aria-hidden="true" size={21} />
                <span ref={textRef}>{email}</span>
              </a>
              <button
                className="icon-button"
                onClick={copyEmail}
                aria-label="Copy email address"
                title="Copy email"
              >
                {status === "Copied" ? <Check /> : <Copy />}
              </button>
            </div>
            <div className="feedback" role="status">
              {status}
            </div>
            <Socials labeled />
          </div>
          <Resume />
        </div>
        <div className="footer-line">
          <Brand />
          <small>© {new Date().getFullYear()} Julkar Niene Shabab</small>
          <Socials withEmail />
        </div>
      </div>
    </footer>
  );
}
