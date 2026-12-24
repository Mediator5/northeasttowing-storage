# Northeast Towing & Storage, LLC — website

Next.js 16 (App Router) + Tailwind CSS 4 + Framer Motion + Lenis smooth scrolling.
Every form on the site emails your inbox through `/api/send`.

## Run it on your computer

Requires Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local   # then fill in the email settings (see below)
npm run dev                  # http://localhost:3000
```

Production build: `npm run build && npm start`.

## Email setup (required for the forms)

All forms (homepage quick request, tow/roadside request, contact, storage pickup question,
job application with resume) send to `MAIL_TO`, which defaults to
**contact.northeasttowing@gmail.com**. Job applications can go to a different inbox with
`CAREERS_MAIL_TO`.

Emails are sent from a separate Gmail account, **websitenotifcation001@gmail.com**, and delivered to `MAIL_TO`. Setting it up:

1. Turn on 2-Step Verification for websitenotifcation001@gmail.com.
2. Create an App Password at https://myaccount.google.com/apppasswords.
3. In `.env.local` (already created) paste the 16-character app password into `SMTP_PASS`. Add the same values in Vercel → Settings → Environment Variables, then redeploy.

Any other SMTP provider (Google Workspace, Zoho, GoDaddy email, SendGrid, Mailgun, Resend SMTP)
works too: change `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` and `MAIL_FROM`.

Each email arrives formatted as a table, with Reply-To set to the customer's email so you can
answer straight from your inbox. Tow requests are marked high priority and their subject starts
with `[TOW REQUEST]`. Customers who leave an email get a short confirmation
(turn off with `SEND_CONFIRMATION=false`). Spam protection: hidden honeypot field, timing check
and a per-IP rate limit.

## Deploy and connect northeasttowing-storage.com (GoDaddy)

1. Push this folder to GitHub, then import the repo at https://vercel.com/new.
2. In Vercel → Project → Settings → Environment Variables, add everything from `.env.example`.
3. In Vercel → Settings → Domains, add `northeasttowing-storage.com` and `www.northeasttowing-storage.com`.
4. In GoDaddy → My Products → DNS for the domain, add the A and CNAME records Vercel shows
   (usually `A @ 76.76.21.21` and `CNAME www cname.vercel-dns.com`), and remove any old
   parked/forwarding records for `@` and `www`.

## Where to edit things

| What | File |
| --- | --- |
| Phone, email, address, hours, service areas | `src/lib/site.ts` |
| Service descriptions, checklists, FAQs | `src/lib/services.ts` |
| Photos | `src/lib/images.ts` (Unsplash links; swap for your own files in `public/images`) |
| Homepage FAQ | `src/app/page.tsx` |
| Colors and fonts | `src/app/globals.css` (`@theme` block) |
| Logo artwork | `public/images/northeast-towing-logo.jpg` |

### Before launch, please confirm

- **Hours** — currently "Call for current towing and pickup hours" in `src/lib/site.ts`.
- **Service areas** — the ribbon lists nearby communities; remove any you don't cover.
- **Roadside services** — jump starts, flat tires, lockouts and fuel delivery are listed; remove any you don't offer.
- **Storage pickup checklist** — ID, proof of ownership, insurance, payment.
- **Logo file** — the artwork here is a 782×522 copy. For a sharper hero, replace
  `public/images/northeast-towing-logo.jpg` with your original file (same name), and update the
  `width`/`height` in `src/components/Hero.tsx` if its size differs.
- **Reviews** — the site has no testimonials yet. Add real customer reviews (for example from
  your Google Business Profile) when you have them.

## Motion

Scroll-linked effects are built with Framer Motion: parallax hero, masked headline reveals,
image wipe-ins, a pinned horizontal "four steps" section with a road line that fills as you
scroll, a parallax photo mosaic, and a mission statement that lights up word by word.
Lenis provides the smooth scroll. All motion is reduced automatically for visitors who have
"reduce motion" turned on.
