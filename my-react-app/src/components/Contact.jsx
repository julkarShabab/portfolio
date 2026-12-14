import { Mail, Linkedin, Github } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="contact-section" tabIndex={-1}>
      <div className="contact-container">
        <h2 className="contact-title">Get in Touch</h2>
        <div className="contact-socials">
          <a href="mailto:julkarshabab@gmail.com">
            <Mail size={18} aria-hidden="true" /> julkarshabab@gmail.com
          </a>
          <a href="https://www.linkedin.com/in/julkar-niene/" target="_blank" rel="noopener">
            <Linkedin size={18} aria-hidden="true" /> LinkedIn
          </a>
          <a href="https://github.com/julkarShabab" target="_blank" rel="noopener">
            <Github size={18} aria-hidden="true" /> GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
