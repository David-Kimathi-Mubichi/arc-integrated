import { app } from "./firebase.js";

export const ANALYTICS_CONSENT_STORAGE_KEY = "arc-integrated.analytics-consent";
export const ANALYTICS_CONSENT_GRANTED = "granted";
export const ANALYTICS_CONSENT_DECLINED = "declined";

export function parseAnalyticsConsent(value) {
  return value === ANALYTICS_CONSENT_GRANTED || value === ANALYTICS_CONSENT_DECLINED
    ? value
    : null;
}

export function getAnalyticsConsent() {
  try {
    return parseAnalyticsConsent(
      window.localStorage.getItem(ANALYTICS_CONSENT_STORAGE_KEY)
    );
  } catch {
    return null;
  }
}

export function setAnalyticsConsent(value) {
  const consent = parseAnalyticsConsent(value);
  if (!consent) return false;

  try {
    window.localStorage.setItem(ANALYTICS_CONSENT_STORAGE_KEY, consent);
    return true;
  } catch {
    return false;
  }
}

export async function initializeAnalyticsIfConsented() {
  if (getAnalyticsConsent() !== ANALYTICS_CONSENT_GRANTED) return false;

  try {
    const { getAnalytics, isSupported } = await import("firebase/analytics");
    if (!(await isSupported())) return false;
    getAnalytics(app);
    return true;
  } catch (error) {
    console.error("Firebase Analytics initialization failed.", error);
    return false;
  }
}
