const PROJECTS = [
  {
    name: "Project Alpha",
    desc: "A full-stack web application that streamlines team collaboration with real-time updates and an intuitive interface.",
    tech: ["React", "Node.js", "MongoDB", "WebSockets"],
  },
  {
    name: "Project Beta",
    desc: "An AI-powered tool that analyzes data patterns and generates actionable insights through a clean dashboard.",
    tech: ["Python", "FastAPI", "Claude AI", "PostgreSQL"],
  },
  {
    name: "Project Gamma",
    desc: "A mobile-first progressive web app focused on performance and offline capabilities for field operations.",
    tech: ["React", "TypeScript", "PWA", "IndexedDB"],
  },
];

export default function Projects() {
  return (
    <section className="section section-projects">
      <div className="blob" style={{ width: 460, height: 460, top: "-4%", left: "-2%", background: "#7c3aed", animationDuration: "11s" }} />
      <div className="blob" style={{ width: 320, height: 320, bottom: "2%", right: "4%", background: "#a855f7", animationDuration: "13s", animationDelay: "2.5s" }} />

      <div className="section-content">
        <p className="section-label fade-up">02 — Work</p>
        <h2 className="section-heading fade-up">Projects</h2>
        <div className="divider fade-up" />
        <div className="project-grid fade-up">
          {PROJECTS.map((p) => (
            <div key={p.name} className="project-card">
              <p className="project-name">{p.name}</p>
              <p className="project-desc">{p.desc}</p>
              <div className="project-tech">
                {p.tech.map((t) => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
