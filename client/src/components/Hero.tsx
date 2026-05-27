export default function Hero() {
  return (
    <section className="section section-hero">
      <div className="blob" style={{ width: 520, height: 520, top: "-8%", left: "-4%", background: "#6c63ff", animationDuration: "10s" }} />
      <div className="blob" style={{ width: 360, height: 360, bottom: "8%", right: "8%", background: "#3b82f6", animationDuration: "14s", animationDelay: "3s" }} />
      <div className="blob" style={{ width: 260, height: 260, top: "35%", right: "22%", background: "#8b5cf6", animationDuration: "8s", animationDelay: "1.5s" }} />

      <div className="section-content">
        <p className="hero-overline fade-up">Welcome</p>
        <h1 className="hero-name fade-up">YOUR NAME</h1>
        <p className="hero-role fade-up">Software Engineer &nbsp;·&nbsp; Builder &nbsp;·&nbsp; Creator</p>
      </div>

      <div className="hero-scroll">
        <div className="hero-scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  );
}
