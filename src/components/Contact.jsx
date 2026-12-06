import { useState } from 'react';
import { FORM_ENDPOINT, WEB3FORMS_KEY, CONTACT_EMAIL } from '../config';

export default function Contact() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({ text: '', ok: true });

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = (data.get('name') || '').trim();
    const email = (data.get('email') || '').trim();
    const message = (data.get('message') || '').trim();

    // no service configured yet: open the visitor's email app with the message filled in
    if (!FORM_ENDPOINT) {
      const body = encodeURIComponent(message + '\n\n— ' + name + ' (' + email + ')');
      const subject = encodeURIComponent('Portfolio message from ' + name);
      window.location.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + subject + '&body=' + body;
      setStatus({ text: 'Opening your email app…', ok: true });
      return;
    }

    setSending(true);
    setStatus({ text: '', ok: true });
    try {
      const payload = { name, email, message, subject: 'New message from portfolio' };
      if (WEB3FORMS_KEY) payload.access_key = WEB3FORMS_KEY;
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === false) throw new Error('send failed');
      form.reset();
      setStatus({ text: 'Message sent ✓ Thanks, I will get back to you soon.', ok: true });
    } catch {
      setStatus({ text: 'Could not send right now. Please email me directly.', ok: false });
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact">
      <div className="container">
        <div className="contact-inner">
          <div className="reveal">
            <div className="section-label">Get In Touch</div>
            <h2 className="contact-big">
              LET'S<br />
              <span className="stroke">WORK</span><br />
              TOGETHER
            </h2>
            <p style={{color: "var(--gray)", fontSize: ".9rem", lineHeight: "1.7", marginBottom: "28px", fontWeight: "300"}}>
              Currently employed at TechlandBS, but open to exciting new challenges.<br />
              Whether you have a project, a role, or just want to chat — my inbox is open.
            </p>
            <div className="contact-links">
              <a href="mailto:abdelfattahgamal385@gmail.com" className="contact-link">
                <div className="contact-link-icon">✉️</div>
                abdelfattahgamal385@gmail.com
              </a>
              <a href="https://www.linkedin.com/in/abdelfattah-gamal-a462b7253/" target="_blank" className="contact-link">
                <div className="contact-link-icon">💼</div>
                linkedin.com/in/abdelfattah-gamal
              </a>
              <a href="https://github.com/abdelfattah8" target="_blank" className="contact-link">
                <div className="contact-link-icon">⌨️</div>
                github.com/abdelfattah8
              </a>
            </div>
          </div>

          <div className="reveal">
            <div className="hero-card contact-card">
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
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-field">
                <label>Your Name</label>
                <input type="text" name="name" placeholder="Ahmed Mohamed" required />
              </div>
              <div className="form-field">
                <label>Email Address</label>
                <input type="email" name="email" placeholder="ahmed@company.com" required />
              </div>
              <div className="form-field">
                <label>Message</label>
                <textarea name="message" placeholder="Tell me about your project…" required></textarea>
              </div>
              <button type="submit" className="form-submit" disabled={sending}>
                Send Message →
              </button>
              <p className="form-status" aria-live="polite" style={{ color: status.ok ? '#10b981' : '#f87171' }}>{status.text}</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
