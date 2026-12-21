"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const projects = [
  { no: "01", name: "Maison Noire", type: "Identity / Digital", tone: "dark" },
  { no: "02", name: "Forma", type: "Digital Experience", tone: "stone" },
  { no: "03", name: "Aster", type: "Art Direction", tone: "light" },
];

const capabilities = [
  "Brand identity",
  "Web design & development",
  "Art direction",
  "Digital experiences",
];

export default function Home() {
  const [open, setOpen] = useState(false);

  return (
    <main>
      <header className="header">
        <a href="#top" className="header-logo" aria-label="LUME STUDIO home">
          <img src="/lume-logo.webp" alt="LUME STUDIO" />
        </a>

        <nav className={`nav ${open ? "nav-open" : ""}`}>
          <a href="#work" onClick={() => setOpen(false)}>Work</a>
          <a href="#studio" onClick={() => setOpen(false)}>Studio</a>
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
        </nav>

        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      <section id="top" className="hero">
        <div className="hero-meta">
          <span>Independent creative studio</span>
          <span>Worldwide / 2026</span>
        </div>

        <div className="hero-core">
          <img className="hero-mark" src="/lume-mark.webp" alt="" aria-hidden="true" />
          <h1>LUME</h1>
          <p>We create identities, websites and digital experiences with quiet confidence.</p>
        </div>

        <div className="hero-bottom">
          <span>Scroll to explore</span>
          <span className="hero-line" />
          <span>01 / 04</span>
        </div>
      </section>

      <section id="work" className="work">
        <div className="section-intro">
          <span className="label">Selected work</span>
          <p>Small selection. Considered from first idea to final pixel.</p>
        </div>

        <div className="projects">
          {projects.map((project) => (
            <a className="project" href="#contact" key={project.no}>
              <div className={`project-art ${project.tone}`}>
                <span className="project-number">{project.no}</span>
                <div className="art-object" />
                <span className="art-caption">L / {project.no}</span>
              </div>
              <div className="project-info">
                <div>
                  <h2>{project.name}</h2>
                  <span>{project.type}</span>
                </div>
                <ArrowUpRight size={19} strokeWidth={1.25} />
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="studio" className="studio">
        <div className="studio-top">
          <span className="label">The studio</span>
          <span>02 / 04</span>
        </div>
        <div className="studio-copy">
          <h2>Good design<br /><i>doesn&apos;t ask for attention.</i></h2>
          <p>
            LUME is an independent creative agency for people building something
            worth remembering. We bring identity, digital craft and art direction
            into one considered point of view.
          </p>
        </div>
      </section>

      <section className="capabilities">
        <div className="capabilities-heading">
          <span className="label">What we do</span>
          <span>03 / 04</span>
        </div>
        <div className="capability-list">
          {capabilities.map((item, index) => (
            <div className="capability-row" key={item}>
              <span>0{index + 1}</span>
              <h3>{item}</h3>
              <ArrowUpRight size={18} strokeWidth={1.2} />
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="contact-top">
          <span className="label">Start a project</span>
          <span>04 / 04</span>
        </div>
        <div className="contact-main">
          <p>Have an idea with<br /><i>potential?</i></p>
          <a href="mailto:hello@lumestudio.agency">
            hello@lumestudio.agency
            <ArrowUpRight size={25} strokeWidth={1.15} />
          </a>
        </div>
        <div className="contact-footer">
          <span>LUME STUDIO</span>
          <span>Independent / Worldwide</span>
          <span>© 2026</span>
        </div>
      </section>
    </main>
  );
}
