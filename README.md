# One Glyde website

Drone façade cleaning for high-rise buildings in the Middle East and Asia.
A Next.js (App Router) site in five languages: English, Arabic, Hindi, Urdu and Persian (Arabic, Urdu and Persian read right to left).

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. An address without a language (`/`, `/contact`)
is sent to the visitor's browser language, or English: `/en`, `/ar/contact`.

## Where things are

- `app/[lang]/` — the pages: home, technology, solutions, applications,
  buildings, how it works, FAQ, about, safety, contact.
- `lib/intl/dictionaries/` — the translated text, one file per language.
- `lib/intl/pages.ts` — the longer page content (English).
- `lib/intl/regions.ts` — phone, email and social links. A social icon becomes
  a link once its address is filled in under `intlSocial`.
- `components/intl/` — header, footer, form, motifs and other parts.
- `public/images/` — photographs.

## The contact form

The form posts to `app/api/enquiry`. Enquiries are not stored: they are
emailed and/or posted to a webhook. Set up at least one route in `.env.local`
(see `.env.example`), otherwise the form reports that it could not send.

## Before going live

- Set `NEXT_PUBLIC_SITE_URL` to the live domain.
- Set up the contact form's email or webhook.
- The Arabic, Hindi, Urdu and Persian translations were machine-written and need a native review.
- Replace the placeholder photographs and confirm the rights to each image.
