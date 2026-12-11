# himohit.me — content draft

Draft 1, 7 Dec 2026. Words only; every look in the template switcher uses this same text.
Marked **[confirm]** where I need a yes, **[later]** where we're waiting on something.

Sources: Profile Fix Plan doc (titles, dates, headline), the Saroh repo and saroh-internal notes,
saroh.in / saroh.tech / docs.saroh.in as they are live today, virashi.com, the VirashiPDF and ArrowGo repos.

---

## Who this is for

1. **Hiring managers and recruiters** for senior frontend / full-stack roles, and AI product engineer roles (MCP, agents, integrations). Remote. They give it 30–90 seconds.
2. **Small-business owners**, sent on to saroh.in / saroh.tech.
3. **People with a project**, sent to Virashi or to "book a session".

Every page answers the first reader first.

---

## Home

**Eyebrow**
Mohit Mehta · Co-founder and Lead Engineer, Virashi

**Headline** (pick one)
- A. I take a feature from the first sketch to production.
- B. I design the screen, build it, and ship what's behind it.
- C. Frontend engineer. I ship whole products.

**Intro**
Six years building production web apps in React, Next.js and TypeScript. Today I lead engineering at Virashi, the company I run with my brother Yash, and build Saroh: software that runs a small business, from its website to its GST invoices.

**Buttons**
See Saroh · Book a session · Résumé (PDF) **[later: waiting for the file]**

**Availability line**
Open to senior frontend and full-stack roles. Remote.

**Template switcher label**
Same words, three designs. Saroh lets a business change its site's look without losing a line of content. This site does the same. Try it.

---

## Work

### Saroh — Virashi · Co-founder and Lead Engineer · 2023 → now (full time since Aug 2026)

**One line**
Software that runs a small business: its website, orders, bookings, invoices and customers, in one place.

**What it does**
An owner gets their own site, takes orders and bookings on it, gets paid straight into their own account, and sees each morning what needs them. They switch on only the parts they need. There are two editions from one codebase: saroh.in for India (₹, GST invoices, UPI, Razorpay or Cashfree) and saroh.tech for everywhere else (nine currencies, Stripe). Early access opened on 17 October 2026.

**The rules it keeps**
An issued invoice never changes; a correction is a credit note. A payment is confirmed with the provider, with the webhook as a backup, and settles once. A refund goes line by line and can't be sent twice. Turning a module off hides it and deletes nothing. Each business's data is kept apart by the database itself, with Postgres row-level security.

**AI, built so it can't go wrong quietly**
Claude and ChatGPT can connect to a business and work in it with the owner's permissions. They can draft pages, update the catalogue and move bookings. They can't publish, refund or see sensitive customer details: publishing needs the owner to approve it inside Saroh. Text written by customers is marked as untrusted, so instructions hidden in a review or an enquiry are ignored. Inside the app, Ask AI answers from the business's own records in English, Hindi or Hinglish, shows the rows behind each answer, and changes nothing until the owner confirms.

**For developers**
A public API with publishable and secret keys, idempotent writes, and signed webhooks. The booking page on this site runs on it.

**What I measured**
Moving the app's data fetching to React Query cut the API calls for adding a customer note from 57 to 7, and for recording a payment from 51 to 7. Search went from 31.4 ms to 0.12 ms, and a debounce I'd added turned out to cost 116 ms.
**[confirm]** From the blog draft, not yet re-measured by me: across 76 pages, API calls per page fell from 69.7 to about 23 and server CPU per page from 1.66 s to under 0.41 s.

**How it's built**
Next.js apps on Cloudflare Workers, one NestJS API that alone touches the database, PostgreSQL with Prisma, Playwright end-to-end tests. I write every decision down before building it. A CI check holds merchant-site animation to a fade or rise of 200 ms at most, because a bakery's menu shouldn't bounce.

**Who built it**
I design, direct and review Saroh, and build it with AI coding agents. Yash, my co-founder, worked on the code early on and now runs the customer side: sales, onboarding, and talking to the businesses that use it. The source is public.

**Links**
saroh.in · saroh.tech · Use it from Claude (saroh.in/features/ai-apps) · API docs (docs.saroh.in/api) · Read the code

### Coming soon from Virashi — Android

**Virashi PDF**
A PDF app that works offline: scan, read, edit, merge, compress, fill and sign, with OCR in English and Hindi. Files never leave the phone, and it asks for no storage permission. I picked the PDF engine by benchmark on a real phone: qpdf and PDFium in C++ merged 400 pages in 0.66 s against 8.3 s for the Java option.

**Virashi Games**
Ten puzzle games in Kotlin and Jetpack Compose, drawn on a canvas I tuned on a budget phone until 95–98% of frames arrived on time. Every level comes from a generator with a solver that proves it has exactly one answer. I started out making games in Unity; this is me coming back to them.

### Dattam Labs · Senior Software Engineer · Feb 2025 – Aug 2026
(Unchanged from the current site.) CRAVIS frontend lead: streamed AI answers as text, tables, maps or charts. An MCP integration for an internal knowledge system. Sole frontend on a climate-data dashboard. Subscription gating and part-payment flows in a SaaS product. Reviewed and guided junior developers.

### Hivepath · Lead Frontend Engineer · Jul 2021 – Sep 2024
(Unchanged.) Bluecom's frontend: products, inventory, warehouses, vendors, purchase orders, billing, Shopify and WooCommerce. Mentored five frontend interns. Moved an existing product from Create React App to Next.js and Turborepo without a rewrite. Lattis: chatbot frontend and the embed flow.

### Freelance Developer · Jan 2020 – Jul 2021
Websites and web apps for small clients, end to end, in React, Gatsby, Node and Firebase. (Replaces "Savimo", to match every other profile.)

### Before that: games
Unity scenes, lighting and animation. Where I learned that a lot of small parts add up to something that feels right.

---

## How I build with AI (one short section, on About or Work)

Most of Saroh's code was written with Claude Code, on purpose. My part is the design, the rules and specs the agents follow, reviewing every change, and the tests that gate it. Pick any part — the AI connector's sign-in, the two editions, Razorpay autopay — and I'll walk you through why it works that way.

---

## About

I started with games in Unity in 2020, freelanced for a year and a half, then spent three years leading frontend at Hivepath and a year and a half at Dattam Labs. Since August 2026 I've been full time on Virashi, the company my brother Yash and I run in Gurugram. He talks to customers; I build.

The work I like is the part of a product where being wrong is expensive: checkout and billing, AI screens that answer with tables and maps, dashboards with more data than fits, and editors a non-technical person can use without fear.

---

## Writing (/writing, from Saroh's API)

First post: **"We counted our API calls and found the same read 50 times per page"**. The draft is ready once the internal host names and raw tables are cut.
Next two, from the Profile Fix Plan:
- Building an AI connector for a real product: sign-in, permissions, and why AI can never publish
- One codebase, two countries: editions without "if India" checks

## Book a session (/book)

Book a session with me. Pick a time and leave your email. The booking goes straight into Saroh through its public API.

---

## Decisions still open

1. **Yash's surname.** virashi.com says "Yash Kumar"; git says "Yash Mehta". Which goes here?
2. **virashi.com doesn't mention you.** Its About page says Yash founded Virashi in 2025. A recruiter who checks will see a mismatch with "Co-founder". Update virashi.com/about, or word this site differently?
3. **Headline A, B or C.**
4. **The 76-page numbers.** Use them now, or after re-measuring?
5. **Résumé** — waiting for the PDF.
