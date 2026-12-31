import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import AnalyticsConsent from "./components/AnalyticsConsent.jsx";
import { NotFoundPage, PolicyPage } from "./components/PolicyPage.jsx";
import { initializeConfiguredAppCheck } from "./firebaseAppCheck";

void initializeConfiguredAppCheck();

const path = window.location.pathname.replace(/\/+$/, "") || "/";
const page =
  path === "/"
    ? <App />
    : path === "/terms"
      ? <PolicyPage type="terms" />
      : path === "/privacy"
        ? <PolicyPage type="privacy" />
        : <NotFoundPage />;

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {page}
    <AnalyticsConsent />
  </StrictMode>
);
