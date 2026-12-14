import { ArrowUpRight } from "lucide-react";
import { useState } from "react";

const email = "julkarshabab@gmail.com";

export function Contact() {
  const [copyStatus, setCopyStatus] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus("Email address copied.");
    } catch {
      setCopyStatus("Select the email address to copy it manually.");
    }
  };

  return (
    <section id="contact" className="contact-section" tabIndex={-1}>
      <h2>Get in touch</h2>
      <a href={`mailto:${email}`} className="hero-button">Email me</a>

      <div className="contact-email">
        <span>{email}</span>
        <button type="button" className="contact-copy" aria-label="Copy email address" onClick={copyEmail}>
          Copy
        </button>
      </div>
      <p className="contact-copy-status" role="status">{copyStatus}</p>

      <div className="contact-socials">
        <a href="https://github.com/julkarShabab" target="_blank" rel="noopener">
          GitHub <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        <a href="https://www.linkedin.com/in/julkar-niene/" target="_blank" rel="noopener">
          LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
