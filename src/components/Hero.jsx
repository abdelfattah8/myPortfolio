import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Hero() {
  const hostRef = useRef(null);

  useEffect(() => {
    // 3D hero scene: a glowing developer workstation. The monitor types code, the keys light up,
    //    and code symbols float around it. Moves with the mouse. ──
      const host = hostRef.current;
      if (!host) return undefined;
      const subs = [];
      const on = (target, type, fn, opts) => { target.addEventListener(type, fn, opts); subs.push(() => target.removeEventListener(type, fn, opts)); };
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const ACCENT = '#e8ff47', CYAN = '#47c8ff', BG = '#0d0d14', MUTED = '#6b6b7a';

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
      camera.position.set(0, 0.6, 9.5);
      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      host.appendChild(renderer.domElement);

      const rig = new THREE.Group();          // mouse-parallax root
      scene.add(rig);

      // ── monitor ──
      const monitor = new THREE.Group();
      rig.add(monitor);
      const body = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.25, 0.14),
        new THREE.MeshBasicMaterial({ color: 0x15151f }));
      monitor.add(body);
      monitor.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(3.4, 2.25, 0.14)),
        new THREE.LineBasicMaterial({ color: ACCENT, transparent: true, opacity: 0.9 })));
      const bezel = new THREE.Mesh(new THREE.BoxGeometry(3.3, 2.15, 0.16), new THREE.MeshBasicMaterial({ color: 0x1d1d2b }));
      monitor.add(bezel);

      // screen with a live code editor drawn to a canvas
      const sc = document.createElement('canvas');
      sc.width = 1024; sc.height = 640;
      const sx = sc.getContext('2d');
      const screenTex = new THREE.CanvasTexture(sc);
      if ('SRGBColorSpace' in THREE) screenTex.colorSpace = THREE.SRGBColorSpace;
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 1.95),
        new THREE.MeshBasicMaterial({ map: screenTex }));
      screen.position.z = 0.08;
      monitor.add(screen);

      // neck + base
      const neck = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.9, 0.12), new THREE.MeshBasicMaterial({ color: 0x15151f }));
      neck.position.set(0, -1.55, -0.02);
      monitor.add(neck);
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.1, 0.8), new THREE.MeshBasicMaterial({ color: 0x15151f }));
      base.position.set(0, -2.02, 0);
      monitor.add(base);
      monitor.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.6, 0.1, 0.8)),
        new THREE.LineBasicMaterial({ color: CYAN, transparent: true, opacity: 0.5 })));

      // soft shadow on the floor under the desk
      const grad = (c1, c2) => {
        const g = document.createElement('canvas'); g.width = g.height = 256;
        const gx = g.getContext('2d');
        const rg = gx.createRadialGradient(128, 128, 0, 128, 128, 128);
        rg.addColorStop(0, c1); rg.addColorStop(1, c2);
        gx.fillStyle = rg; gx.fillRect(0, 0, 256, 256);
        const t = new THREE.CanvasTexture(g);
        return t;
      };
      const shadow = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 2.2),
        new THREE.MeshBasicMaterial({ map: grad('rgba(0,0,0,0.75)', 'rgba(0,0,0,0)'), transparent: true, depthWrite: false }));
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.set(0, -2.7, 0.2);
      rig.add(shadow);

      // warm glow behind the screen, so the monitor reads as lit from inside
      const screenGlow = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 3.6),
        new THREE.MeshBasicMaterial({ map: grad('rgba(71,200,255,0.35)', 'rgba(71,200,255,0)'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
      screenGlow.position.z = -0.25;
      monitor.add(screenGlow);

      // glow halo behind the monitor
      const halo = new THREE.Mesh(new THREE.RingGeometry(2.4, 2.46, 96),
        new THREE.MeshBasicMaterial({ color: CYAN, transparent: true, opacity: 0.25, side: THREE.DoubleSide }));
      halo.position.z = -0.3;
      monitor.add(halo);

      // ── keyboard with keys that light up ──
      const kb = new THREE.Group();
      kb.position.set(0, -2.45, 1.0);
      kb.rotation.x = -0.15;
      rig.add(kb);
      kb.add(new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.12, 1.25), new THREE.MeshBasicMaterial({ color: 0x15151f })));
      const keys = [], keyMat = [];
      const off = new THREE.MeshBasicMaterial({ color: 0x2a2a38 });
      for (let r = 0; r < 4; r++) for (let c = 0; c < 13; c++) {
        const m = new THREE.MeshBasicMaterial({ color: 0x2a2a38 });
        const k = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.06, 0.2), m);
        k.position.set(-1.45 + c * 0.24, 0.09, -0.4 + r * 0.26);
        kb.add(k);
        keys.push(k); keyMat.push(m);
      }

      // ── floating code symbols ──
      const symbols = ['{ }', '</>', '=>', 'fn()', '&&', '[ ]', '0 1', 'npm', 'git', '()', '#', 'SQL'];
      const floaters = symbols.map((txt, i) => {
        const c = document.createElement('canvas');
        c.width = 256; c.height = 128;
        const x = c.getContext('2d');
        x.font = 'bold 74px monospace'; x.textAlign = 'center'; x.textBaseline = 'middle';
        x.fillStyle = i % 3 === 0 ? ACCENT : (i % 3 === 1 ? CYAN : MUTED);
        x.fillText(txt, 128, 64);
        const t = new THREE.CanvasTexture(c);
        if ('SRGBColorSpace' in THREE) t.colorSpace = THREE.SRGBColorSpace;
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, opacity: 0.85, depthWrite: false }));
        const ang = (i / symbols.length) * Math.PI * 2;
        sp.userData = { ang, r: 3.6 + (i % 3) * 0.5, y: Math.sin(i * 1.7) * 1.6, spd: 0.12 + (i % 4) * 0.04 };
        sp.scale.set(1.3, 0.65, 1);
        scene.add(sp);
        return sp;
      });

      // ── code typing animation on the screen ──
      const lines = [
        ['import ', 'React', ' from ', "'react'", ';'],
        [],
        ['export default function ', 'Hero', '() {'],
        ['  const [', 'dev', '] = ', 'useState', "('Abdelfattah');"],
        ['  return ', '<h1>', 'Frontend · Odoo ERP', '</h1>', ';'],
        ['}'],
        [],
        ['// ', 'building things for the web'],
      ];
      const colors = { default: '#e6e6ef', kw: ACCENT, str: '#9cdcff', fn: CYAN, cm: MUTED };
      const tokenColor = (line, idx) => {
        const t = line[idx];
        if (idx === 0 && line[0].startsWith('//')) return colors.cm;
        if (/^'|^"/.test(t)) return colors.str;
        if (/^(import|export|default|function|const|return|from)/.test(t.trim())) return colors.kw;
        if (/^(useState|Hero|React)$/.test(t)) return colors.fn;
        return colors.default;
      };
      let typedChars = 0, pause = 0, lastDraw = 0;
      const totalChars = () => lines.reduce((a, l) => a + l.join('').length + 1, 0);

      function drawScreen(now) {
        sx.fillStyle = BG; sx.fillRect(0, 0, sc.width, sc.height);
        // title bar
        sx.fillStyle = '#1b1b27'; sx.fillRect(0, 0, sc.width, 70);
        [['#ff5f56'], ['#ffbd2e'], ['#27c93f']].forEach((c, i) => {
          sx.beginPath(); sx.arc(40 + i * 36, 35, 11, 0, Math.PI * 2); sx.fillStyle = c[0]; sx.fill();
        });
        sx.fillStyle = MUTED; sx.font = '28px monospace'; sx.textAlign = 'center';
        sx.fillText('Hero.jsx', sc.width / 2, 40); sx.textAlign = 'left';

        sx.font = '34px monospace'; sx.textBaseline = 'top';
        let remaining = typedChars, y = 110, cur = null;
        lines.forEach((parts, li) => {
          sx.fillStyle = MUTED;
          sx.fillText(String(li + 1).padStart(2, ' '), 36, y);
          let x = 110;
          parts.forEach((part, pi) => {
            const piece = part.slice(0, Math.max(0, remaining));
            remaining -= piece.length;
            sx.fillStyle = tokenColor(parts, pi);
            if (piece) sx.fillText(piece, x, y);
            if (piece.length < part.length && cur === null) cur = { x: x + sx.measureText(piece).width, y };
            x += sx.measureText(part).width;
          });
          if (cur === null && remaining === 0) cur = { x: 110, y };
          remaining -= 1; // line break
          y += 52;
        });
        // blinking cursor at the typing position
        if (cur && Math.floor(now / 400) % 2 === 0) {
          sx.fillStyle = ACCENT;
          sx.fillRect(cur.x + 2, cur.y + 4, 18, 36);
        }
        screenTex.needsUpdate = true;
      }

      // ── resize + visibility ──
      function resize() {
        const w = host.clientWidth, h = host.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        // on portrait screens pull the camera back so the whole desk and the floating symbols fit
        camera.position.z = camera.aspect < 1 ? Math.min(16, 9.5 / camera.aspect * 0.8) : 9.5;
        camera.updateProjectionMatrix();
      }
      resize();
      on(window, 'resize', resize);
      let visible = true;
      const io = new IntersectionObserver(en => { visible = en[0].isIntersecting; });
      io.observe(host);
      subs.push(() => io.disconnect());

      // mouse parallax
      let mx = 0, my = 0;
      on(window, 'pointermove', e => {
        mx = e.clientX / window.innerWidth - 0.5;
        my = e.clientY / window.innerHeight - 0.5;
      });

      const clock = new THREE.Clock();
      const speed = reduceMotion ? 0.2 : 1;
      let raf = 0;
      function frame() {
        raf = requestAnimationFrame(frame);
        if (!visible) return;
        const t = clock.getElapsedTime();

        // typing: advance a few characters per tick, pause at the end, then restart
        if (!reduceMotion) {
          if (pause > 0) { pause -= 1 / 60; if (pause <= 0) typedChars = 0; }
          else { typedChars = Math.min(totalChars(), typedChars + 1); if (typedChars >= totalChars()) pause = 2.5; }
        } else {
          typedChars = totalChars();
        }
        if (t - lastDraw > 0.033) { drawScreen(t * 1000); lastDraw = t; }

        // keys light up in a wave
        keyMat.forEach((m, i) => {
          const wave = Math.sin(t * 3 * speed + i * 0.7) * 0.5 + 0.5;
          const hot = (i * 7 + Math.floor(t * 4)) % 11 === 0;
          m.color.set(hot ? ACCENT : (wave > 0.85 ? CYAN : '#2a2a38'));
        });

        // gentle float + tilt toward the mouse
        rig.rotation.y = (mx * 0.5) + Math.sin(t * 0.4 * speed) * 0.12;
        rig.rotation.x = (my * 0.25);
        monitor.position.y = Math.sin(t * 1.1 * speed) * 0.12;
        halo.material.opacity = 0.18 + Math.sin(t * 1.6 * speed) * 0.08;
        halo.rotation.z = t * 0.1 * speed;

        // symbols orbit around the workstation
        floaters.forEach(sp => {
          const u = sp.userData;
          const a = u.ang + t * u.spd * speed;
          sp.position.set(Math.cos(a) * u.r, u.y + Math.sin(t * 0.8 + u.ang) * 0.3, Math.sin(a) * u.r * 0.6 - 0.5);
          sp.material.opacity = 0.45 + 0.45 * ((Math.sin(a) + 1) / 2);
        });

        renderer.render(scene, camera);
      }
      frame();
      return () => {
        cancelAnimationFrame(raf);
        subs.forEach(unsub => unsub());
        renderer.dispose();
        if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
      };
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-grid"></div>
      <div className="hero-blob1"></div>
      <div className="hero-blob2"></div>
  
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
          <div className="hero-3d" ref={hostRef} aria-hidden="true"></div>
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
