"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpRight, Menu, X } from "lucide-react";

const capabilities = [
  ["01", "Digital", "Websites & digital experiences"],
  ["02", "Identity", "Brand systems & visual direction"],
  ["03", "Experience", "Interactive worlds & motion"],
  ["04", "Direction", "Art direction & creative strategy"],
];

const projects = [
  {
    number: "01",
    type: "DIGITAL EXPERIENCE",
    title: "MONUMENT",
    detail: "A quiet digital home for an architectural practice.",
    className: "project-monument",
  },
  {
    number: "02",
    type: "BRAND IDENTITY",
    title: "NOIR ATELIER",
    detail: "A visual system built around material, space and restraint.",
    className: "project-noir",
  },
  {
    number: "03",
    type: "EXPERIENCE",
    title: "OBJECT / 01",
    detail: "An interactive study in light, form and movement.",
    className: "project-object",
  },
];

export default function Home() {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenu(false);

  return (
    <main>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <a className="brand" href="#top" aria-label="LUME STUDIO home" onClick={closeMenu}>
          <img src="/lume-logo.webp" alt="LUME STUDIO" />
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#studio">Studio</a>
          <a href="#capabilities">Capabilities</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="menu-button" onClick={() => setMenu(!menu)} aria-label="Toggle menu">
          {menu ? <X size={21} strokeWidth={1.5} /> : <Menu size={21} strokeWidth={1.5} />}
        </button>
      </header>

      <div className={`mobile-menu ${menu ? "open" : ""}`}>
        <a href="#work" onClick={closeMenu}>Work</a>
        <a href="#studio" onClick={closeMenu}>Studio</a>
        <a href="#capabilities" onClick={closeMenu}>Capabilities</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
        <span>LUME STUDIO / DIGITAL AGENCY</span>
      </div>

      <section id="top" className="hero">
        <div className="hero-atmosphere" aria-hidden="true">
          <div className="hero-orb" />
          <div className="hero-line hero-line-one" />
          <div className="hero-line hero-line-two" />
        </div>
        <div className="hero-copy">
          <p className="eyebrow">CREATIVE DIGITAL AGENCY / 2026</p>
          <h1>
            We make
            <span>digital</span>
            <em>feel rare.</em>
          </h1>
          <p className="hero-intro">
            LUME STUDIO creates distinctive websites, identities and digital experiences
            for brands that care how they are remembered.
          </p>
        </div>
        <a className="scroll-cue" href="#work">
          <span>Explore the work</span>
          <ArrowDown size={16} strokeWidth={1.25} />
        </a>
        <div className="hero-index">L / 001</div>
      </section>

      <section id="work" className="work-section section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">SELECTED WORK / STUDIES</span>
            <h2>Built to be<br /><i>remembered.</i></h2>
          </div>
          <p>Every project is an exercise in clarity, atmosphere and character.</p>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article className={`project ${project.className}`} key={project.number}>
              <div className="project-visual">
                <div className="visual-frame">
                  <span className="visual-number">{project.number}</span>
                  <span className="visual-mark">LUME</span>
                  <div className="visual-object" />
                  <div className="visual-glow" />
                </div>
                <div className="project-overlay">
                  <span>{project.type}</span>
                  <ArrowUpRight size={18} strokeWidth={1.25} />
                </div>
              </div>
              <div className="project-meta">
                <div>
                  <span className="project-kicker">{project.type}</span>
                  <h3>{project.title}</h3>
                </div>
                <p>{project.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="studio" className="statement-section section">
        <div className="statement-number">02</div>
        <div className="statement-content">
          <span className="eyebrow">THE STUDIO</span>
          <p className="statement">
            We believe <strong>taste is a business advantage.</strong>
            LUME combines design, technology and art direction to create digital
            presence with the confidence of a physical space.
          </p>
          <div className="statement-foot">
            <span>Independent / Global</span>
            <span>Design × Technology × Direction</span>
          </div>
        </div>
      </section>

      <section id="capabilities" className="capabilities-section section">
        <div className="section-heading compact">
          <span className="eyebrow">CAPABILITIES</span>
          <h2>One studio.<br /><i>Many forms.</i></h2>
        </div>
        <div className="capability-list">
          {capabilities.map(([num, title, desc]) => (
            <div className="capability" key={num}>
              <span>{num}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
              <ArrowUpRight size={18} strokeWidth={1.25} />
            </div>
          ))}
        </div>
      </section>

      <section className="manifesto-section">
        <div className="manifesto-architecture" aria-hidden="true">
          <div className="arch arch-back" />
          <div className="arch arch-mid" />
          <div className="arch arch-front" />
        </div>
        <div className="manifesto-copy">
          <span className="eyebrow">THE LUME APPROACH</span>
          <h2>Less noise.<br /><i>More presence.</i></h2>
          <p>
            We remove what does not matter until the essential becomes impossible
            to ignore.
          </p>
        </div>
      </section>

      <section id="contact" className="contact-section section">
        <div className="contact-top">
          <span className="eyebrow">START A PROJECT</span>
          <span className="contact-index">03 / 03</span>
        </div>
        <div className="contact-main">
          <h2>Let&apos;s make<br /><i>something exceptional.</i></h2>
          <a className="contact-link" href="mailto:hello@lumestudio.agency">
            <span>hello@lumestudio.agency</span>
            <ArrowUpRight size={26} strokeWidth={1.2} />
          </a>
        </div>
      </section>

      <footer className="footer">
        <img src="/lume-logo.webp" alt="LUME STUDIO" />
        <div>
          <span>© 2026 LUME STUDIO</span>
          <span>Creative Digital Agency</span>
        </div>
        <a href="#top">Back to top <ArrowUp size={14} strokeWidth={1.25} /></a>
      </footer>
    </main>
  );
}
