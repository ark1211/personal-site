export default function Contact() {
  return (
    <section className="section section-contact">
      <div className="blob" style={{ width: 520, height: 520, top: "8%", left: "15%", background: "#1d4ed8", animationDuration: "15s" }} />
      <div className="blob" style={{ width: 320, height: 320, bottom: "12%", right: "12%", background: "#2563eb", animationDuration: "10s", animationDelay: "3s" }} />

      <div className="section-content">
        <p className="section-label fade-up">03 — Contact</p>
        <h2 className="section-heading fade-up">Get In Touch</h2>
        <div className="divider fade-up" />
        <p className="contact-message fade-up">
          Whether you have a project in mind, a question, or just want to say hello —
          my inbox is always open.
        </p>
        <a className="contact-email fade-up" href="mailto:your@email.com">
          your@email.com
        </a>
        <div className="social-links fade-up">
          <a className="social-link" href="https://github.com/yourusername" target="_blank" rel="noreferrer">GitHub</a>
          <a className="social-link" href="https://linkedin.com/in/yourusername" target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="social-link" href="https://twitter.com/yourusername" target="_blank" rel="noreferrer">Twitter</a>
        </div>
      </div>
    </section>
  );
}
