# Contact email delivery

`Code.gs` is the server-side email handler for the website contact form. The form continues to save every accepted enquiry in Firestore. With the handler deployed and configured, **Send via email** sends (1) a styled notification to ARC Integrated and (2) a confirmation to the person who enquired. If it is not configured, the button opens a prefilled draft in the visitor's email app instead.

## Set up the email handler

1. Create a project at [Google Apps Script](https://script.google.com/).
2. Copy `Code.gs` into the project's script editor and save it.
3. Deploy it as a **Web app**, executing as your Google account, with access set to **Anyone** so website visitors can submit without signing in.
4. Complete Google's authorization for the script to send email. Apps Script account quotas apply.
5. Copy the deployed URL ending in `/exec` into the Vite environment variable `VITE_CONTACT_EMAIL_ENDPOINT` (for local development, use `.env.local`; configure the same variable in the production host's environment settings).
6. Redeploy the website after setting the variable. Opening the `/exec` URL in a browser should show that the handler is online; this health check does not send email. Then submit one test enquiry and verify both messages.

The web-app URL is public by design; it is not a credential. Do not put Google credentials or secrets in the website or a `VITE_*` variable. The handler validates fields, rejects the form's honeypot field, and limits accepted email attempts to 10 per minute across the whole script deployment. This is a basic abuse guard, not a per-visitor identity or a guarantee against deliberate abuse. Each accepted email enquiry sends two messages and uses two recipients from the Apps Script account's daily quota.

If the site saves an enquiry but reports that Apps Script did not confirm delivery, open the Apps Script project and check **Executions** for the corresponding `doPost` run and its error details. A browser timeout means delivery was not confirmed; it does not prove no email was sent. Avoid resubmitting the same enquiry until you check the execution and inboxes.

To change the destination address, edit `ARC_CONTACT_RECIPIENT` near the top of `Code.gs`, save, and deploy a new version. Update the public contact address separately in `contact.js` if it also changes.
