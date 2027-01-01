const ARC_CONTACT_RECIPIENT = "mubichidavidkimathi@gmail.com";
const ARC_CONTACT_RATE_LIMIT_PER_MINUTE = 10;

function doGet() {
  return ContentService.createTextOutput(
    "ARC Integrated contact email service is online. Submit enquiries through the website."
  );
}

function doPost(event) {
  const parameters = event && event.parameter ? event.parameter : {};
  const requestId = String(parameters.requestId || "").slice(0, 100);
  const result = {
    source: "arc-contact-email",
    requestId: requestId,
    ok: false,
    notificationSent: false,
    confirmationSent: false,
  };

  try {
    const submission = validateSubmission_(JSON.parse(parameters.payload || "{}"));
    enforceRateLimit_();

    if (MailApp.getRemainingDailyQuota() < 1) {
      throw new Error("Email quota is unavailable.");
    }
    const receivedAt = Utilities.formatDate(
      new Date(),
      "Africa/Nairobi",
      "dd MMM yyyy, HH:mm:ss 'EAT'"
    );

    try {
      MailApp.sendEmail({
        to: ARC_CONTACT_RECIPIENT,
        replyTo: submission.email,
        subject: "New website enquiry — " + submission.name,
        body: notificationText_(submission, receivedAt),
        htmlBody: notificationHtml_(submission, receivedAt),
        name: "ARC Integrated",
      });
      result.notificationSent = true;
    } catch (error) {
      console.error("Owner notification email failed: " + error.message);
    }

    if (result.notificationSent) {
      try {
        if (MailApp.getRemainingDailyQuota() < 1) {
          throw new Error("Email quota is unavailable for the confirmation.");
        }

        MailApp.sendEmail({
          to: submission.email,
          replyTo: ARC_CONTACT_RECIPIENT,
          subject: "We received your ARC Integrated enquiry",
          body: confirmationText_(submission),
          htmlBody: confirmationHtml_(submission),
          name: "ARC Integrated",
        });
        result.confirmationSent = true;
      } catch (error) {
        console.error("Customer confirmation email failed: " + error.message);
      }
    } else {
      console.error("Customer confirmation skipped because the owner notification failed.");
    }

    result.ok = result.notificationSent && result.confirmationSent;
    console.log(
      "Contact email status: owner notification=" + result.notificationSent +
      ", customer confirmation=" + result.confirmationSent
    );
    return response_(result);
  } catch (error) {
    console.error("Contact email failed: " + error.message);
    return response_(result);
  }
}

function notificationText_(submission, receivedAt) {
  return [
    "A new message has been received through the ARC Integrated website.",
    "",
    "Name: " + submission.name,
    "Email: " + submission.email,
    "Company or organisation: " + (submission.organisation || "Not provided"),
    "Service: " + submission.service,
    "Received (East Africa Time): " + receivedAt,
    "",
    "Request:",
    submission.description,
  ].join("\n");
}

function notificationHtml_(submission, receivedAt) {
  const rows = [
    detailRow_("Name", escapeHtml_(submission.name)),
    detailRow_("Email", '<a href="mailto:' + escapeHtml_(submission.email) + '">' + escapeHtml_(submission.email) + "</a>"),
    detailRow_("Company or organisation", escapeHtml_(submission.organisation || "Not provided")),
    detailRow_("Service", escapeHtml_(submission.service)),
    detailRow_("Received (East Africa Time)", escapeHtml_(receivedAt)),
  ].join("");
  const request = escapeHtml_(submission.description).replace(/\r?\n/g, "<br>");

  return [
    '<div style="margin:0;padding:32px 16px;background:#eef2f6;font-family:Arial,sans-serif;color:#243447">',
    '<div style="max-width:560px;margin:0 auto;background:#fff;border:1px solid #e3e8ee">',
    '<div style="padding:20px 28px;background:#153b34;border-bottom:4px solid #39d4bd">',
    emailBrandHtml_(),
    '</div>',
    '<div style="padding:28px">',
    '<h2 style="margin:0 0 10px;color:#173b72;font-size:22px">New website enquiry</h2>',
    '<p style="margin:0 0 24px;color:#526173;font-size:14px">A message has been received through the ARC Integrated website.</p>',
    '<table role="presentation" style="width:100%;border-collapse:collapse;font-size:14px">',
    rows,
    '</table>',
    '<div style="margin-top:22px;padding-top:18px;border-top:1px solid #dce3eb">',
    '<div style="margin-bottom:10px;color:#607086;font-size:12px">Request</div>',
    '<div style="color:#243447;font-size:14px;line-height:1.65">' + request + '</div>',
    '</div>',
    '</div>',
    '</div>',
    '<p style="max-width:560px;margin:12px auto 0;color:#718096;font-size:11px">Sent from the ARC Integrated website contact form.</p>',
    '</div>',
  ].join("");
}

function emailBrandHtml_() {
  const bar = "border:1px solid #f8f6ed;border-bottom:0;font-size:0;line-height:0";
  return [
    '<table role="presentation" cellspacing="0" cellpadding="0" style="border-collapse:collapse"><tr>',
    '<td valign="bottom" style="padding-right:3px"><table role="presentation" cellspacing="0" cellpadding="0"><tr><td width="6" height="10" style="width:6px;height:10px;' + bar + '"></td></tr></table></td>',
    '<td valign="bottom" style="padding-right:3px"><table role="presentation" cellspacing="0" cellpadding="0"><tr><td width="6" height="17" style="width:6px;height:17px;' + bar + '"></td></tr></table></td>',
    '<td valign="bottom"><table role="presentation" cellspacing="0" cellpadding="0"><tr><td width="6" height="24" style="width:6px;height:24px;' + bar + '"></td></tr></table></td>',
    '<td style="padding-left:10px;color:#f8f6ed;font-size:18px;font-weight:700;letter-spacing:1.4px">ARC</td>',
    '<td style="padding-left:7px;color:#65dfcb;font-size:10px;font-weight:600;letter-spacing:2px">INTEGRATED</td>',
    '</tr></table>',
  ].join("");
}

function detailRow_(label, value) {
  return '<tr><td style="padding:9px 12px 9px 0;color:#64748b;vertical-align:top">' +
    label + '</td><td style="padding:9px 0;color:#1e293b;vertical-align:top">' +
    value + '</td></tr>';
}

function confirmationText_(submission) {
  return [
    "Hi " + (submission.organisation || submission.name) + ",",
    "",
    "Thank you for reaching out. We've received your message and will get back to you within 24 hours.",
    "",
    "Best regards,",
    "ARC Integrated",
  ].join("\n");
}

function confirmationHtml_(submission) {
  const greetingName = submission.organisation || submission.name;
  return [
    '<!doctype html><html><body style="margin:0;padding:0;background:#f2f1e9;font-family:Arial,Helvetica,sans-serif;color:#17312c">',
    '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse;background:#f2f1e9">',
    '<tr><td align="center" style="padding:36px 14px">',
    '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="width:100%;max-width:600px;border-collapse:separate;border-spacing:0;background:#fffefa;border:1px solid #e2e5dc">',
    '<tr><td style="padding:24px 32px;background:#153b34;border-bottom:4px solid #39d4bd">',
    emailBrandHtml_(),
    '</td></tr>',
    '<tr><td style="padding:36px 32px 30px">',
    '<p style="margin:0 0 10px;color:#287e70;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase">Enquiry received</p>',
    '<h1 style="margin:0 0 24px;color:#17312c;font-size:28px;line-height:1.25;font-weight:600">Thanks for reaching out.</h1>',
    '<p style="margin:0 0 16px;color:#344b45;font-size:15px;line-height:1.7">Hi ' + escapeHtml_(greetingName) + ',</p>',
    '<p style="margin:0 0 22px;color:#52645e;font-size:15px;line-height:1.75">We\'ve received your message and will get back to you within 24 hours.</p>',
    '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:collapse;background:#f1f5f0;border-left:3px solid #39b9a5">',
    '<tr><td style="padding:15px 17px;color:#3f5750;font-size:13px;line-height:1.6">Your enquiry is with the ARC Integrated team. If you need to add anything, reply to this email.</td></tr>',
    '</table>',
    '<p style="margin:24px 0 4px;color:#52645e;font-size:14px;line-height:1.6">Best regards,</p>',
    '<p style="margin:0;color:#17312c;font-size:14px;font-weight:700">ARC Integrated</p>',
    '<table role="presentation" cellspacing="0" cellpadding="0" style="margin-top:26px;border-collapse:collapse">',
    '<tr><td align="center" bgcolor="#153b34" style="background:#153b34"><a href="mailto:' + ARC_CONTACT_RECIPIENT + '" style="display:inline-block;padding:13px 19px;color:#fffefa;font-size:13px;font-weight:600;text-decoration:none">Reply to ARC Integrated</a></td></tr>',
    '</table>',
    '</td></tr>',
    '<tr><td style="padding:18px 32px;background:#f7f6f0;border-top:1px solid #e8e9e2;color:#718078;font-size:11px;line-height:1.6">ARC Integrated · Practical technology solutions</td></tr>',
    '</table>',
    '</td></tr></table>',
    '</body></html>',
  ].join("");
}

function escapeHtml_(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function validateSubmission_(value) {
  if (cleanString_(value.website)) throw new Error("Automated submission rejected.");
  const allowedServices = [
    "Software solutions",
    "Hardware solutions",
    "Programming & development",
    "Not sure yet",
  ];
  const submission = {
    name: cleanSingleLine_(value.name),
    email: cleanString_(value.email),
    organisation: cleanSingleLine_(value.organisation),
    service: cleanString_(value.service),
    budget: cleanSingleLine_(value.budget),
    description: cleanString_(value.description),
  };

  if (!submission.name || submission.name.length > 120) throw new Error("Invalid name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(submission.email) || submission.email.length > 254) {
    throw new Error("Invalid email.");
  }
  if (submission.organisation.length > 160 || submission.budget.length > 100) {
    throw new Error("Optional field is too long.");
  }
  if (allowedServices.indexOf(submission.service) < 0) throw new Error("Invalid service.");
  if (!submission.description || submission.description.length > 5000) {
    throw new Error("Invalid description.");
  }

  return submission;
}

function cleanString_(value) {
  return String(value == null ? "" : value)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
}

function cleanSingleLine_(value) {
  return cleanString_(value).replace(/[\r\n]+/g, " ").trim();
}

function enforceRateLimit_() {
  const lock = LockService.getScriptLock();
  lock.waitLock(5000);
  try {
    const cache = CacheService.getScriptCache();
    const minuteBucket = Math.floor(Date.now() / 60000);
    const key = "arc-contact-minute-" + minuteBucket;
    const count = Number(cache.get(key) || 0);
    if (count >= ARC_CONTACT_RATE_LIMIT_PER_MINUTE) {
      throw new Error("Contact email rate limit reached.");
    }
    cache.put(key, String(count + 1), 90);
  } finally {
    lock.releaseLock();
  }
}

function response_(message) {
  const serialized = JSON.stringify(message).replace(/</g, "\\u003c");
  const html = "<!doctype html><html><body><script>window.top.postMessage(" +
    serialized +
    ", '*');</script>Email delivery complete.</body></html>";
  return HtmlService.createHtmlOutput(html)
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
