import React, { useEffect } from "react";
import { CONTACT_EMAIL } from "../contact";
import PageLoader from "./PageLoader";
import "./PolicyPage.css";

const policyContent = {
  terms: {
    title: "Terms of Service",
    description: "Draft terms for using the ARC Integrated website.",
  },
  privacy: {
    title: "Privacy Policy",
    description: "Draft privacy information for visitors to the ARC Integrated website.",
  },
};

function PolicyNotice() {
  return (
    <aside className="policy-notice">
      <strong>Draft for review.</strong> Confirm the business details, hosting
      provider, contact route and applicable law, and have these pages reviewed
      before relying on or publishing them as final legal terms.
    </aside>
  );
}

function setMetaContent(attribute, name, content) {
  let meta = document.querySelector(`meta[${attribute}="${name}"]`);
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute(attribute, name);
    document.head.appendChild(meta);
  }
  meta.content = content;
}

export function PolicyPage({ type }) {
  const { title, description } = policyContent[type];

  useEffect(() => {
    document.title = `${title} | ARC Integrated`;
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.name = "description";
      document.head.appendChild(metaDescription);
    }
    metaDescription.content = description;
    setMetaContent("property", "og:title", `${title} | ARC Integrated`);
    setMetaContent("property", "og:description", description);
    setMetaContent("name", "robots", "noindex, nofollow");
  }, [description, title]);

  return (
    <>
      <PageLoader />
      <main className="policy-page">
        <header className="policy-header">
          <a className="policy-brand" href="/" aria-label="ARC Integrated home">
            <span className="policy-brand-mark" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span>ARC <b>INTEGRATED</b></span>
          </a>
          <a className="policy-home-link" href="/">Back to the website <span aria-hidden="true">↗</span></a>
        </header>

        <div className="policy-content">
          <p className="policy-eyebrow">ARC INTEGRATED / {type.toUpperCase()}</p>
          <h1>{title}</h1>
          <p className="policy-updated">Draft for review — last updated date pending approval.</p>
          <PolicyNotice />

          {type === "terms" ? <TermsContent /> : <PrivacyContent />}
        </div>

        <footer className="policy-footer">
          <span>© {new Date().getFullYear()} ARC Integrated. All rights reserved.</span>
          <a href={type === "terms" ? "/privacy" : "/terms"}>
            {type === "terms" ? "Privacy Policy" : "Terms of Service"}
          </a>
        </footer>
      </main>
    </>
  );
}

function TermsContent() {
  return (
    <div className="policy-articles">
      <section>
        <h2>Using this website</h2>
        <p>
          You may use this website for lawful purposes and in a way that does
          not interfere with its operation or other people’s use of it. Do not
          attempt to gain unauthorised access to the site or its systems.
        </p>
      </section>
      <section>
        <h2>Website information and project examples</h2>
        <p>
          The website provides general information about ARC Integrated’s
          intended consultancy and technology services. It is not a project
          proposal, technical assessment or guarantee of a particular outcome.
          Project visuals and examples labelled illustrative are concepts,
          not client work.
        </p>
      </section>
      <section>
        <h2>Working with ARC Integrated</h2>
        <p>
          Viewing this website or sending an enquiry does not create a client,
          consulting or service-provider relationship. Any work will require a
          separate agreement that sets out the scope, responsibilities, fees,
          timing, intellectual-property arrangements and support terms.
        </p>
      </section>
      <section>
        <h2>Content and intellectual property</h2>
        <p>
          Unless stated otherwise, site content is provided by ARC Integrated
          or its respective rights holders. Do not reproduce or present it as
          your own without permission, except where applicable law allows.
        </p>
      </section>
      <section>
        <h2>Availability and external websites</h2>
        <p>
          The site is provided on an as-available basis and may change or be
          temporarily unavailable. Links to third-party websites are provided
          for convenience; their content, services and privacy practices are
          controlled by those third parties.
        </p>
      </section>
      <section>
        <h2>Applicable law and updates</h2>
        <p>
          These draft terms do not identify a governing jurisdiction. Applicable
          law and any limits on liability must be confirmed for the business
          before publication. Updated terms will be posted on this page with a
          revised date.
        </p>
      </section>
      <section>
        <h2>Contact</h2>
        <p>
          For questions about these draft terms, contact{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> after replacing
          the sample address with a monitored business email.
        </p>
      </section>
    </div>
  );
}

function PrivacyContent() {
  return (
    <div className="policy-articles">
      <section>
        <h2>Information you submit</h2>
        <p>
          If you submit the contact form, ARC Integrated receives your name,
          email address, optional organisation and budget, selected service and
          project description. The information is sent to and stored in
          Firebase Cloud Firestore, a Google service, so ARC Integrated can
          review and respond to your enquiry. Do not submit confidential or
          sensitive information.
        </p>
      </section>
      <section>
        <h2>Technical information and hosting</h2>
        <p>
          The website is delivered by a hosting provider, and Firebase
          processes information submitted through the contact form. These
          providers may process technical request information, such as IP
          address, request time and browser details, to provide and protect
          their services. Confirm the providers' current practices and
          applicable data locations before launch.
        </p>
      </section>
      <section>
        <h2>Fonts and third-party services</h2>
        <p>
          This site currently requests fonts from Google Fonts. A browser
          retrieving those font files connects to Google, which may receive
          standard technical connection information. Google’s privacy
          information applies to that request. Consider self-hosting fonts if
          you do not want that external request.
        </p>
      </section>
      <section>
        <h2>Cookies and analytics</h2>
        <p>
          Optional Firebase Analytics is not initialized until a visitor
          chooses to allow it. If allowed, it may collect usage and device
          information about visits to this site. A local browser setting stores
          the choice, and it can be changed through the Analytics settings
          control. Analytics availability, cookies and consent requirements can
          depend on the browser, region and configuration; review the Firebase
          documentation and applicable requirements before launch.
        </p>
      </section>
      <section>
        <h2>Retention, choices and changes</h2>
        <p>
          Enquiry details are retained in Firestore while ARC Integrated
          reviews and responds to the request. The business must set and follow
          a specific retention period, and confirm the applicable lawful basis,
          recipients and privacy rights before publishing this draft as final.
        </p>
      </section>
      <section>
        <h2>Contact</h2>
        <p>
          For privacy questions, contact{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> after replacing
          the sample address with a monitored business email.
        </p>
      </section>
    </div>
  );
}

export function NotFoundPage() {
  useEffect(() => {
    document.title = "Page not found | ARC Integrated";
    setMetaContent(
      "name",
      "description",
      "The requested ARC Integrated page could not be found."
    );
    setMetaContent("name", "robots", "noindex, nofollow");
  }, []);

  return (
    <>
      <PageLoader />
      <main className="policy-page not-found-page">
        <div className="not-found-content">
          <p className="policy-eyebrow">ARC INTEGRATED / 404</p>
          <h1>This page isn’t here.</h1>
          <p>The address may be incorrect, or the page may have moved.</p>
          <a className="policy-home-button" href="/">Return to the homepage</a>
        </div>
      </main>
    </>
  );
}
