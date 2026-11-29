# Flowtra Intelligence web

Repository for the Flowtra Intelligence public web presence, including:

- `flowtraintelligence.com` for the company site
- `healthcare.flowtraintelligence.com` for the healthcare product experience

## Content

The healthcare site's copy follows the approved offerings deck. Claim only what is live.
Product images are listed in `app/_lib/screens.ts`: captures from the public demo hospital
(`public/screens/demo`) and cleared HIS stills (`public/screens/v2`). Invented patients only;
no cursors, tenant names or developer wording.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

The production build output is generated in `dist/`.

## Netlify deployment model

Recommended setup is two Netlify sites pointing to the same repository:

- `flowtraintelligence.com` for the company site
- `healthcare.flowtraintelligence.com` for the healthcare product site

Both sites can use the same build settings:

- Build command: `npm run build:netlify`
- Publish directory: `.next`

Set site-specific environment variables in Netlify:

### Company site

- `FLOWTRA_SITE_VARIANT=company`
- `FLOWTRA_COMPANY_URL=https://flowtraintelligence.com`
- `FLOWTRA_HEALTHCARE_URL=https://healthcare.flowtraintelligence.com`

### Healthcare site

- `FLOWTRA_SITE_VARIANT=healthcare`
- `FLOWTRA_COMPANY_URL=https://flowtraintelligence.com`
- `FLOWTRA_HEALTHCARE_URL=https://healthcare.flowtraintelligence.com`

### Optional, owner-supplied (either site)

Except for the demo link, each element is hidden when its variable is unset; nothing is invented.

- `FLOWTRA_DEMO_URL`: target of the "Try the live demo" secondary button (new tab). Defaults to
  `https://try.flowtra.app`, the hosted demo hospital.
- `FLOWTRA_CONTACT_PHONE`: phone and WhatsApp links, in international form (e.g. `+91 ...`).
- `FLOWTRA_VIDEO_RI_OVERVIEW`, `FLOWTRA_VIDEO_PREAUTH_QUERIES`, `FLOWTRA_VIDEO_REVENUE_BOARD`,
  `FLOWTRA_VIDEO_HIS`: walkthrough links. With none set, the videos section shows an "ask us" line.
- `FLOWTRA_FOUNDER_NAME`, with optional `FLOWTRA_FOUNDER_TITLE` and `FLOWTRA_FOUNDER_NOTE`: a
  founder block beside "Why we exist" on the company page. Hidden unless the name is set.

Without `FLOWTRA_COMPANY_URL`, links fall back to `https://flowtraintelligence.com`.

## Demo request form

Every "Book a demo" button links to `/book-demo`, a form that submits to Netlify Forms (form
name `demo-request`). `public/__forms.html` declares the form for Netlify's deploy-time
detection; keep its field names in step with `app/_components/DemoRequestForm.tsx`.
Submissions only work on Netlify, not on a local server.

To email each submission to contact@flowtraintelligence.com, in the Netlify dashboard for
each site:

1. If form detection is off: Forms > Enable form detection, then redeploy.
2. Site configuration > Notifications > Emails and webhooks > Form submission notifications >
   Add notification > Email notification.
3. Form: `demo-request`. Email: contact@flowtraintelligence.com. Save.
