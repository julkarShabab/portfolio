import { ArrowUpRight } from "lucide-react";

export function Resume() {
  const cvUrl = "/Julkar_niene.pdf";

  return (
    <section id="resume" className="resume-section" tabIndex={-1}>
      <h2>Resume</h2>
      <div className="resume-buttons">
        <a href={cvUrl} target="_blank" rel="noopener" className="hero-button secondary">
          View PDF <ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <a href={cvUrl} download className="resume-download">
          Download PDF
        </a>
      </div>
    </section>
  );
}
