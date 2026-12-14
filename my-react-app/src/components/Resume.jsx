import { Download, FileText } from "lucide-react";

export function Resume() {
  const cvUrl = "/Julkar_niene.pdf";

  return (
    <section id="resume" className="resume-section" tabIndex={-1}>
      <div className="resume-box">
        <h2>Résumé</h2>
        <div className="resume-buttons">
          <a href={cvUrl} target="_blank" rel="noopener" className="hero-button">
            <FileText size={18} aria-hidden="true" /> View Résumé
          </a>
          <a href={cvUrl} download className="hero-button secondary">
            <Download size={18} aria-hidden="true" /> Download PDF
          </a>
        </div>
      </div>
    </section>
  );
}
