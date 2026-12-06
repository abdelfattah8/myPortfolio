

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <div className="projects-header reveal">
          <div>
            <div className="section-label">Selected Work</div>
            <h2 className="section-title">PROJECTS</h2>
          </div>
          <a href="https://github.com/abdelfattah8" target="_blank" className="btn-ghost" style={{fontSize: ".82rem", padding: "10px 20px"}}>
            View All on GitHub ↗
          </a>
        </div>

        <div className="projects-grid">

          {/* Featured: Melted Egypt */}
          <div className="project-card featured reveal">
            <div className="project-img">
              <div className="project-img-inner" style={{fontSize: "3.5rem", flexDirection: "column", gap: "8px"}}>
                🧁
                <div className="code-window">
                  <div className="code-dots"><span></span><span></span><span></span></div>
                  <div className="code-line c1"></div>
                  <div className="code-line c3"></div>
                  <div className="code-line c2"></div>
                  <div className="code-line c5"></div>
                  <div className="code-line c4"></div>
                </div>
              </div>
            </div>
            <div className="project-body">
              <div className="project-num">01 — Freelance · Live</div>
              <div className="project-tags">
                <span className="project-tag tag-react">React</span>
                <span className="project-tag tag-fb">Firebase</span>
                <span className="project-tag tag-api">Playwright</span>
                <span className="project-tag tag-bs">Vercel CI/CD</span>
              </div>
              <h3 className="project-name">Melted Egypt — E-Commerce Store</h3>
              <p className="project-desc">
                Full-stack e-commerce web app for a handcrafted-desserts business — solo developer, owned the entire stack.
                Serverless Firebase backend with <strong>role-based security rules</strong> and <strong>server-side price/discount re-validation</strong> against tampering.
                Promotions engine (promo codes, BOGO, box-gift offers), multi-method checkout (COD, InstaPay, Vodafone Cash), full admin dashboard,
                and an <strong>automated Playwright E2E test suite</strong> that caught a live pricing bug pre-launch.
                Deployed via GitHub→Vercel CI/CD with custom domain, DNS, SSL.
              </p>
              <div className="project-links">
                <a href="https://meltedegypt.vip" target="_blank" className="project-link link-live">Live Site ↗</a>
                <a href="https://github.com/abdelfattah8" target="_blank" className="project-link link-code">GitHub</a>
              </div>
            </div>
          </div>

          {/* Forkify */}
          <div className="project-card reveal">
            <div className="project-img">
              <div className="project-img-inner" style={{fontSize: "3rem"}}>🍴</div>
            </div>
            <div className="project-body">
              <div className="project-num">02</div>
              <div className="project-tags">
                <span className="project-tag tag-js">JavaScript</span>
                <span className="project-tag tag-api">REST API</span>
                <span className="project-tag tag-bs">Bootstrap</span>
              </div>
              <h3 className="project-name">Forkify — Recipe Finder</h3>
              <p className="project-desc">
                Single-page recipe search app consuming the Forkify REST API with Fetch &amp; async/await.
                Enter-key search, quick-tag filters, full ingredient modal, and custom error/empty-state UI.
              </p>
              <div className="project-links">
                <a href="https://abdelfattah8.github.io/Forkify/" target="_blank" className="project-link link-live">Live Demo ↗</a>
                <a href="https://github.com/abdelfattah8/Forkify" target="_blank" className="project-link link-code">GitHub</a>
              </div>
            </div>
          </div>

          {/* CRUD */}
          <div className="project-card reveal">
            <div className="project-img">
              <div className="project-img-inner" style={{fontSize: "3rem"}}>🗂️</div>
            </div>
            <div className="project-body">
              <div className="project-num">03</div>
              <div className="project-tags">
                <span className="project-tag tag-js">JavaScript</span>
                <span className="project-tag tag-html">LocalStorage</span>
              </div>
              <h3 className="project-name">Store Management System</h3>
              <p className="project-desc">
                Full CRUD app with real-time UI updates, Regex validation,
                Base64 image storage, delete confirmation, live search & sort,
                and toast notifications — zero frameworks.
              </p>
              <div className="project-links">
                <a href="https://abdelfattah8.github.io/CRUD-Upgrade/" target="_blank" className="project-link link-live">Live Demo ↗</a>
                <a href="https://github.com/abdelfattah8" target="_blank" className="project-link link-code">GitHub</a>
              </div>
            </div>
          </div>

          {/* Fokir */}
          <div className="project-card reveal">
            <div className="project-img">
              <div className="project-img-inner" style={{fontSize: "3rem"}}>🎨</div>
            </div>
            <div className="project-body">
              <div className="project-num">04</div>
              <div className="project-tags">
                <span className="project-tag tag-html">HTML5</span>
                <span className="project-tag tag-css">CSS3</span>
              </div>
              <h3 className="project-name">Fokir — Portfolio Site</h3>
              <p className="project-desc">
                Responsive multi-section portfolio with scroll-based nav highlighting,
                animated counters via Intersection Observer, CSS Grid & Flexbox,
                and mobile hamburger menu. Zero JS frameworks.
              </p>
              <div className="project-links">
                <a href="https://abdelfattah8.github.io/fokir/" target="_blank" className="project-link link-live">Live Demo ↗</a>
                <a href="https://github.com/abdelfattah8" target="_blank" className="project-link link-code">GitHub</a>
              </div>
            </div>
          </div>

          {/* Mealify */}
          <div className="project-card reveal">
            <div className="project-img">
              <div className="project-img-inner" style={{fontSize: "3rem"}}>🍽️</div>
            </div>
            <div className="project-body">
              <div className="project-num">05</div>
              <div className="project-tags">
                <span className="project-tag tag-html">HTML5</span>
                <span className="project-tag tag-css">CSS3</span>
              </div>
              <h3 className="project-name">Mealify & Daniels</h3>
              <p className="project-desc">
                Responsive landing pages with advanced CSS Flexbox, Grid,
                and animations. Semantic HTML best practices for SEO
                and accessibility.
              </p>
              <div className="project-links">
                <a href="https://abdelfattah8.github.io/Mealify/" target="_blank" className="project-link link-live">Mealify ↗</a>
                <a href="https://abdelfattah8.github.io/DANIELS/" target="_blank" className="project-link link-live" style={{background: "var(--bg3)", color: "var(--white)", border: "1px solid var(--line)"}}>Daniels ↗</a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
