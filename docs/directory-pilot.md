# Directory pilot

Talent submissions, shop submissions, and introduction requests generate an email to the pilot Gmail inbox. After the email service accepts a submission, the site shows a confirmation. If sending fails, the form keeps its values available for retry.

## Email setup

Production uses the same Porkbun SMTP sender as Black Scarab’s inquiry forms. It requires the existing server-side `PORKBUN_SMTP_PASSWORD` and respects the existing `PORKBUN_SMTP_EMAIL` override. Review emails go to `info@blackscarab.ai`, which forwards to the owner’s inbox. Set `PILOT_REVIEW_EMAIL` on the host to override the recipient.

For local preview, run `npm run dev -- --hostname 127.0.0.1 --port 3065`. Development saves test messages to the ignored `.black-scarab-pilot/outbox/` directory. Set `PILOT_REVIEW_EMAIL` in the ignored `.env.local` to preview the intended recipient.

## Review in Codex

1. Paste the submission email into the Black Scarab project and attach the shop or profile photo if supplied. Ask for a local draft. Talent resumes and intake feedback go to the review inbox. If the email says to publish the resume with the approved profile, include it in the draft. For older submissions, confirm that the applicant wants their resume public before publishing it.
2. Check the directory tags and read the preview. Approve publishing in the chat once it’s ready.
3. Add the approved profile or shop to `lib/directory-pilot/listings.ts`. Use the **Submission ID** from the review email as the profile ID or shop slug, and store any approved shop photo in `public/images/precision-manufacturing/companies/`. Store an approved public resume under `public/documents/talent/` and set `resumeUrl` to its public path. Keep submission contact emails and feedback in Gmail.
4. Deploy the approved change and check the listing on the public site.
5. Owners request updates and removals by emailing info@blackscarab.ai from the address they submitted with. Find the original application in Gmail by listing name or ID. Send the confirmation to the contact address on the original submission. Once verified, edit or remove the published entry and deploy the change.
