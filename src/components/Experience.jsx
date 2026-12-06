

export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <div className="reveal">
          <div className="section-label">Where I've Worked</div>
          <h2 className="section-title">WORK<br />EXPERIENCE</h2>
        </div>

        <div className="exp-timeline">

          {/* TechlandBS Full-time */}
          <div className="exp-item reveal">
            <div className="exp-dot-wrap">
              <div className="exp-dot"><div className="exp-dot-inner"></div></div>
            </div>
            <div className="exp-card">
              <div className="exp-header">
                <div className="exp-role">Software Developer</div>
                <span className="exp-period">Mar 2026 — Present</span>
              </div>
              <div className="exp-company">TechlandBS</div>
              <div className="exp-location">Cairo, Egypt · Full-time</div>
              <div className="exp-tags">
                <span className="project-tag tag-py">Python</span>
                <span className="project-tag tag-odoo">Odoo ERP</span>
                <span className="project-tag tag-react">React / Vite</span>
                <span className="project-tag tag-api">QWeb / XML</span>
              </div>
              <ul className="exp-bullets">
                <li>Developed and deployed custom Odoo modules: <strong>odoo_sale_estimates</strong>, <strong>product_brand</strong>, <strong>sale_brand</strong>, warranty certificates, stock quant pricelist integration, and sale warehouse reposition UI.</li>
                <li>Implemented XPath view inheritance to extend Odoo views; resolved ParseError and dependency conflicts during module upgrades on <strong>Odoo.sh</strong> CI/CD.</li>
                <li>Executed cross-version migrations <strong>v18 → v19</strong> and debugged production pipeline issues.</li>
                <li>Built and maintained the company's React/Vite frontend (<strong>mat-trade-frontend</strong>), coordinating API integration with the Odoo backend.</li>
              </ul>
            </div>
          </div>

          {/* TechlandBS Intern */}
          <div className="exp-item reveal">
            <div className="exp-dot-wrap">
              <div className="exp-dot dimmed"><div className="exp-dot-inner"></div></div>
            </div>
            <div className="exp-card">
              <div className="exp-header">
                <div className="exp-role">Software Developer Intern</div>
                <span className="exp-period past">Feb 2026 — Mar 2026</span>
              </div>
              <div className="exp-company">TechlandBS</div>
              <div className="exp-location">Cairo, Egypt · Internship</div>
              <div className="exp-tags">
                <span className="project-tag tag-py">Python</span>
                <span className="project-tag tag-odoo">Odoo ERP</span>
              </div>
              <ul className="exp-bullets">
                <li>One-month internship focused on Odoo custom module development and ERP customization.</li>
                <li>Demonstrated enough technical impact to receive a full-time offer within the month.</li>
              </ul>
            </div>
          </div>

          {/* Melted Egypt Freelance */}
          <div className="exp-item reveal">
            <div className="exp-dot-wrap">
              <div className="exp-dot dimmed"><div className="exp-dot-inner"></div></div>
            </div>
            <div className="exp-card">
              <div className="exp-header">
                <div className="exp-role">Full-Stack Developer (Freelance)</div>
                <span className="exp-period past">Apr 2026</span>
              </div>
              <div className="exp-company">Melted Egypt — <a href="https://meltedegypt.vip" target="_blank" style={{color: "var(--accent2)", textDecoration: "none"}}>meltedegypt.vip</a></div>
              <div className="exp-location">Remote · Solo project</div>
              <div className="exp-tags">
                <span className="project-tag tag-react">React</span>
                <span className="project-tag tag-fb">Firebase</span>
                <span className="project-tag tag-api">Playwright</span>
                <span className="project-tag tag-bs">Vercel</span>
              </div>
              <ul className="exp-bullets">
                <li>Architected and shipped a complete e-commerce platform solo: storefront, admin dashboard, Firebase backend, security rules, and Playwright test suite.</li>
                <li>Wrote <strong>server-side price/discount re-validation</strong> to prevent client-side tampering across all order paths.</li>
                <li>Managed full deployment lifecycle: GitHub→Vercel CI/CD, DNS, SSL, 308 redirects, billing safeguards.</li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
