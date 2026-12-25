import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export const email = "julkarshabab@gmail.com";
export const cvUrl = "/Julkar_niene.pdf";

export function Socials({ withEmail = false, labeled = false }) {
  return (
    <div className={"socials" + (labeled ? " labeled-socials" : "")}>
      <a
        href="https://github.com/julkarShabab"
        aria-label="GitHub"
        title="GitHub"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaGithub aria-hidden="true" />
        {labeled && <span>GitHub</span>}
      </a>
      <a
        href="https://www.linkedin.com/in/julkar-niene/"
        aria-label="LinkedIn"
        title="LinkedIn"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaLinkedin aria-hidden="true" />
        {labeled && <span>LinkedIn</span>}
      </a>
      {withEmail && (
        <a href={"mailto:" + email} aria-label="Email Julkar" title="Email Julkar">
          <Mail />
        </a>
      )}
    </div>
  );
}
