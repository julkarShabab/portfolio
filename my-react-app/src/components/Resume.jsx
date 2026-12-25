import { FileText } from "lucide-react";
import { cvUrl } from "./Links";

export function Resume() {
  return (
    <div className="resume" id="resume">
      <a href={cvUrl} target="_blank" rel="noopener" className="btn secondary">
        <FileText /> View Resume
      </a>
      <a href={cvUrl} download className="text-button">
        Download PDF
      </a>
    </div>
  );
}
