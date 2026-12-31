import React, { useEffect, useState } from "react";
import {
  ANALYTICS_CONSENT_GRANTED,
  getAnalyticsConsent,
  initializeAnalyticsIfConsented,
  setAnalyticsConsent,
} from "../analytics";
import "./AnalyticsConsent.css";

function AnalyticsConsent() {
  const [isOpen, setIsOpen] = useState(() => getAnalyticsConsent() === null);

  useEffect(() => {
    void initializeAnalyticsIfConsented();

    function openConsentDialog() {
      setIsOpen(true);
    }

    window.addEventListener("arc:open-analytics-consent", openConsentDialog);
    return () => {
      window.removeEventListener("arc:open-analytics-consent", openConsentDialog);
    };
  }, []);

  function chooseConsent(value) {
    setAnalyticsConsent(value);
    setIsOpen(false);
    if (value === ANALYTICS_CONSENT_GRANTED) {
      void initializeAnalyticsIfConsented();
    }
  }

  return (
    <>
      {isOpen ? (
        <aside
          aria-labelledby="analytics-consent-title"
          className="analytics-consent"
          role="dialog"
        >
          <p className="analytics-consent__eyebrow">Privacy choice</p>
          <h2 id="analytics-consent-title">Help us improve the website?</h2>
          <p>
            Optional Firebase Analytics helps us understand general website
            usage. It stays off until you choose to allow it. Your contact
            enquiry is unaffected by this choice.
          </p>
          <a href="/privacy">Read the draft Privacy Policy</a>
          <div className="analytics-consent__actions">
            <button
              className="analytics-consent__button analytics-consent__button--secondary"
              onClick={() => chooseConsent("declined")}
              type="button"
            >
              Decline analytics
            </button>
            <button
              className="analytics-consent__button analytics-consent__button--primary"
              onClick={() => chooseConsent(ANALYTICS_CONSENT_GRANTED)}
              type="button"
            >
              Allow analytics
            </button>
          </div>
        </aside>
      ) : (
        <button
          aria-label="Change analytics consent choice"
          className="analytics-consent__settings"
          onClick={() => setIsOpen(true)}
          type="button"
        >
          Analytics settings
        </button>
      )}
    </>
  );
}

export default AnalyticsConsent;
