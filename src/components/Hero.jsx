import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import initWorkstation from '../scene/workstation.js';

export default function Hero() {
  const hostRef = useRef(null);

  useEffect(() => initWorkstation(hostRef.current, THREE), []);

  return (
    <section className="hero" id="home">
      <div className="hero-grid"></div>
      <div className="hero-blob1"></div>
      <div className="hero-blob2"></div>
      <div className="hero-3d" ref={hostRef} aria-hidden="true"></div>
      <div className="hero-shade" aria-hidden="true"></div>
  
      <div className="container hero-inner">

        <div className="hero-left">
          <div className="hero-label">
            <span className="hero-label-dot"></span> Available for work
          </div>
          <h1 className="hero-name">
            ABDELFATTAH<br />
            <span className="accent-word">GAMAL</span><br />
            <span className="stroke-word">DEVELOPER</span>
          </h1>
          <p className="hero-desc">
            <strong>Software Developer</strong> at <strong>TechlandBS</strong>, Cairo — building <strong>Odoo ERP custom modules</strong> (Python, XML, QWeb) and <strong>React / Vite frontends</strong>. Also designed and shipped <strong>Melted Egypt</strong>, a full-stack e-commerce platform (React + Firebase + Playwright + Vercel), live at meltedegypt.vip.
          </p>
          <div className="hero-btns">
            <a href="#projects" className="btn-primary-hero">
              View My Work ↓
            </a>
            <a href="mailto:abdelfattahgamal385@gmail.com" className="btn-ghost">
              Get In Touch
            </a>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-card">
            <p className="hero-card-title">Tech Stack</p>
            <div className="skill-chips">
              <span className="chip hl">React</span>
              <span className="chip hl">Python</span>
              <span className="chip hl">Odoo ERP</span>
              <span className="chip hl">Firebase</span>
              <span className="chip">JavaScript</span>
              <span className="chip">Playwright</span>
              <span className="chip">Vercel CI/CD</span>
              <span className="chip">Bootstrap</span>
              <span className="chip">HTML5</span>
              <span className="chip">CSS3</span>
              <span className="chip">Git</span>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-num">1+</div>
                <div className="stat-label">Yr Experience</div>
              </div>
              <div className="stat-item">
                <div className="stat-num">8+</div>
                <div className="stat-label">Projects</div>
              </div>
              <div className="stat-item">
                <div className="stat-num">2</div>
                <div className="stat-label">Live Sites</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
