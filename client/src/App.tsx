import { useEffect, useRef, useState } from "react";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import "./styles.css";

const NAV_LABELS = ["Hero", "About", "Projects", "Contact"];

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const sections = container.querySelectorAll<HTMLElement>(".section");

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Array.from(sections).indexOf(entry.target as HTMLElement);
            if (idx !== -1) setActiveSection(idx);
            entry.target.classList.add("is-active");
          }
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const scrollTo = (i: number) => {
    containerRef.current
      ?.querySelectorAll<HTMLElement>(".section")
      [i]?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="scroll-container" ref={containerRef}>
      <nav className="nav-dots" aria-label="Page sections">
        {NAV_LABELS.map((label, i) => (
          <button
            key={i}
            className={`nav-dot${activeSection === i ? " active" : ""}`}
            onClick={() => scrollTo(i)}
            aria-label={`Scroll to ${label}`}
          />
        ))}
      </nav>
      <Hero />
      <About />
      <Projects />
      <Contact />
    </div>
  );
}
