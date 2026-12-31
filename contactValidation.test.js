import assert from "node:assert/strict";
import { test } from "node:test";
import {
  assertValidContactSubmission,
  normalizeContactSubmission,
  validateContactSubmission,
} from "./contactValidation.js";

test("normalizes contact values before they reach Firestore", () => {
  assert.deepEqual(
    normalizeContactSubmission({
      name: "  Ada Lovelace ",
      email: " ada@example.com ",
      organisation: null,
      service: " Software solutions ",
      budget: undefined,
      description: " Build a better workflow. ",
    }),
    {
      name: "Ada Lovelace",
      email: "ada@example.com",
      organisation: "",
      service: "Software solutions",
      budget: "",
      description: "Build a better workflow.",
    }
  );
});

test("accepts a valid individual enquiry without an organisation", () => {
  const submission = normalizeContactSubmission({
    name: "Ada Lovelace",
    email: "ada@example.com",
    service: "Software solutions",
    description: "I need help planning a small business application.",
  });

  assert.deepEqual(validateContactSubmission(submission), {});
  assert.equal(assertValidContactSubmission(submission), submission);
});

test("rejects invalid values that Firestore rules would not accept", () => {
  const submission = normalizeContactSubmission({
    name: "",
    email: "not-an-email",
    service: "Unknown service",
    description: "",
  });

  const errors = validateContactSubmission(submission);
  assert.deepEqual(Object.keys(errors).sort(), [
    "description",
    "email",
    "name",
    "service",
  ]);
  assert.throws(() => assertValidContactSubmission(submission), {
    code: "invalid-contact-submission",
  });
});
