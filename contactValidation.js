export const CONTACT_SUBMISSION_LIMITS = Object.freeze({
  name: 120,
  email: 254,
  organisation: 160,
  budget: 100,
  description: 5000,
});

export const CONTACT_SERVICES = Object.freeze([
  "Software solutions",
  "Hardware solutions",
  "Programming & development",
  "Not sure yet",
]);

function readString(value) {
  return String(value ?? "").trim();
}

export function normalizeContactSubmission(values = {}) {
  return {
    name: readString(values.name),
    email: readString(values.email),
    organisation: readString(values.organisation),
    service: readString(values.service),
    budget: readString(values.budget),
    description: readString(values.description),
  };
}

export function validateContactSubmission(submission) {
  const errors = {};
  const { name, email, organisation, service, budget, description } = submission;

  if (!name) errors.name = "Name is required.";
  else if (name.length > CONTACT_SUBMISSION_LIMITS.name) {
    errors.name = "Name is too long.";
  }

  if (!email) errors.email = "Email is required.";
  else if (email.length > CONTACT_SUBMISSION_LIMITS.email) {
    errors.email = "Email is too long.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (organisation.length > CONTACT_SUBMISSION_LIMITS.organisation) {
    errors.organisation = "Organisation is too long.";
  }

  if (!CONTACT_SERVICES.includes(service)) {
    errors.service = "Select a service.";
  }

  if (budget.length > CONTACT_SUBMISSION_LIMITS.budget) {
    errors.budget = "Budget is too long.";
  }

  if (!description) errors.description = "Project description is required.";
  else if (description.length > CONTACT_SUBMISSION_LIMITS.description) {
    errors.description = "Project description is too long.";
  }

  return errors;
}

export function assertValidContactSubmission(submission) {
  const errors = validateContactSubmission(submission);

  if (Object.keys(errors).length > 0) {
    const error = new Error("Contact submission validation failed.");
    error.code = "invalid-contact-submission";
    error.validationErrors = errors;
    throw error;
  }

  return submission;
}
