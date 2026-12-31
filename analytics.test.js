import assert from "node:assert/strict";
import { test } from "node:test";
import {
  ANALYTICS_CONSENT_DECLINED,
  ANALYTICS_CONSENT_GRANTED,
  parseAnalyticsConsent,
} from "./analytics.js";

test("only known analytics consent values are accepted", () => {
  assert.equal(parseAnalyticsConsent(ANALYTICS_CONSENT_GRANTED), "granted");
  assert.equal(parseAnalyticsConsent(ANALYTICS_CONSENT_DECLINED), "declined");
  assert.equal(parseAnalyticsConsent("unknown"), null);
  assert.equal(parseAnalyticsConsent(null), null);
});
