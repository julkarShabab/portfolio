export function About() {
  return (
    <section id="about" className="about-section" tabIndex={-1}>
      <div className="portfolio-container">
        <h2>About Me</h2>

        <div className="about-panel">
          <p className="about-summary">
            My full-stack development background helps me trace issues from the
            browser and API to the Linux server. I bring that perspective to
            deployments, troubleshooting, and documenting how to run and recover services.
          </p>

          <div className="about-education">
            <h3>Education</h3>
            <p className="about-degree">BSc in Computer Science &amp; Engineering</p>
            <p>United International University (UIU) · 2022–2026</p>
          </div>
        </div>
      </div>
    </section>
  );
}
