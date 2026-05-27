const SKILLS = [
  "React", "TypeScript", "Node.js", "Python",
  "MongoDB", "PostgreSQL", "AWS", "Docker",
  "GraphQL", "Git",
];

export default function About() {
  return (
    <section className="section section-about">
      <div className="blob" style={{ width: 420, height: 420, top: "5%", right: "-4%", background: "#10b981", animationDuration: "12s" }} />
      <div className="blob" style={{ width: 300, height: 300, bottom: "8%", left: "4%", background: "#059669", animationDuration: "9s", animationDelay: "2s" }} />

      <div className="section-content">
        <p className="section-label fade-up">01 — About</p>
        <h2 className="section-heading fade-up">About Me</h2>
        <div className="divider fade-up" />
        <p className="about-bio fade-up">
          Hi, I'm <strong>YOUR NAME</strong>. I'm a passionate developer with a love for building
          elegant solutions to complex problems. I specialize in full-stack web development and enjoy
          crafting experiences that are both performant and delightful to use.
        </p>
        <div className="skills fade-up">
          {SKILLS.map((s) => (
            <span key={s} className="skill-tag">{s}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
