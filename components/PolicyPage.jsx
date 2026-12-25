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
          <p className="policy-updated">Draft prepared December 25, 2026</p>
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
          The contact form currently performs browser-side validation only. It
          does not transmit or store the information entered. Do not use it to
          send confidential or sensitive information. If the form is connected
          to a service later, this policy must be updated before collecting
          enquiries.
        </p>
      </section>
      <section>
        <h2>Technical information and hosting</h2>
        <p>
          The website must be delivered by a hosting provider. That provider may
          process technical request information, such as IP address, request
          time and browser details, to serve and protect the site. The actual
          information and retention period depend on the hosting provider and
          must be confirmed before launch.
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
          The site’s frontend does not currently use analytics or intentionally
          set cookies for tracking. Hosting or third-party services may operate
          independently; verify their practices and any consent requirements
          before launch.
        </p>
      </section>
      <section>
        <h2>Retention, choices and changes</h2>
        <p>
          ARC Integrated does not currently receive or keep contact-form
          submissions through this website. If data collection is introduced,
          the purpose, lawful basis where applicable, recipients, retention
          period and available privacy rights should be documented here before
          collection begins.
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
