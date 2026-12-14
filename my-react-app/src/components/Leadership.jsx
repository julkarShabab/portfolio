export function Leadership() {
  return (
    <section id="leadership" className="leadership-section" tabIndex={-1}>
      <div className="portfolio-container">
        <h2>Leadership &amp; Achievements</h2>

        <ul className="leadership-card" role="list">
          <li>
            <div className="leadership-entry-header">
              <h3>Co-Head of HR · UIU App Forum</h3>
              <p className="leadership-dates">
                <time dateTime="2024-09">Sep 2024</time>–<time dateTime="2025-10">Oct 2025</time>
              </p>
            </div>
            <p>
              Led recruitment for a 100+ member university tech club, from defining roles
              and screening candidates to interviewing and onboarding new members.
            </p>
          </li>
          <li>
            <div className="leadership-entry-header">
              <h3>Grader · United International University</h3>
              <p className="leadership-dates">
                <time dateTime="2023-06">Jun 2023</time>–<time dateTime="2023-10">Oct 2023</time>
              </p>
            </div>
            <p>
              Evaluated programming assignments and exams, gave written feedback,
              and worked with faculty to keep grading consistent.
            </p>
          </li>
          <li>
            <h3>3rd Runner-Up · UIU CSE Project Show</h3>
            <p>Database Management System category</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
