/*
  site.ts — the framing copy shared by every page.

  Qualities plus Saroh, and nothing else: no client work is named here.
  The qualities themselves live in `craft` in journey.ts; this file holds
  only the lines that wrap them — the headline, the one-line scope, the
  Saroh summary and the availability line.
*/

export const variantIntro = {
	eyebrow: "Senior software engineer",
	/* The through-line, used as the headline wherever a variant wants one. */
	headline: ["I work on the screens where things", "actually go wrong."],
	/* One sentence of scope. Deliberately short — the qualities carry the rest. */
	scope: "Six years of React, Next.js and TypeScript.",
};

export const saroh = {
	label: "Building now",
	name: "Saroh",
	href: "https://saroh.in",
	repo: "https://github.com/saroh-labs/saroh.in",
	/* One entry per paragraph. Source-available, not open source, and
	   still in progress — say both plainly wherever it appears. */
	body: [
		"Software that runs a small Indian business: its website and posts, products and orders, bookings, GST invoices, payments to its own Razorpay or Cashfree account, and customers. An owner switches on only the parts they need.",
		"Since 6 December it has a public API, signed webhooks, and a connector for Claude and ChatGPT. The booking page on this site uses that API. I design, direct and review Saroh, and build it with AI coding agents. The source is available.",
	],
};

export const availability = "Open to work — remote, or hybrid.";
