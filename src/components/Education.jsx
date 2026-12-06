

export default function Education() {
  return (
    <section id="education">
      <div className="container">
        <div className="reveal">
          <div className="section-label">Background</div>
          <h2 className="section-title">EDUCATION &<br />CERTIFICATIONS</h2>
        </div>
        <div className="edu-grid">
          <div className="reveal">
            <div className="edu-card">
              <div className="edu-icon">🎓</div>
              <div className="edu-degree">BSc Computer Science</div>
              <div className="edu-school">Cairo University — Cairo, Egypt</div>
              <div className="edu-body">
                <strong style={{color: "var(--white)"}}>Graduation Project:</strong> Superstore Sales Analysis (Walmart Dataset)<br /><br />
                Collected and cleaned large datasets, built interactive KPI dashboards and visualizations using Python (NumPy, Pandas, Matplotlib, Seaborn).
              </div>
              <div className="grade-pill">A+ Grade — 200 / 200</div>
            </div>
          </div>

          <div className="reveal">
            <div className="cert-list">
              <div className="cert-item">
                <div className="cert-dot done"></div>
                <div>
                  <div className="cert-name">Frontend Development with React</div>
                  <div className="cert-org">Route Academy</div>
                </div>
              </div>
              <div className="cert-item">
                <div className="cert-dot done"></div>
                <div>
                  <div className="cert-name">Introduction to Software Testing</div>
                  <div className="cert-org">ITI — Mahara-Tech, Nov 2022</div>
                </div>
              </div>
              <div className="cert-item">
                <div className="cert-dot done"></div>
                <div>
                  <div className="cert-name">Software Testing Foundations Track</div>
                  <div className="cert-org">Udacity — FWD Initiative, Oct 2022</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
