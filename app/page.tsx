"use client";

import { useEffect, useState } from "react";

const work = [
  { no: "01", title: "MONUMENT", type: "Digital / Direction", year: "2026", tone: "black" },
  { no: "02", title: "FORMA", type: "Identity / Digital", year: "2026", tone: "stone" },
  { no: "03", title: "ATELIER 01", type: "Experience / Art Direction", year: "2026", tone: "warm" },
];

const services = [
  ["01", "Identity", "Brand systems, art direction and visual worlds."],
  ["02", "Digital", "Websites and digital products built with precision."],
  ["03", "Experience", "Motion, interaction and environments with purpose."],
];

export default function Home() {
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12 }
    );
    items.forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menu);
    return () => document.body.classList.remove("menu-open");
  }, [menu]);

  const close = () => setMenu(false);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="LUME STUDIO home" onClick={close}>
          <img src="/lume-logo.webp" alt="LUME STUDIO" />
        </a>

        <nav className={`main-nav ${menu ? "open" : ""}`} aria-label="Main navigation">
          <a href="#work" onClick={close}>Work</a>
          <a href="#studio" onClick={close}>Studio</a>
          <a href="#services" onClick={close}>Services</a>
          <a href="#contact" onClick={close}>Contact</a>
        </nav>

        <a className="header-cta" href="#contact">Start a project <span>↗</span></a>

        <button
          className="menu-button"
          aria-label={menu ? "Close navigation" : "Open navigation"}
          aria-expanded={menu}
          onClick={() => setMenu(v => !v)}
        >
          <span />
          <span />
        </button>
      </header>

      <section id="top" className="hero">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-top">
          <span>Independent creative agency</span>
          <span>Design / Technology / Direction</span>
        </div>

        <div className="hero-center">
          <div className="hero-symbol"><img src="/lume-mark.webp" alt="" /></div>
          <h1>LUME</h1>
          <p>We shape brands and digital experiences<br className="desktop-only" /> for people building what comes next.</p>
        </div>

        <div className="hero-bottom">
          <span>Scroll to explore</span>
          <span className="scroll-rule" />
          <span>01 — 04</span>
        </div>

        <div className="hero-orbit orbit-one" aria-hidden="true" />
        <div className="hero-orbit orbit-two" aria-hidden="true" />
      </section>

      <section id="work" className="work section">
        <div className="section-head" data-reveal>
          <div>
            <span className="eyebrow">Selected work</span>
            <h2>Made with<br /><i>intention.</i></h2>
          </div>
          <p>A small collection of identities, websites and digital worlds. Each piece is built around one clear idea.</p>
        </div>

        <div className="work-list">
          {work.map(item => (
            <a className={`work-item ${item.tone}`} href="#contact" key={item.no} data-reveal>
              <div className="work-canvas">
                <span className="work-no">{item.no}</span>
                <div className="architecture" aria-hidden="true">
                  <div className="plane plane-a" />
                  <div className="plane plane-b" />
                  <div className="light-cut" />
                  <div className="object" />
                </div>
                <span className="canvas-caption">LUME / {item.no}</span>
              </div>
              <div className="work-meta">
                <div>
                  <h3>{item.title}</h3>
                  <span>{item.type}</span>
                </div>
                <div className="work-year">{item.year} <b>↗</b></div>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="studio" className="studio section-dark">
        <div className="studio-top" data-reveal>
          <span className="eyebrow">The studio</span>
          <span>02 — 04</span>
        </div>

        <div className="studio-layout">
          <div className="studio-visual" data-reveal aria-hidden="true">
            <div className="room">
              <div className="room-wall" />
              <div className="room-floor" />
              <div className="room-light" />
              <div className="room-object" />
            </div>
          </div>

          <div className="studio-copy" data-reveal>
            <p className="studio-kicker">A small studio with a clear point of view.</p>
            <h2>Quietly<br /><i>distinctive.</i></h2>
            <p className="studio-body">
              LUME is an independent creative agency combining identity, digital craft and art direction.
              We believe the best work feels inevitable: considered, useful and impossible to confuse with anything else.
            </p>
            <a className="text-link" href="#services">Discover our approach <span>↗</span></a>
          </div>
        </div>
      </section>

      <section id="services" className="services section">
        <div className="services-head" data-reveal>
          <span className="eyebrow">What we do</span>
          <span>03 — 04</span>
        </div>
        <div className="services-intro" data-reveal>
          <h2>Less, but<br /><i>better.</i></h2>
          <p>We work across the few disciplines that matter most to how a brand is seen, felt and remembered.</p>
        </div>

        <div className="service-list">
          {services.map(([no, title, copy]) => (
            <div className="service-row" key={no} data-reveal>
              <span className="service-no">{no}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
              <span className="service-arrow" aria-hidden="true">↗</span>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="contact-top">
          <span className="eyebrow">Start a project</span>
          <span>04 — 04</span>
        </div>
        <div className="contact-main" data-reveal>
          <span className="contact-small">Have something worth making?</span>
          <h2>Let&apos;s make<br /><i>it memorable.</i></h2>
          <a className="contact-email" href="mailto:hello@lumestudio.agency">
            <span>hello@lumestudio.agency</span>
            <b>↗</b>
          </a>
        </div>
        <footer className="footer">
          <span>LUME STUDIO</span>
          <span>Independent / Worldwide</span>
          <span>© 2026</span>
        </footer>
      </section>
    </main>
  );
}
