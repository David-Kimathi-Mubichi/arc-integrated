import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { NotFoundPage, PolicyPage } from "./components/PolicyPage.jsx";
import { app } from "./firebase";

void import("firebase/analytics")
  .then(async ({ getAnalytics, isSupported }) => {
    if (await isSupported()) getAnalytics(app);
  })
  .catch((error) => {
    console.error("Firebase Analytics initialization failed.", error);
  });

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
  <StrictMode>{page}</StrictMode>
);
