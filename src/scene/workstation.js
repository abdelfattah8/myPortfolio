// 3D hero: a lit laptop whose lid opens, a code editor typing on its screen,
// keys that glow with each typed character, and tech tiles orbiting around it.
// Works with the global THREE (r128 from cdnjs) and with `import * as THREE from 'three'`.
function initWorkstation(host, THREE) {
  if (!host || !THREE || !THREE.WebGLRenderer) return function () {};
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ACCENT = 0xe8ff47, CYAN = 0x47c8ff;
  const subs = [];
  const on = (t, type, fn, opts) => { t.addEventListener(type, fn, opts); subs.push(() => t.removeEventListener(type, fn, opts)); };

  let renderer;
  try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true }); }
  catch (e) { return function () {}; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  if (THREE.SRGBColorSpace && 'outputColorSpace' in renderer) renderer.outputColorSpace = THREE.SRGBColorSpace;
  else if (THREE.sRGBEncoding) renderer.outputEncoding = THREE.sRGBEncoding;
  host.appendChild(renderer.domElement);
  const asColor = t => {
    if (THREE.SRGBColorSpace && 'colorSpace' in t) t.colorSpace = THREE.SRGBColorSpace;
    else if (THREE.sRGBEncoding) t.encoding = THREE.sRGBEncoding;
    t.anisotropy = 4;
    return t;
  };

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  const lookAt = new THREE.Vector3(0, 1.15, 0);

  // ── lights ──
  scene.add(new THREE.HemisphereLight(0xb8c6ff, 0x0b0b12, 0.6));
  const key = new THREE.DirectionalLight(0xffffff, 0.85);
  key.position.set(3, 6, 5);
  scene.add(key);
  const rimA = new THREE.PointLight(ACCENT, 1.8, 14, 2);
  rimA.position.set(-3.6, 2.4, -2.6);
  scene.add(rimA);
  const rimC = new THREE.PointLight(CYAN, 1.6, 14, 2);
  rimC.position.set(3.8, 1.6, -2.2);
  scene.add(rimC);

  const root = new THREE.Group();
  scene.add(root);

  // rounded slab, extruded along Z and centred on the origin
  function roundedSlab(w, d, h, r, mat) {
    const s = new THREE.Shape(), x = -w / 2, y = -d / 2;
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + d - r); s.quadraticCurveTo(x + w, y + d, x + w - r, y + d);
    s.lineTo(x + r, y + d); s.quadraticCurveTo(x, y + d, x, y + d - r);
    s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
    const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3, curveSegments: 10 });
    g.center();
    return new THREE.Mesh(g, mat);
  }

  // ── laptop ──
  const laptop = new THREE.Group();
  root.add(laptop);
  const metal = new THREE.MeshStandardMaterial({ color: 0x2a2a38, metalness: 0.7, roughness: 0.3 });
  const base = roundedSlab(3.6, 2.4, 0.1, 0.18, metal);
  base.rotation.x = -Math.PI / 2;
  base.position.y = 0.08;
  laptop.add(base);

  // accent strip along the front edge
  const strip = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.012, 0.02), new THREE.MeshBasicMaterial({ color: ACCENT }));
  strip.position.set(0, 0.1, 1.24);
  laptop.add(strip);

  // keyboard
  const keys = [];
  const keyGeo = new THREE.BoxGeometry(0.2, 0.04, 0.19);
  const addKey = (geo, x, z) => {
    const m = new THREE.MeshStandardMaterial({ color: 0x15151d, roughness: 0.55, metalness: 0.25, emissive: 0x000000 });
    const k = new THREE.Mesh(geo, m);
    k.position.set(x, 0.185, z);
    laptop.add(k);
    keys.push({ mat: m, heat: 0, tint: Math.random() < 0.5 ? ACCENT : CYAN });
  };
  for (let r = 0; r < 4; r++) for (let c = 0; c < 12; c++) addKey(keyGeo, -1.32 + c * 0.24, -0.98 + r * 0.23);
  addKey(new THREE.BoxGeometry(1.18, 0.04, 0.19), 0, -0.06);

  // trackpad
  const pad = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.62),
    new THREE.MeshStandardMaterial({ color: 0x1c1c27, metalness: 0.5, roughness: 0.25 }));
  pad.rotation.x = -Math.PI / 2;
  pad.position.set(0, 0.163, 0.66);
  laptop.add(pad);

  // lid on a hinge at the back edge
  const hinge = new THREE.Group();
  hinge.position.set(0, 0.16, -1.2);
  laptop.add(hinge);
  const lid = roundedSlab(3.6, 2.35, 0.06, 0.18, metal);
  lid.position.set(0, 1.2, 0);
  hinge.add(lid);

  // screen: a code editor drawn to a canvas
  const sc = document.createElement('canvas');
  sc.width = 1024; sc.height = 640;
  const g = sc.getContext('2d');
  const screenTex = asColor(new THREE.CanvasTexture(sc));
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(3.32, 2.08), new THREE.MeshBasicMaterial({ map: screenTex, toneMapped: false }));
  screen.position.set(0, 1.2, 0.066);
  hinge.add(screen);

  // light the keyboard from the screen
  const screenLight = new THREE.PointLight(CYAN, 0, 5, 2);
  screenLight.position.set(0, 1.0, 1.1);
  hinge.add(screenLight);

  // ── floor glow + ring ──
  const gradTex = (stops) => {
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const x = c.getContext('2d');
    const rg = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    stops.forEach(([o, col]) => rg.addColorStop(o, col));
    x.fillStyle = rg; x.fillRect(0, 0, 256, 256);
    return asColor(new THREE.CanvasTexture(c));
  };
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), new THREE.MeshBasicMaterial({
    map: gradTex([[0, 'rgba(71,200,255,0.30)'], [0.35, 'rgba(232,255,71,0.08)'], [1, 'rgba(0,0,0,0)']]),
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.01;
  root.add(floor);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 3.2), new THREE.MeshBasicMaterial({
    map: gradTex([[0, 'rgba(0,0,0,0.7)'], [1, 'rgba(0,0,0,0)']]), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  root.add(shadow);
  const ring = new THREE.Mesh(new THREE.RingGeometry(2.45, 2.48, 128),
    new THREE.MeshBasicMaterial({ color: CYAN, transparent: true, opacity: 0.35, side: THREE.DoubleSide }));
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.005;
  root.add(ring);
  const ring2 = new THREE.Mesh(new THREE.RingGeometry(2.72, 2.735, 128, 1, 0, Math.PI * 1.2),
    new THREE.MeshBasicMaterial({ color: ACCENT, transparent: true, opacity: 0.45, side: THREE.DoubleSide }));
  ring2.rotation.x = -Math.PI / 2;
  ring2.position.y = 0.006;
  root.add(ring2);

  // ── tech tiles orbiting the laptop ──
  const techs = [
    ['React', 'frontend', '#61dafb'], ['Python', 'backend', '#ffd43b'], ['Odoo', 'ERP', '#c77dce'],
    ['JS', 'ES2023', '#f7df1e'], ['Firebase', 'cloud', '#ffa000'], ['Git', 'version control', '#f05032'],
    ['Node.js', 'runtime', '#68a063'], ['SQL', 'PostgreSQL', '#4fa3e0'], ['HTML/CSS', 'layout', '#e44d26'],
    ['Playwright', 'testing', '#2ead33'],
  ];
  const tileGlass = new THREE.MeshStandardMaterial({ color: 0x16161f, metalness: 0.6, roughness: 0.25, transparent: true, opacity: 0.75 });
  const tiles = techs.map(([name, sub, col], i) => {
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const x = c.getContext('2d');
    x.fillStyle = 'rgba(14,14,22,0.92)'; x.fillRect(0, 0, 256, 256);
    x.strokeStyle = col; x.lineWidth = 8; x.strokeRect(10, 10, 236, 236);
    x.fillStyle = col; x.beginPath(); x.arc(52, 52, 13, 0, Math.PI * 2); x.fill();
    x.textAlign = 'center';
    x.fillStyle = '#f2f2f7'; x.font = `bold ${name.length > 7 ? 40 : name.length > 5 ? 48 : 64}px Outfit, Arial, sans-serif`;
    x.fillText(name, 128, 150);
    x.fillStyle = col; x.font = '26px monospace';
    x.fillText(sub, 128, 200);
    const tile = new THREE.Group();
    const body = roundedSlab(0.78, 0.78, 0.08, 0.1, tileGlass);
    tile.add(body);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.74, 0.74),
      new THREE.MeshBasicMaterial({ map: asColor(new THREE.CanvasTexture(c)), transparent: true, toneMapped: false }));
    face.position.z = 0.075;
    tile.add(face);
    tile.userData = { ang: (i / techs.length) * Math.PI * 2, lane: ((i * 7) % techs.length) / (techs.length - 1), spd: 0.11, face };
    root.add(tile);
    return tile;
  });

  // ── drifting particles ──
  const N = 320, pos = new Float32Array(N * 3), vel = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 16;
    pos[i * 3 + 1] = Math.random() * 9 - 3.5;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 0.5;
    vel[i] = 0.12 + Math.random() * 0.25;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: CYAN, size: 0.035, transparent: true, opacity: 0.7, depthWrite: false }));
  root.add(particles);

  // ── code editor content ──
  const C = { kw: '#c792ea', fn: '#82aaff', str: '#c3e88d', tag: '#f07178', at: '#ffcb6b', tx: '#e6e6ef', cm: '#676e95', ac: '#e8ff47' };
  const code = [
    [['import', C.kw], [' { useState } ', C.tx], ['from', C.kw], [" 'react'", C.str], [';', C.tx]],
    [['import', C.kw], [' Workstation ', C.tx], ['from', C.kw], [" './Workstation'", C.str], [';', C.tx]],
    [],
    [['export default function', C.kw], [' Hero', C.fn], ['() {', C.tx]],
    [['  const', C.kw], [' [role] = ', C.tx], ['useState', C.fn], ["('Odoo + React Dev')", C.str], [';', C.tx]],
    [['  return', C.kw], [' (', C.tx]],
    [['    <', C.tx], ['section', C.tag], [' className', C.at], ['=', C.tx], ['"hero"', C.str], ['>', C.tx]],
    [['      <', C.tx], ['h1', C.tag], ['>', C.tx], ['Abdelfattah Gamal', C.tx], ['</', C.tx], ['h1', C.tag], ['>', C.tx]],
    [['      <', C.tx], ['Workstation', C.fn], [' mode', C.at], ['=', C.tx], ['"3d"', C.str], [' />', C.tx]],
    [['    </', C.tx], ['section', C.tag], ['>', C.tx]],
    [['  );', C.tx]],
    [['}', C.tx]],
  ];
  const lineLen = code.map(l => l.reduce((a, [t]) => a + t.length, 0));
  const total = lineLen.reduce((a, b) => a + b + 1, 0);
  const files = ['src', '  App.jsx', '  Hero.jsx', '  Workstation.js', 'odoo', '  sale_order.py', '  views.xml', 'package.json'];

  function drawScreen(typed, now, buildDone) {
    const W = sc.width, H = sc.height;
    g.fillStyle = '#0b0b12'; g.fillRect(0, 0, W, H);
    // title bar
    g.fillStyle = '#15151f'; g.fillRect(0, 0, W, 44);
    ['#ff5f56', '#ffbd2e', '#27c93f'].forEach((c, i) => { g.beginPath(); g.arc(26 + i * 26, 22, 8, 0, Math.PI * 2); g.fillStyle = c; g.fill(); });
    g.fillStyle = '#8a8aa0'; g.font = '20px monospace'; g.textAlign = 'center';
    g.fillText('abdelfattah — portfolio', W / 2, 29); g.textAlign = 'left';
    // sidebar
    g.fillStyle = '#101018'; g.fillRect(0, 44, 200, H - 44 - 34);
    g.font = '19px monospace';
    files.forEach((f, i) => {
      const y = 82 + i * 30, active = f.trim() === 'Hero.jsx';
      if (active) { g.fillStyle = 'rgba(232,255,71,0.12)'; g.fillRect(0, y - 20, 200, 28); }
      g.fillStyle = active ? C.ac : (f.startsWith(' ') ? '#a0a0b8' : '#6b6b82');
      g.fillText(f.startsWith(' ') ? f : '▾ ' + f, 14, y);
    });
    // tab
    g.fillStyle = '#0b0b12'; g.fillRect(200, 44, 160, 38);
    g.fillStyle = '#15151f'; g.fillRect(360, 44, W - 360, 38);
    g.fillStyle = C.ac; g.fillRect(200, 80, 160, 2);
    g.fillStyle = '#e6e6ef'; g.font = '19px monospace'; g.fillText('Hero.jsx', 228, 69);
    // code with typing
    g.font = '21px monospace';
    let remaining = typed, cur = null;
    const top = 112, lh = 30, x0 = 262;
    code.forEach((parts, li) => {
      const y = top + li * lh;
      const lineDone = remaining >= lineLen[li];
      const isCur = !lineDone && remaining >= 0 && cur === null;
      if (isCur) { g.fillStyle = 'rgba(255,255,255,0.04)'; g.fillRect(200, y - 21, W - 200, lh); }
      g.fillStyle = isCur ? '#c8c8d8' : '#45455a';
      g.textAlign = 'right'; g.fillText(String(li + 1), 238, y); g.textAlign = 'left';
      let x = x0;
      parts.forEach(([t, col]) => {
        const piece = t.slice(0, Math.max(0, remaining));
        remaining -= piece.length;
        if (piece) { g.fillStyle = col; g.fillText(piece, x, y); }
        const w = g.measureText(piece).width;
        if (piece.length < t.length && cur === null) cur = { x: x + w, y };
        x += g.measureText(t).width;
      });
      if (cur === null && remaining === 0) cur = { x, y };
      remaining -= 1;
    });
    if (cur && Math.floor(now / 450) % 2 === 0) { g.fillStyle = C.ac; g.fillRect(cur.x + 1, cur.y - 19, 3, 24); }
    // terminal
    const ty = H - 34 - 110;
    g.fillStyle = '#0e0e16'; g.fillRect(200, ty, W - 200, 110);
    g.fillStyle = '#25253a'; g.fillRect(200, ty, W - 200, 1);
    g.font = '18px monospace';
    g.fillStyle = '#6b6b82'; g.fillText('TERMINAL', 222, ty + 26);
    g.fillStyle = '#e6e6ef'; g.fillText('$ npm run build', 222, ty + 58);
    if (buildDone) { g.fillStyle = '#27c93f'; g.fillText('✓ built in 1.9s — deployed to Vercel', 222, ty + 88); }
    else if (typed >= total) { g.fillStyle = '#8a8aa0'; g.fillText('building' + '.'.repeat(1 + Math.floor(now / 300) % 3), 222, ty + 88); }
    // status bar
    g.fillStyle = C.ac; g.fillRect(0, H - 34, W, 34);
    g.fillStyle = '#0b0b12'; g.font = 'bold 17px monospace';
    g.fillText('⎇ master   ✓ 0 errors', 16, H - 11);
    g.textAlign = 'right'; g.fillText('React · Python · Odoo   UTF-8', W - 16, H - 11); g.textAlign = 'left';
    screenTex.needsUpdate = true;
  }

  // ── sizing ──
  const L = { offsetX: 0, orbitX: 2.3, orbitZ: 2.0, hMin: 0.6, hMax: 2.4, tile: 1 };
  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    const aspect = w / h;
    camera.aspect = aspect;
    const tanHalf = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    let dist, lookY;
    if (aspect >= 1.1) {
      // laptop takes ~44% of the width, sits in the right half
      const visibleW = 3.6 / 0.38;
      dist = Math.max(7.2, visibleW / (2 * tanHalf * aspect));
      const vw = 2 * dist * tanHalf * aspect, vh = 2 * dist * tanHalf;
      L.offsetX = vw * 0.2;
      L.orbitX = vw * 0.44; L.orbitZ = 1.7;
      L.hMin = 1.15 - vh * 0.38; L.hMax = 1.15 + vh * 0.36;
      L.tile = 0.82;
      lookY = 1.15;
    } else {
      // tall screens: laptop at the top (~74% of the width on phones, ~56% on tablets),
      // the hero text starts over its lower half, tiles fall behind the text below
      const frac = w < 560 ? 0.74 : 0.56;
      const visibleW = 3.6 / frac;
      dist = visibleW / (2 * tanHalf * aspect);
      const vh = 2 * dist * tanHalf, vw = vh * aspect;
      const lapPx = 0.7 * frac * w, yc = 64 + lapPx / 2;
      lookY = 1.0 - (h / 2 - yc) * (vh / h);
      L.offsetX = 0;
      L.orbitX = vw * 0.42; L.orbitZ = 1.6;
      L.hMin = lookY - vh * 0.45; L.hMax = lookY + vh * 0.4;
      L.tile = 0.8;
    }
    camera.position.set(0, 3.0 + (lookY - 1.15), dist);
    lookAt.set(0, lookY, 0);
    camera.lookAt(lookAt);
    camera.updateProjectionMatrix();
    root.position.x = L.offsetX;
  }
  resize();
  on(window, 'resize', resize);

  let visible = true;
  const io = new IntersectionObserver(en => { visible = en[0].isIntersecting; });
  io.observe(host);
  subs.push(() => io.disconnect());

  let mx = 0, my = 0;
  on(window, 'pointermove', e => { mx = e.clientX / window.innerWidth - 0.5; my = e.clientY / window.innerHeight - 0.5; });

  // ── animation ──
  const LID_CLOSED = Math.PI / 2 - 0.03, LID_OPEN = -0.2;
  const ease = t => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
  const start = performance.now();
  let last = start, typed = reduceMotion ? total : 0, typeAcc = 0, holdUntil = 0, buildAt = 0, lastDraw = 0, raf = 0;
  let rotY = -0.35, rotX = 0;

  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (!visible) { last = now; return; }
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const t = (now - start) / 1000;

    // lid opens on load
    const open = reduceMotion ? 1 : ease((t - 0.3) / 1.6);
    hinge.rotation.x = LID_CLOSED + (LID_OPEN - LID_CLOSED) * open;
    screenLight.intensity = 1.4 * open;
    screen.material.color.setScalar(0.25 + 0.75 * open);

    // typing synced with key glow
    let buildDone = false;
    if (!reduceMotion && open > 0.95) {
      if (typed < total) {
        typeAcc += dt * 26;
        while (typeAcc >= 1 && typed < total) {
          typeAcc -= 1; typed++;
          const k = keys[(Math.random() * keys.length) | 0];
          k.heat = 1;
        }
        if (typed >= total) buildAt = t + 1.2;
      } else if (buildAt && t >= buildAt) {
        buildDone = true;
        if (!holdUntil) holdUntil = t + 3;
        if (t >= holdUntil) { typed = 0; holdUntil = 0; buildAt = 0; }
      }
    } else if (reduceMotion) buildDone = true;
    if (now - lastDraw > 33) { drawScreen(typed, now, buildDone); lastDraw = now; }

    keys.forEach(k => {
      k.heat = Math.max(0, k.heat - dt * 2.2);
      k.mat.emissive.setHex(k.tint).multiplyScalar(k.heat * 0.9);
    });

    // camera-ish motion: follow the mouse, gentle sway
    const sway = reduceMotion ? 0 : Math.sin(t * 0.35) * 0.12;
    rotY += ((-0.38 + mx * 0.45 + sway) - rotY) * 0.05;
    rotX += ((my * 0.12) - rotX) * 0.05;
    root.rotation.y = rotY;
    root.rotation.x = rotX;
    root.position.y = reduceMotion ? 0 : Math.sin(t * 0.9) * 0.05;
    root.position.x = L.offsetX;

    const s = reduceMotion ? 1 : 0.85 + 0.15 * ease(t / 1.2);
    root.scale.setScalar(s);

    ring.rotation.z = t * 0.08;
    ring2.rotation.z = -t * 0.18;

    tiles.forEach((tile, i) => {
      const u = tile.userData;
      const a = u.ang + (reduceMotion ? 0 : t * u.spd);
      tile.position.set(Math.cos(a) * L.orbitX - L.offsetX * 0.55, L.hMin + u.lane * (L.hMax - L.hMin) + Math.sin(t * 1.2 + i) * 0.1, Math.sin(a) * L.orbitZ - 1.1);
      tile.scale.setScalar(L.tile);
      tile.lookAt(camera.position);
      tile.rotation.z += Math.sin(t + i) * 0.08;
      const front = (Math.sin(a) + 1) / 2;
      u.face.material.opacity = 0.3 + 0.55 * front;
    });

    if (!reduceMotion) {
      for (let i = 0; i < N; i++) {
        pos[i * 3 + 1] += vel[i] * dt;
        if (pos[i * 3 + 1] > 5.5) pos[i * 3 + 1] = -3.5;
      }
      pGeo.attributes.position.needsUpdate = true;
    }

    renderer.render(scene, camera);
  }
  raf = requestAnimationFrame(frame);

  return function cleanup() {
    cancelAnimationFrame(raf);
    subs.forEach(f => f());
    renderer.dispose();
    if (renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
  };
}

export default initWorkstation;
