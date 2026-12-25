import React, { useEffect, useState } from "react";
import CustomCursor from "./components/CustomCursor";
import MenuToggle from "./components/MenuToggle";
import ServiceCard from "./components/ServiceCard";
import "./App.css";

const services = [
  {
    number: "01",
    title: "Software solutions",
    description:
      "We assess how your teams work, recommend right-fit systems and build software that brings your people and information together.",
    icon: "software",
    items: [
      "Custom business applications",
      "Websites and web applications",
      "Business management systems",
      "Database design and development",
      "System integration and maintenance",
    ],
  },
  {
    number: "02",
    title: "Hardware solutions",
    description:
      "We advise on the equipment and infrastructure you need, then configure, install and support it.",
    icon: "hardware",
    items: [
      "Computer supply and configuration",
      "Hardware installation and upgrades",
      "Troubleshooting and repair",
      "Networking infrastructure",
      "Equipment setup and maintenance",
    ],
  },
  {
    number: "03",
    title: "Programming & development",
    description:
      "When existing tools fall short, we shape and engineer custom code, integrations and automation around your requirements.",
    icon: "code",
    items: [
      "Frontend and backend development",
      "API development and integration",
      "Workflow automation",
      "Custom digital tools",
      "Software maintenance",
    ],
  },
];

const projects = [
  {
    category: "Business systems · Illustrative concept",
    title: "A clearer view of daily operations",
    description:
      "A sample operations dashboard concept showing how business information can be brought into one useful workspace.",
    technologies: ["React", "API integration", "Data visualisation"],
    visual: "dashboard",
  },
  {
    category: "Infrastructure · Illustrative concept",
    title: "A more connected workplace",
    description:
      "A sample infrastructure concept bringing device setup, network planning and ongoing support into one considered approach.",
    technologies: ["Network design", "Hardware", "IT support"],
    visual: "network",
  },
];

const CONTACT_EMAIL = "";
const WHATSAPP_URL = "";

const navLinks = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Services", "#services"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className={diagonal ? "arrow-icon arrow-icon--diagonal" : "arrow-icon"}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M3.5 10h12m-5-5 5 5-5 5" />
    </svg>
  );
}

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  );
}

function BrandLogo() {
  return (
    <>
      <BrandMark />
      <span className="brand-name">
        ARC <span>INTEGRATED</span>
      </span>
    </>
  );
}

function ProjectVisual({ type }) {
  if (type === "dashboard") {
    return (
      <div className="project-visual project-visual--dashboard" aria-hidden="true">
        <div className="dashboard-window">
          <div className="window-top">
            <span />
            <span />
            <span />
            <i />
          </div>
          <div className="dashboard-content">
            <div className="dashboard-rail">
              <b />
              <span />
              <span />
              <span />
            </div>
            <div className="dashboard-main">
              <div className="dashboard-heading">
                <span />
                <b />
              </div>
              <div className="dashboard-stats">
                <i />
                <i />
                <i />
              </div>
              <div className="dashboard-chart">
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className="dashboard-footer">
                <span />
                <span />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="project-visual project-visual--network" aria-hidden="true">
      <div className="network-grid" />
      <div className="network-line network-line--one" />
      <div className="network-line network-line--two" />
      <div className="network-node network-node--core">
        <BrandMark />
      </div>
      <div className="network-node network-node--one">
        <span />
      </div>
      <div className="network-node network-node--two">
        <span />
      </div>
      <div className="network-node network-node--three">
        <span />
      </div>
      <div className="network-caption">CONNECTED SYSTEMS / 01</div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const [formFeedback, setFormFeedback] = useState("");

  useEffect(() => {
    if (!menuOpen) return undefined;

    function closeOnOutsideInteraction(event) {
      if (!(event.target instanceof Element)) return;
      if (event.target.closest("#primary-navigation, .arc-menu-toggle")) return;
      setMenuOpen(false);
    }

    function closeOnEscape(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    document.addEventListener("pointerdown", closeOnOutsideInteraction);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideInteraction);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  useEffect(() => {
    document.title = "ARC Integrated — Technology. Engineered Around You.";
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }
    description.content =
      "ARC Integrated delivers practical software, hardware and custom technology solutions for businesses and individuals.";
  }, []);

  function chooseService(service) {
    setSelectedService(service);
    setMenuOpen(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setFormFeedback(
      "Your details are valid, but this site is not connected to a submission service yet. No message has been sent."
    );
  }

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#home" aria-label="ARC Integrated home">
            <BrandLogo />
          </a>
          <MenuToggle
            open={menuOpen}
            onChange={(event) => setMenuOpen(event.target.checked)}
            controls="primary-navigation"
          />
          <nav
            className={menuOpen ? "primary-nav primary-nav--open" : "primary-nav"}
            id="primary-navigation"
            aria-label="Main navigation"
          >
            {navLinks.map(([label, href]) => (
              <a key={label} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
            <a
              className="button button--small button--accent nav-cta"
              href="#contact"
              onClick={() => setMenuOpen(false)}
            >
              Speak with a Consultant <ArrowIcon />
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow-line" />
                Your technology consultancy
              </p>
              <h1>
                Technology.
                <br />
                Engineered
                <br />
                <span>Around You.</span>
              </h1>
              <p className="hero-intro">
                We help you make confident technology decisions, then design
                and deliver the right mix of software, hardware and custom
                programming to move your business forward.
              </p>
              <div className="hero-actions">
                <a className="button button--accent" href="#contact">
                  Discuss Your Needs <ArrowIcon />
                </a>
                <a className="text-link text-link--light" href="#services">
                  Explore our services <ArrowIcon />
                </a>
              </div>
              <div className="hero-note">
                <span className="note-rule" />
                <span>Independent advice. Thoughtful delivery.</span>
              </div>
            </div>

            <div
              className="hero-visual"
              role="img"
              aria-label="Illustration of connected software, hardware and development services"
            >
              <div className="visual-topline">
                <span>ARC / SYSTEMS IN PRACTICE</span>
                <span>01 — 03</span>
              </div>
              <div className="system-diagram">
                <div className="diagram-lines" aria-hidden="true">
                  <span className="diagram-line diagram-line--a" />
                  <span className="diagram-line diagram-line--b" />
                  <span className="diagram-line diagram-line--c" />
                </div>
                <div className="diagram-node diagram-node--software">
                  <span className="node-index">01 / SOFTWARE</span>
                  <div className="software-glyph">
                    <span />
                    <span />
                    <span />
                  </div>
                  <strong>Business systems</strong>
                  <small>Tools that work together</small>
                </div>
                <div className="diagram-node diagram-node--core">
                  <div className="core-orbit core-orbit--one" />
                  <div className="core-orbit core-orbit--two" />
                  <BrandMark />
                  <span>YOUR BUSINESS</span>
                </div>
                <div className="diagram-node diagram-node--hardware">
                  <span className="node-index">02 / HARDWARE</span>
                  <div className="hardware-glyph">
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                  <strong>Connected infrastructure</strong>
                  <small>Reliable from the ground up</small>
                </div>
                <div className="diagram-node diagram-node--code">
                  <span className="node-index">03 / DEVELOPMENT</span>
                  <div className="code-glyph">
                    <span>〈</span>
                    <i />
                    <span>〉</span>
                  </div>
                  <strong>Custom-built solutions</strong>
                  <small>Made for the way you work</small>
                </div>
                <span className="diagram-coordinate">FIG 01. / A CONNECTED APPROACH</span>
              </div>
              <div className="visual-bottomline">
                <span>SOFTWARE</span>
                <i />
                <span>HARDWARE</span>
                <i />
                <span>PROGRAMMING</span>
              </div>
            </div>
          </div>
          <div className="hero-bottom">
            <span>Your technology partner from first question to delivery.</span>
            <a href="#about" aria-label="Scroll to about ARC Integrated">
              <span>SCROLL TO EXPLORE</span>
              <span className="scroll-indicator">↓</span>
            </a>
          </div>
        </section>

        <section className="intro-section section-pad" id="about">
          <div className="section-shell intro-grid">
            <div className="intro-heading">
              <p className="eyebrow"><span className="eyebrow-line" />Your technology partner</p>
              <h2>Technology<br />with a <em>purpose.</em></h2>
            </div>
            <div className="intro-copy">
              <p className="intro-lead">
                We’re a technology consultancy that turns business challenges
                into clear, workable technology plans—and delivers the
                solutions to match.
              </p>
              <p>
                ARC Integrated works with individuals, startups and
                organisations to understand the way they work, identify where
                technology can help, and recommend a practical way forward.
                From independent guidance to hands-on software, hardware and
                custom development, each engagement starts with your needs—not
                a one-size-fits-all product.
              </p>
              <a className="text-link" href="#contact">
                Let’s talk about what you need <ArrowIcon />
              </a>
            </div>
            <div className="intro-statement">
              <span className="statement-mark">“</span>
              <p>Good technology starts with the right questions.</p>
              <span className="statement-caption">A considered approach, from day one.</span>
            </div>
          </div>
        </section>

        <section className="services-section section-pad" id="services">
          <div className="section-shell">
            <div className="section-heading section-heading--services">
              <div>
                <p className="eyebrow eyebrow--light"><span className="eyebrow-line" />Advice through delivery</p>
                <h2>Clear advice.<br /><em>Connected solutions.</em></h2>
              </div>
              <p className="section-heading-copy">
                We help you understand your options, choose an approach that
                fits, then bring the right expertise together to deliver it.
              </p>
            </div>
            <div className="services-grid">
              {services.map((service) => (
                <ServiceCard
                  key={service.number}
                  {...service}
                  featured={service.icon === "software"}
                  onSelect={() => chooseService(service.title)}
                />
              ))}
            </div>
            <div className="services-foot">
              <span>Practical expertise, shaped to fit.</span>
              <a className="text-link text-link--light" href="#contact">
                Discuss your requirements <ArrowIcon />
              </a>
            </div>
          </div>
        </section>

        <section className="values-section section-pad">
          <div className="section-shell values-layout">
            <div className="values-heading">
              <p className="eyebrow"><span className="eyebrow-line" />The ARC difference</p>
              <h2>Built on<br /><em>understanding.</em></h2>
              <p>
                Good outcomes are never one-size-fits-all. They come from
                listening closely and solving the right problem.
              </p>
            </div>
            <div className="values-list">
              <article className="value-row">
                <span className="value-number">01</span>
                <div>
                  <h3>Client-focused, always</h3>
                  <p>We understand your goals and constraints before recommending a direction.</p>
                </div>
                <span className="value-symbol">↗</span>
              </article>
              <article className="value-row">
                <span className="value-number">02</span>
                <div>
                  <h3>Practical by design</h3>
                  <p>Our recommendations are grounded in your needs, budget and existing setup.</p>
                </div>
                <span className="value-symbol">↗</span>
              </article>
              <article className="value-row">
                <span className="value-number">03</span>
                <div>
                  <h3>Made to work together</h3>
                  <p>We connect the strategy, implementation and ongoing support around one plan.</p>
                </div>
                <span className="value-symbol">↗</span>
              </article>
              <article className="value-row">
                <span className="value-number">04</span>
                <div>
                  <h3>Here for the long term</h3>
                  <p>Work with a thoughtful partner from early advice through delivery and beyond.</p>
                </div>
                <span className="value-symbol">↗</span>
              </article>
            </div>
          </div>
        </section>

        <section className="process-section section-pad">
          <div className="section-shell">
            <div className="section-heading process-heading">
              <div>
                <p className="eyebrow"><span className="eyebrow-line" />How we work</p>
                <h2>Clear thinking.<br /><em>Thoughtful delivery.</em></h2>
              </div>
              <p className="section-heading-copy">
                A straightforward process that keeps you involved at every
                important step.
              </p>
            </div>
            <ol className="process-list">
              <li>
                <span className="process-number">01</span>
                <div className="process-rule" />
                <h3>Discover</h3>
                <p>We learn about your needs, challenges and the outcomes you want to achieve.</p>
              </li>
              <li>
                <span className="process-number">02</span>
                <div className="process-rule" />
                <h3>Plan</h3>
                <p>We identify the right technology, tools and implementation strategy together.</p>
              </li>
              <li>
                <span className="process-number">03</span>
                <div className="process-rule" />
                <h3>Build</h3>
                <p>We develop, configure, test and refine the solution with care.</p>
              </li>
              <li>
                <span className="process-number">04</span>
                <div className="process-rule" />
                <h3>Deliver & support</h3>
                <p>We deploy your solution and provide ongoing assistance where required.</p>
              </li>
            </ol>
          </div>
        </section>

        <section className="projects-section section-pad" id="projects">
          <div className="section-shell">
            <div className="section-heading projects-heading">
              <div>
                <p className="eyebrow eyebrow--light"><span className="eyebrow-line" />Selected capabilities</p>
                <h2>Solutions in<br /><em>the making.</em></h2>
              </div>
              <p className="section-heading-copy">
                A glimpse of the kinds of challenges we can help solve. These
                illustrative concepts are not client projects.
              </p>
            </div>
            <div className="projects-grid">
              {projects.map((project, index) => (
                <article className="project-card" key={project.title}>
                  <ProjectVisual type={project.visual} />
                  <div className="project-meta">
                    <span>{project.category}</span>
                    <span>0{index + 1}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tech">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                  <a className="text-link text-link--light" href="#contact">
                    Discuss a similar need <ArrowIcon diagonal />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="section-shell contact-layout">
            <div className="contact-copy">
              <p className="eyebrow"><span className="eyebrow-line" />Start a conversation</p>
              <h2>Let’s build<br />something<br /><em>that works.</em></h2>
              <p className="contact-intro">
                Have an idea, a business challenge or a technology requirement?
                Tell us what you need and let’s work towards the right solution.
              </p>
              <div className="contact-details">
                <div>
                  <span className="detail-label">EMAIL</span>
                  {CONTACT_EMAIL ? (
                    <a className="detail-value" href={`mailto:${CONTACT_EMAIL}`}>
                      {CONTACT_EMAIL}
                    </a>
                  ) : (
                    <span className="detail-value">Contact details to be added</span>
                  )}
                </div>
                <div>
                  <span className="detail-label">WHATSAPP</span>
                  {WHATSAPP_URL ? (
                    <a
                      className="detail-value whatsapp-link"
                      href={WHATSAPP_URL}
                      rel="noreferrer"
                      target="_blank"
                    >
                      Message us on WhatsApp <ArrowIcon diagonal />
                    </a>
                  ) : (
                    <span className="detail-value">WhatsApp number to be added</span>
                  )}
                </div>
              </div>
              <p className="contact-placeholder-note">
                Contact details are placeholders and should be updated before launch.
              </p>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-heading">
                <span>01 / YOUR PROJECT</span>
                <span>All fields marked * are required</span>
              </div>
              <label>
                <span>Full name <b>*</b></span>
                <input autoComplete="name" name="name" placeholder="Your name" required />
              </label>
              <label>
                <span>Email address <b>*</b></span>
                <input
                  autoComplete="email"
                  name="email"
                  placeholder="you@company.com"
                  required
                  type="email"
                />
              </label>
              <label>
                <span>Company or organisation</span>
                <input
                  autoComplete="organization"
                  name="organisation"
                  placeholder="Where you work (optional)"
                />
              </label>
              <div className="form-row">
                <label>
                  <span>Service required <b>*</b></span>
                  <select
                    name="service"
                    onChange={(event) => setSelectedService(event.target.value)}
                    required
                    value={selectedService}
                  >
                    <option value="" disabled>Select a service</option>
                    {services.map((service) => (
                      <option key={service.number} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                </label>
                <label>
                  <span>Project budget</span>
                  <input name="budget" placeholder="Optional" />
                </label>
              </div>
              <label>
                <span>Tell us about your project <b>*</b></span>
                <textarea
                  name="description"
                  placeholder="What would you like to solve or build?"
                  required
                  rows="4"
                />
              </label>
              <button className="button button--accent form-submit" type="submit">
                Validate project details <ArrowIcon />
              </button>
              <p className="form-disclaimer">
                This form currently validates your details in this browser only;
                it does not send or store your message.
              </p>
              {formFeedback && (
                <p className="form-feedback" role="status">{formFeedback}</p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-shell">
          <div className="footer-main">
            <div className="footer-brand-block">
              <a className="brand brand--footer" href="#home" aria-label="ARC Integrated home">
                <BrandLogo />
              </a>
              <p>Practical technology solutions, thoughtfully engineered around you.</p>
            </div>
            <div className="footer-column">
              <span className="footer-label">EXPLORE</span>
              <a href="#about">About</a>
              <a href="#services">Services</a>
              <a href="#projects">Projects</a>
              <a href="#contact">Contact</a>
            </div>
            <div className="footer-column">
              <span className="footer-label">CAPABILITIES</span>
              <a href="#services">Software solutions</a>
              <a href="#services">Hardware solutions</a>
              <a href="#services">Programming & development</a>
            </div>
            <div className="footer-column">
              <span className="footer-label">GET IN TOUCH</span>
              {CONTACT_EMAIL ? (
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              ) : (
                <span>Contact details to be added</span>
              )}
              <span>Social profiles to be added</span>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} ARC Integrated. All rights reserved.</span>
            <span>Technology. Engineered around you.</span>
            <a href="#home">Back to top ↑</a>
          </div>
        </div>
      </footer>
      <CustomCursor />
    </>
  );
}

export default App;
