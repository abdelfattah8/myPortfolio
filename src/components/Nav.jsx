import { useState } from 'react';

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <nav id="navbar">
      <div className="container nav-inner">
        <a href="#" className="nav-logo">AG<span>.</span></a>
        <button className={`hamburger${open ? ' open' : ''}`} aria-label="menu" aria-expanded={open} onClick={() => setOpen(o => !o)}>
          <span></span><span></span><span></span>
        </button>
        <ul className={`nav-links${open ? ' open' : ''}`} onClick={() => setOpen(false)}>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#contact">Contact</a></li>
          <li><a href="#contact" className="nav-cta">Hire Me</a></li>
        </ul>
      </div>
    </nav>
  );
}
