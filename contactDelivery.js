export const CONTACT_EMAIL_ENDPOINT =
  import.meta.env.VITE_CONTACT_EMAIL_ENDPOINT?.trim() ?? "";

function buildContactMessage(submission) {
  return [
    "Hello ARC Integrated,",
    `Service: ${submission.service}`,
    `Name: ${submission.name}`,
    `Email: ${submission.email}`,
    ...(submission.organisation ? [`Company / organisation: ${submission.organisation}`] : []),
    ...(submission.budget ? [`Project budget: ${submission.budget}`] : []),
    "Request:",
    submission.description,
  ].join("\n");
}

export function createEmailDraftUrl(submission, recipient) {
  const subject = `Project enquiry from ${submission.name}`;
  const body = buildContactMessage(submission);
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function createWhatsAppUrl(submission, baseUrl) {
  return `${baseUrl}?text=${encodeURIComponent(buildContactMessage(submission))}`;
}

export function sendContactEmailThroughAppsScript(endpoint, submission) {
  return new Promise((resolve, reject) => {
    const requestId = `arc-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const frame = document.createElement("iframe");
    const form = document.createElement("form");
    const payload = document.createElement("input");
    const request = document.createElement("input");
    let timeoutId;

    frame.name = requestId;
    frame.title = "Email delivery status";
    frame.hidden = true;
    form.action = endpoint;
    form.method = "POST";
    form.target = requestId;
    form.hidden = true;
    payload.type = "hidden";
    payload.name = "payload";
    payload.value = JSON.stringify(submission);
    request.type = "hidden";
    request.name = "requestId";
    request.value = requestId;
    form.append(payload, request);

    function cleanup() {
      window.removeEventListener("message", handleMessage);
      window.clearTimeout(timeoutId);
      form.remove();
      frame.remove();
    }

    function handleMessage(event) {
      if (event.source !== frame.contentWindow) return;
      if (event.data?.source !== "arc-contact-email" || event.data.requestId !== requestId) return;

      cleanup();
      if (event.data.ok && event.data.notificationSent && event.data.confirmationSent) {
        resolve(event.data);
        return;
      }

      const error = new Error("One or both enquiry emails could not be confirmed.");
      error.deliveryStatus = event.data;
      reject(error);
    }

    window.addEventListener("message", handleMessage);
    document.body.append(frame, form);
    timeoutId = window.setTimeout(() => {
      cleanup();
      reject(new Error("The email service did not respond in time."));
    }, 15000);
    form.submit();
  });
}
