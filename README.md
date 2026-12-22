# KusuConsult website

Marketing site for KusuConsult, built with Next.js 14 (App Router), TypeScript and Tailwind CSS.

## Run it

```bash
npm install
npm run dev
```

`npm run build` creates the production build and `npm run lint` checks the code.

## Where things are

- `src/content/site.ts`: company details, navigation, services, process, sectors and values
- `src/content/projects.ts`: selected work
- `src/content/servicePages.ts` and `schema.ts`: service landing pages and structured data for search
- `src/components/`: one component per page section
- `tailwind.config.js`: colours, font and radius tokens
- `src/app/actions/contact.ts`: contact form email delivery

## Environment variables

| Name | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Required in production for the contact form to send email |
| `CONTACT_TO_EMAIL` | Optional, comma-separated recipients |
| `CONTACT_FROM_EMAIL` | Optional sender, on a domain verified in Resend |
