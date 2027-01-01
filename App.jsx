import React, { useEffect, useState } from "react";
import CustomCursor from "./components/CustomCursor";
import MenuToggle from "./components/MenuToggle";
import PageLoader from "./components/PageLoader";
import ServiceCard from "./components/ServiceCard";
import ContactLoader from "./components/ContactLoader";
import { CONTACT_EMAIL, CONTACT_PHONE, WHATSAPP_URL } from "./contact";
import { CONTACT_SUBMISSION_LIMITS } from "./contactValidation";
import { submitContactEnquiry } from "./contactSubmission";
import {
  CONTACT_EMAIL_ENDPOINT,
  createEmailDraftUrl,
  createWhatsAppUrl,
  sendContactEmailThroughAppsScript,
} from "./contactDelivery";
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

const faqs = [
  {
    question: "What does ARC Integrated do?",
    answer:
      "We help people and organisations understand technology options, plan practical solutions and deliver software, hardware and custom development work.",
  },
  {
    question: "Who do you work with?",
    answer:
      "We work with individuals, startups, small businesses and established organisations. You do not need to have a company to get in touch.",
  },
  {
    question: "Do you only provide software?",
    answer:
      "Software is our primary focus, alongside hardware advice and setup, programming, integrations and automation when they fit the need.",
  },
  {
    question: "How does working together begin?",
    answer:
      "Start by describing the challenge or idea. We can discuss your requirements, clarify the scope and consider whether ARC Integrated is the right fit before defining next steps.",
  },
  {
    question: "How are projects priced and scheduled?",
    answer:
      "Cost and timing depend on the requirements, scope and complexity. We discuss these after understanding the work; no fixed prices or delivery dates are implied by this website.",
  },
];

const navLinks = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Services", "#services"],
  ["Projects", "#projects"],
  ["FAQ", "#faq"],
  ["Contact", "#contact"],
];

function formatProjectTimestamp(date) {
  const day = date.getDate();
  const dayRemainder = day % 100;
  const ordinal =
    dayRemainder >= 11 && dayRemainder <= 13
      ? "th"
      : ({ 1: "st", 2: "nd", 3: "rd" }[day % 10] ?? "th");
  const month = new Intl.DateTimeFormat("en", { month: "long" }).format(date);
  const time = new Intl.DateTimeFormat(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date);

  return `${day}${ordinal} ${month} ${date.getFullYear()} · ${time}`;
}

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

function ContactIcon({ type }) {
  if (type === "email") {
    return (
      <svg className="contact-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="1" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    );
  }

  return (
    <svg className="contact-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20 11.5a8 8 0 0 1-11.7 7.1L4 20l1.4-4.1A8 8 0 1 1 20 11.5Z" />
      <path d="M9 8.2c.3-.5.6-.5.9-.5.2 0 .4 0 .5.4l.7 1.6c.1.3 0 .5-.2.7l-.5.6c.6 1.2 1.4 2 2.7 2.6l.6-.7c.2-.2.4-.3.7-.2l1.5.7c.3.1.4.3.4.5 0 .4-.2.8-.5 1.1-.4.4-.9.6-1.5.5-1.1-.2-2.4-.8-3.6-1.9-1.1-1-1.8-2.3-2-3.4-.1-.7.1-1.3.3-1.8Z" />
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
  const [headerHidden, setHeaderHidden] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
  const [formFeedback, setFormFeedback] = useState("");
  const [feedbackPhase, setFeedbackPhase] = useState("");
  const [showWhatsAppFallback, setShowWhatsAppFallback] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeDeliveryMethod, setActiveDeliveryMethod] = useState("");
  const [currentTime, setCurrentTime] = useState(() => new Date());

  useEffect(() => {
    const intervalId = window.setInterval(() => setCurrentTime(new Date()), 1000);
    return () => window.clearInterval(intervalId);
  }, []);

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
    let previousScrollY = window.scrollY;
    let frameId = 0;

    function handleScroll() {
      if (frameId) return;
      frameId = window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        const scrollDelta = currentScrollY - previousScrollY;
        const header = document.querySelector(".site-header");
        const headerHasFocus = header?.contains(document.activeElement);

        if (menuOpen || headerHasFocus || currentScrollY < 24 || scrollDelta < -6) {
          setHeaderHidden(false);
        } else if (scrollDelta > 6 && currentScrollY > 100) {
          setHeaderHidden(true);
        }

        previousScrollY = currentScrollY;
        frameId = 0;
      });
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) setHeaderHidden(false);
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

  useEffect(() => {
    if (feedbackPhase !== "success") return undefined;
    const fadeTimer = window.setTimeout(() => setFeedbackPhase("fading"), 4500);
    return () => window.clearTimeout(fadeTimer);
  }, [feedbackPhase]);

  useEffect(() => {
    if (feedbackPhase !== "fading") return undefined;
    const dismissTimer = window.setTimeout(() => {
      setFormFeedback("");
      setFeedbackPhase("");
    }, 700);
    return () => window.clearTimeout(dismissTimer);
  }, [feedbackPhase]);

  function chooseService(service) {
    setSelectedService(service);
    setMenuOpen(false);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const deliveryMethod = event.nativeEvent.submitter?.value;
    const submission = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      organisation: String(formData.get("organisation") ?? "").trim(),
      service: String(formData.get("service") ?? "").trim(),
      // Keep the legacy Firestore field empty; the form no longer collects a budget.
      budget: "",
      description: String(formData.get("description") ?? "").trim(),
      website: String(formData.get("website") ?? "").trim(),
    };
    if (deliveryMethod !== "email" && deliveryMethod !== "whatsapp") {
      setFormFeedback("Choose email or WhatsApp to continue.");
      setFeedbackPhase("");
      setShowWhatsAppFallback(false);
      return;
    }
    if (submission.website) return;

    const channelWindow = deliveryMethod === "whatsapp" ||
      (deliveryMethod === "email" && !CONTACT_EMAIL_ENDPOINT)
      ? window.open("about:blank", "_blank")
      : null;
    if (channelWindow) channelWindow.opener = null;
    if ((deliveryMethod === "whatsapp" || !CONTACT_EMAIL_ENDPOINT) && !channelWindow) {
      setFormFeedback(deliveryMethod === "whatsapp"
        ? "Allow pop-ups to open WhatsApp, or choose email. Your enquiry has not been submitted."
        : "Allow pop-ups to open your email app, or choose WhatsApp. Your enquiry has not been submitted.");
      setFeedbackPhase("");
      setShowWhatsAppFallback(deliveryMethod === "email");
      return;
    }

    setIsSubmitting(true);
    setActiveDeliveryMethod(deliveryMethod);
    setFormFeedback("");
    setFeedbackPhase("");
    setShowWhatsAppFallback(false);
    let savedToFirestore = false;

    try {
      await submitContactEnquiry(submission);
      savedToFirestore = true;
      form.reset();
      setSelectedService("");

      if (deliveryMethod === "email" && CONTACT_EMAIL_ENDPOINT) {
        await sendContactEmailThroughAppsScript(CONTACT_EMAIL_ENDPOINT, submission);
        setFormFeedback("We’ve received your enquiry and sent you a confirmation email.");
        setFeedbackPhase("success");
        setShowWhatsAppFallback(false);
      } else if (deliveryMethod === "email") {
        channelWindow.location.href = createEmailDraftUrl(submission, CONTACT_EMAIL);
        setFormFeedback("Your email draft is ready. Review it and press Send in your email app.");
        setFeedbackPhase("");
        setShowWhatsAppFallback(true);
      } else if (deliveryMethod === "whatsapp") {
        channelWindow.location.href = createWhatsAppUrl(submission, WHATSAPP_URL);
        setFormFeedback("Your WhatsApp message is ready. Review it and press Send in WhatsApp.");
        setFeedbackPhase("");
      }
    } catch (error) {
      channelWindow?.close();
      console.error("Failed to submit contact enquiry.", error);
      let message = "We couldn't save your enquiry. Your details are still in the form; please try again.";
      let offerWhatsApp = false;
      if (error?.code === "invalid-contact-submission") {
        message = "Please check the required fields and try again.";
      } else if (savedToFirestore && deliveryMethod === "email") {
        const delivery = error?.deliveryStatus;
        if (delivery?.notificationSent && !delivery?.confirmationSent) {
          message = "We’ve received your enquiry, but couldn’t confirm your email. Please check your inbox or message us on WhatsApp.";
        } else if (!delivery?.notificationSent && delivery?.confirmationSent) {
          message = "A confirmation email was sent to you, but we couldn’t confirm delivery to our team. Please message us on WhatsApp so we can follow up.";
        } else if (delivery) {
          message = "We’ve received your enquiry, but couldn’t confirm both emails. Please check your inbox or message us on WhatsApp.";
        } else {
          message = "We’ve received your enquiry, but couldn’t confirm email delivery. Please check your inbox before sending again, or message us on WhatsApp.";
        }
        offerWhatsApp = true;
      } else if (savedToFirestore) {
        message = "We’ve received your enquiry, but WhatsApp couldn’t be opened. You can try the WhatsApp link below.";
        offerWhatsApp = true;
      }
      setFormFeedback(message);
      setFeedbackPhase("");
      setShowWhatsAppFallback(offerWhatsApp);
    } finally {
      setIsSubmitting(false);
      setActiveDeliveryMethod("");
    }
  }

  return (
    <>
      <PageLoader />
      <header
        aria-hidden={headerHidden}
        className={`site-header${headerHidden ? " site-header--hidden" : ""}`}
        inert={headerHidden}
      >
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
              Have an enquiry? <ArrowIcon />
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
            <div className="intro-note">
              <span className="intro-note-label">A PRACTICAL WAY FORWARD</span>
              <p>Listen closely. Advise clearly. Build for what comes next.</p>
              <div className="intro-note-steps" aria-label="Listen, advise, deliver">
                <span>Listen</span>
                <span>Advise</span>
                <span>Deliver</span>
              </div>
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

        <section className="faq-section section-pad" id="faq">
          <div className="section-shell faq-layout">
            <div className="faq-heading">
              <p className="eyebrow"><span className="eyebrow-line" />Good to know</p>
              <h2>Questions,<br /><em>answered.</em></h2>
              <p>
                A few useful details about how ARC Integrated approaches
                technology consulting and project work.
              </p>
            </div>
            <div className="faq-list">
              {faqs.map(({ question, answer }, index) => {
                const isOpen = openFaqIndex === index;
                const answerId = `faq-answer-${index}`;

                return (
                  <section className="faq-item" key={question}>
                    <h3 className="faq-item__heading">
                      <button
                        aria-controls={answerId}
                        aria-expanded={isOpen}
                        className="faq-item__trigger"
                        onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                        type="button"
                      >
                        <span>{question}</span>
                        <span aria-hidden="true" className="faq-item__icon">
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>
                    </h3>
                    <div
                      aria-hidden={!isOpen}
                      className={`faq-item__answer${isOpen ? " faq-item__answer--open" : ""}`}
                      id={answerId}
                      inert={!isOpen}
                    >
                      <div className="faq-item__answer-inner">
                        <p>{answer}</p>
                      </div>
                    </div>
                  </section>
                );
              })}
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="section-shell contact-layout">
            <div className="contact-copy">
              <p className="eyebrow"><span className="eyebrow-line" />Start a conversation</p>
              <h2>Let’s build{" "}<br />something{" "}<br /><em>that works.</em></h2>
              <p className="contact-intro">
                Have an idea, a business challenge or a technology requirement?
                Tell us what you need and let’s work towards the right solution.
              </p>
            </div>
            <form className="contact-form" onSubmit={handleSubmit} aria-busy={isSubmitting}>
              <div className="form-heading">
                <span className="form-timestamp" aria-live="off">
                  {formatProjectTimestamp(currentTime)}
                </span>
                <span>All fields marked * are required</span>
              </div>
              <label>
                <span>Full name <b>*</b></span>
                <input
                  autoComplete="name"
                  maxLength={CONTACT_SUBMISSION_LIMITS.name}
                  name="name"
                  placeholder="Your name"
                  required
                  disabled={isSubmitting}
                />
              </label>
              <label>
                <span>Email address <b>*</b></span>
                <input
                  autoComplete="email"
                  maxLength={CONTACT_SUBMISSION_LIMITS.email}
                  name="email"
                  placeholder="name@example.com"
                  required
                  type="email"
                  disabled={isSubmitting}
                />
              </label>
              <label>
                <span>Company or organisation</span>
                <input
                  autoComplete="organization"
                  maxLength={CONTACT_SUBMISSION_LIMITS.organisation}
                  name="organisation"
                  placeholder="Where you work (optional)"
                  disabled={isSubmitting}
                />
              </label>
              <label>
                <span>Service required <b>*</b></span>
                <select
                  name="service"
                  onChange={(event) => setSelectedService(event.target.value)}
                  required
                  value={selectedService}
                  disabled={isSubmitting}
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
                <span>Tell us about your project <b>*</b></span>
                <textarea
                  name="description"
                  placeholder="What would you like to solve or build?"
                  required
                  maxLength={CONTACT_SUBMISSION_LIMITS.description}
                  rows="4"
                  disabled={isSubmitting}
                />
              </label>
              <label className="contact-honeypot" aria-hidden="true">
                <span>Website</span>
                <input autoComplete="off" name="website" tabIndex={-1} disabled={isSubmitting} />
              </label>
              <div className="contact-delivery">
                <span className="contact-delivery__label">Choose how you’d like to reach us</span>
                <div className="contact-delivery__actions">
                  <button
                    className="button button--accent form-submit contact-delivery__button"
                    disabled={isSubmitting}
                    name="deliveryMethod"
                    type="submit"
                    value="email"
                  >
                    <ContactIcon type="email" /> Send via email <ArrowIcon />
                  </button>
                  <button
                    className="button contact-delivery__button contact-delivery__button--whatsapp"
                    disabled={isSubmitting}
                    name="deliveryMethod"
                    type="submit"
                    value="whatsapp"
                  >
                    <ContactIcon type="whatsapp" /> Send via WhatsApp <ArrowIcon diagonal />
                  </button>
                </div>
                {!isSubmitting && formFeedback ? (
                  <div
                    className={`contact-response${feedbackPhase === "fading" ? " contact-response--fading" : ""}`}
                    role="status"
                    aria-live="polite"
                  >
                    <p>{formFeedback}</p>
                    {showWhatsAppFallback && (
                      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                        Message us on WhatsApp <ArrowIcon diagonal />
                      </a>
                    )}
                  </div>
                ) : null}
              </div>
              {isSubmitting && (
                <div className="contact-sending-overlay">
                  <ContactLoader
                    message={activeDeliveryMethod === "whatsapp"
                      ? "Preparing your WhatsApp message…"
                      : CONTACT_EMAIL_ENDPOINT
                        ? "Sending your message…"
                        : "Opening your email draft…"}
                  />
                </div>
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
              <a href="#faq">FAQ</a>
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
              <div className="footer-contact-icons">
                <a
                  aria-label={`Email ARC Integrated at ${CONTACT_EMAIL}`}
                  href={`mailto:${CONTACT_EMAIL}`}
                  title="Email ARC Integrated"
                >
                  <ContactIcon type="email" />
                </a>
                <a
                  aria-label={`WhatsApp ARC Integrated at ${CONTACT_PHONE}`}
                  href={WHATSAPP_URL}
                  rel="noopener noreferrer"
                  target="_blank"
                  title="WhatsApp ARC Integrated"
                >
                  <ContactIcon type="whatsapp" />
                </a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} ARC Integrated. All rights reserved.</span>
            <span>Technology. Engineered around you.</span>
            <div className="footer-legal-links">
              <a href="/terms">Terms of Service</a>
              <a href="/privacy">Privacy Policy</a>
            </div>
            <a href="#home">Back to top ↑</a>
          </div>
        </div>
      </footer>
      <CustomCursor />
    </>
  );
}

export default App;
