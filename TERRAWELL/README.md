# TerraWell LLC — Website

Production website for **TerraWell LLC**, a B2B digital visibility and remote
business support company. Built with Next.js (App Router), TypeScript, and
Tailwind CSS, and ready to deploy on Vercel.

---

## Tech stack

- **Next.js 15** (App Router, React 19, TypeScript)
- **Tailwind CSS v4**
- **next/font** with locally hosted **Public Sans** (body) and **Source Serif 4** (display)
- Server Action contact form with **Resend** email delivery
- JSON-LD structured data, sitemap, robots, Open Graph metadata

No database, authentication, e-commerce, or client dashboard is included by
design — this is a professional services website.

---

## Local development

Requires Node.js 18.18+ (Node 20 or 22 recommended).

```bash
npm install
npm run dev
```

The site runs at `http://localhost:3000`.

To build and preview the production output:

```bash
npm run build
npm run start
```

---

## Editing company information

All company data lives in one place:

```
src/config/site.ts
```

Edit this file to change the legal name, domain, contact email, mailing
address, navigation, footer links, social links, and default page metadata.
The rest of the site reads from it, so a change here updates every page,
the footer, and the structured data.

Other content sources:

- `src/data/services.ts` — the six services and the detail-page content
- `src/data/faq.ts` — the FAQ questions and answers (also used for FAQ schema)
- Legal copy lives directly in the pages under `src/app/privacy-policy`,
  `src/app/terms-of-service`, and `src/app/disclaimer`

---

## Contact form & email delivery (Resend)

The contact form posts to a server action (`src/app/contact/actions.ts`) that
sends the inquiry by email through [Resend](https://resend.com).

### Environment variables

Copy `.env.example` to `.env.local` for local development, and set the same
variables in Vercel for production:

| Variable             | Purpose                                                            |
| -------------------- | ----------------------------------------------------------------- |
| `RESEND_API_KEY`     | API key from your Resend dashboard                                |
| `CONTACT_TO_EMAIL`   | Address that receives inquiries (e.g. `terrawell.business@gmail.com`) |
| `CONTACT_FROM_EMAIL` | Verified sender, e.g. `TerraWell LLC <inquiries@terrawellbusiness.com>` |

`CONTACT_FROM_EMAIL` must use a domain you have verified in Resend.

**If these variables are not set, the site still builds and runs.** The form
validates input and, instead of failing, tells the visitor to email
`terrawell.business@gmail.com` directly. This means you can deploy first and
connect email later.

### Setting up Resend

1. Create a Resend account and add your domain (`terrawellbusiness.com`).
2. Add the DNS records Resend provides so the domain is verified.
3. Create an API key and set the three environment variables above.

---

## Deploying to Vercel

### Option A — Deploy from Git

1. Push this project to a GitHub, GitLab, or Bitbucket repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Vercel auto-detects Next.js — no build settings need changing.
   (Build command `next build`, output handled automatically.)
4. Add the three environment variables under **Settings → Environment Variables**.
5. Deploy.

### Option B — Deploy with the Vercel CLI

```bash
npm i -g vercel
vercel            # first deploy (follow the prompts)
vercel --prod     # promote to production
```

Add the environment variables with `vercel env add` or in the dashboard, then
redeploy so they take effect.

---

## Connecting the domain

1. In Vercel, open the project and go to **Settings → Domains**.
2. Add `terrawellbusiness.com` and `www.terrawellbusiness.com`.
3. Point your registrar's DNS at Vercel (an `A` record for the apex domain and
   a `CNAME` for `www`, as Vercel instructs), or move the nameservers to Vercel.
4. Once verified, Vercel issues HTTPS automatically.

If you change the production domain, update `url` and `domain` in
`src/config/site.ts` so canonical URLs, sitemap, and structured data match.

---

## SEO & structured data

- Per-page titles, descriptions, and canonical URLs
- Open Graph and Twitter card metadata with a generated share image (`public/og.png`)
- `sitemap.xml` and `robots.txt` generated from `src/app/sitemap.ts` and `src/app/robots.ts`
- JSON-LD: Organization, ProfessionalService, WebSite, WebPage, Service,
  BreadcrumbList, and FAQPage (only where visible FAQ content exists)

After deploying, submit `https://terrawellbusiness.com/sitemap.xml` in Google
Search Console.

---

## Project structure

```
src/
  app/
    layout.tsx            Root layout: fonts, metadata, header/footer, site-wide JSON-LD
    page.tsx              Home
    services/             Services overview + dynamic [slug] detail pages
    seo/                  B2B SEO Consulting page
    geo/                  GEO & AI Visibility page
    about/               About
    contact/             Contact page + form server action
    privacy-policy/      Legal
    terms-of-service/    Legal
    disclaimer/          Legal
    sitemap.ts, robots.ts
    icon.png, apple-icon.png
  components/             Header, Footer, ServiceCard, ContactForm, HeroGraphic, etc.
  config/site.ts         Central site configuration
  data/                  services.ts, faq.ts
  fonts/                 Locally hosted woff2 files
  lib/jsonld.ts          Structured-data builders
public/
  logo-mark.png, logo-full.png, og.png
```

---

© 2026 TerraWell LLC. All rights reserved...
