

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="about-grid">
          <div className="reveal">
            <div className="section-label">Who I Am</div>
            <h2 className="section-title">ABOUT<br />ME</h2>
            <div className="about-text" style={{marginTop: "24px"}}>
              <p>
                I'm a <strong>Software Developer</strong> at <strong>TechlandBS</strong>, Cairo,
                building Odoo ERP custom modules and React frontends in production. I also
                designed and shipped <strong>Melted Egypt</strong> (meltedegypt.vip) — a full-stack
                e-commerce platform — solo, end-to-end.
              </p>
              <p>
                I care deeply about <strong>clean code</strong>, security, and maintainability.
                Comfortable working across the stack: Odoo + Python on the backend,
                React + Vite on the frontend, Firebase as a serverless database,
                and Playwright for automated testing.
              </p>
              <p>
                Currently employed full-time, but always open to interesting problems
                and bigger challenges.
              </p>
            </div>
            <div className="about-facts">
              <div className="fact">
                <div className="fact-label">Location</div>
                <div className="fact-value">Cairo, Egypt</div>
              </div>
              <div className="fact">
                <div className="fact-label">Status</div>
                <div className="fact-value" style={{color: "var(--accent)"}}>Employed · Open ✓</div>
              </div>
              <div className="fact">
                <div className="fact-label">Focus</div>
                <div className="fact-value">Odoo ERP + Full-Stack</div>
              </div>
              <div className="fact">
                <div className="fact-label">Email</div>
                <div className="fact-value" style={{fontSize: ".8rem"}}>abdelfattahgamal385@gmail.com</div>
              </div>
            </div>
          </div>

          <div className="skills-section reveal">
            <div className="section-label">Skills</div>
            <h2 className="section-title" style={{fontSize: "2rem", marginBottom: "28px"}}>TECH STACK</h2>

            <div className="skill-group">
              <div className="skill-group-title">Languages</div>
              <div className="skill-list">
                <span className="skill-tag">JavaScript ES6+</span>
                <span className="skill-tag">Python</span>
                <span className="skill-tag">HTML5</span>
                <span className="skill-tag">CSS3</span>
                <span className="skill-tag">SQL</span>
              </div>
            </div>

            <div className="skill-group">
              <div className="skill-group-title">Odoo / ERP</div>
              <div className="skill-list">
                <span className="skill-tag">Custom Modules</span>
                <span className="skill-tag">QWeb PDF Reports</span>
                <span className="skill-tag">XPath Inheritance</span>
                <span className="skill-tag">Odoo.sh CI/CD</span>
                <span className="skill-tag">v18→v19 Migrations</span>
              </div>
            </div>

            <div className="skill-group">
              <div className="skill-group-title">Frontend</div>
              <div className="skill-list">
                <span className="skill-tag">React</span>
                <span className="skill-tag">Vite</span>
                <span className="skill-tag">React Router</span>
                <span className="skill-tag">Bootstrap 5</span>
                <span className="skill-tag">CSS Grid / Flexbox</span>
              </div>
            </div>

            <div className="skill-group">
              <div className="skill-group-title">Backend & Testing</div>
              <div className="skill-list">
                <span className="skill-tag">Firebase (Firestore, Auth, Storage)</span>
                <span className="skill-tag">NoSQL</span>
                <span className="skill-tag">Playwright E2E</span>
                <span className="skill-tag">Vercel CI/CD</span>
                <span className="skill-tag">DNS & SSL</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
