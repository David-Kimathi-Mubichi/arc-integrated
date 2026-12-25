import React, { useEffect, useState } from "react";
import "./PageLoader.css";

const MINIMUM_DISPLAY_MS = 2000;
const FADE_OUT_MS = 240;

function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let finishTimer;
    let removeTimer;
    const startedAt = Date.now();

    function finishLoading() {
      const remainingDisplayTime = Math.max(
        0,
        MINIMUM_DISPLAY_MS - (Date.now() - startedAt)
      );

      finishTimer = window.setTimeout(() => {
        setLeaving(true);
        removeTimer = window.setTimeout(() => setVisible(false), FADE_OUT_MS);
      }, remainingDisplayTime);
    }

    if (document.readyState === "complete") {
      finishLoading();
    } else {
      window.addEventListener("load", finishLoading, { once: true });
    }

    return () => {
      window.removeEventListener("load", finishLoading);
      window.clearTimeout(finishTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`arc-page-loader${leaving ? " arc-page-loader--leaving" : ""}`}
      role="status"
      aria-label="Loading ARC Integrated"
    >
      <span className="arc-page-loader__sr-only">Loading ARC Integrated</span>
      <div className="arc-page-loader__content" aria-hidden="true">
        <div className="arc-page-loader__mark">
          <span className="arc-page-loader__bar arc-page-loader__bar--short" />
          <span className="arc-page-loader__bar arc-page-loader__bar--medium" />
          <span className="arc-page-loader__bar arc-page-loader__bar--tall" />
        </div>
        <span className="arc-page-loader__wordmark">ARC INTEGRATED</span>
      </div>
    </div>
  );
}

export default PageLoader;
