import { app } from "./firebase";

export async function initializeConfiguredAppCheck() {
  const siteKey = import.meta.env.VITE_FIREBASE_APPCHECK_SITE_KEY?.trim();

  // App Check remains opt-in until a site key is configured and enforcement is
  // enabled in Firebase. This keeps local development and existing deployments
  // working while providing a clear path to turn on abuse protection.
  if (!siteKey) return false;

  try {
    const { initializeAppCheck, ReCaptchaV3Provider } = await import(
      "firebase/app-check"
    );

    initializeAppCheck(app, {
      provider: new ReCaptchaV3Provider(siteKey),
      isTokenAutoRefreshEnabled: true,
    });
    return true;
  } catch (error) {
    console.error("Firebase App Check initialization failed.", error);
    return false;
  }
}
