# Priyanshu Raj — Portfolio

A responsive portfolio built with Next.js, React, TypeScript, and Tailwind CSS.

## Run locally

```bash
npm ci
Copy-Item env.example .env.local
npm run dev
```

Set the Resend values in `.env.local` before using the contact form:

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Server-only Resend API key. Never expose it in a `NEXT_PUBLIC_` variable. |
| `CONTACT_FROM_EMAIL` | Sender address on a domain verified with Resend, for example `Portfolio <hello@example.com>`. |
| `CONTACT_TO_EMAIL` | Inbox that should receive portfolio messages. |

The contact form returns an error and offers the direct email link until all three values are configured. Configure the same values in the hosting provider’s server environment before deploying. Resend must be able to send from the configured verified domain.

Coding profile counts are read from public profile endpoints and cached for one hour. If an endpoint is unavailable, the page links to that profile without showing a guessed count. The resume remains at `public/Priyanshu_Raj_Resume.pdf`.

## Checks

```bash
npm run lint
npm run build
```
