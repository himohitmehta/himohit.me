/*
  work.ts — the /work page: professional work grouped by where it
  happened, rather than a flat list of products. Text only, no images.

  Accuracy rules that bit once already and should not be re-broken:
    · Saroh is source-available. Never "open source". Show its products as
      live (the owner's call). Never claim row-level security in production,
      user or revenue counts, or commit and test counts.
    · Lattis was frontend work. The Python backend, the RAG pipeline and
      the vector store were not mine — do not imply otherwise.
    · The Hivepath migration was architecture modernisation on an existing
      product: Create React App to Next.js and Turborepo. Not a rebuild,
      no App Router claim, no application count.
*/

export type WorkGroup = {
	id: string;
	/* Left-hand label: the employer, or "Current work" for Saroh. */
	label: string;
	/* Product name, when the entry is a product rather than a job. */
	name?: string;
	role?: string;
	when?: string;
	tags?: string[];
	/* One entry per paragraph. */
	body: string[];
	links?: { label: string; href: string; note?: string }[];
};

export const workGroups: WorkGroup[] = [
	{
		id: "saroh",
		label: "Current work",
		name: "Saroh",
		body: [
			"Software that runs a small Indian business, which I started as a personal engineering project. An owner switches on only what they need: website and posts, products and orders, bookings, GST invoices, payments, customers and team.",
			"It keeps the rules money needs. An issued invoice never changes; a correction is a credit note. A payment is confirmed with the provider, with the webhook as a backup, and settles once. A refund goes line by line and can't be sent twice. Turning a module off hides it and deletes nothing.",
			"Since 6 December it has a public API with publishable and secret keys, signed webhooks, and a connector so Claude and ChatGPT can work in a business with the owner's own permissions. An AI app can ask to publish the website, but only a person can confirm it. Bookings sync with Google Calendar, with Meet links, and Google busy times block slots.",
			"What I measure, I keep only if it helps. Moving the app's data fetching to React Query cut the API calls for adding a customer note from 57 to 7, and for recording a payment from 51 to 7. Search went from 31.4 ms to 0.12 ms, and a debounce I'd added turned out to cost 116 ms.",
			"I design, direct and review it, and build it with AI coding agents. The source is available.",
		],
		links: [
			{ label: "saroh.in", href: "https://saroh.in" },
			{
				label: "Read the code",
				href: "https://github.com/saroh-labs/saroh.in",
			},
		],
	},
	{
		id: "dattam-labs",
		label: "Dattam Labs",
		role: "Senior Software Engineer",
		when: "Feb 2025 – Aug 2026",
		tags: ["Streamed AI answers", "MCP integration", "Climate-data dashboard", "React Native"],
		body: [
			"Senior Software Engineer across AI, climate-data, SaaS and mobile products.",
			"On CRAVIS I led frontend development across Chat and Atlas, including streamed AI responses that could arrive as text, tables, maps or other visualisations and had to render conditionally. I also worked on chat state, rendering and visualisation performance, lazy loading and bundle size.",
			"Elsewhere I built an MCP integration for an internal knowledge system and the supporting backend work it needed, owned the frontend of a climate-data dashboard as its only frontend developer, refactored a SaaS frontend into reusable components and worked on its subscription gating, admin order editing and part-payment flows, and contributed to a role-based React Native application. I also reviewed and guided the junior developers on the team.",
		],
	},
	{
		id: "hivepath",
		label: "Hivepath",
		role: "Lead Frontend Engineer",
		when: "Jul 2021 – Sep 2024",
		body: [
			"Lead Frontend Engineer across commerce and AI products.",
			"I owned a large part of Bluecom's frontend — products, inventory, warehouses, vendors, purchase orders, onboarding, billing, and the Shopify and WooCommerce integrations — while mentoring five frontend interns through onboarding, task allocation, implementation guidance and code review, and staying hands-on with the core frontend myself.",
			"I also handled the migration of an existing product from Create React App to Next.js and Turborepo, reorganising it around shared, reusable code rather than rewriting it. On Lattis my work was primarily frontend: the architecture, the chatbot experience, the API and CRUD integration around it, and the flow customers used to embed their own chatbot into their sites.",
		],
		links: [
			{ label: "Bluecom", note: "Multi-channel commerce", href: "https://bluecom.ai" },
			{ label: "Lattis.ai", note: "Platform for AI agents · frontend", href: "https://lattis.ai" },
			{ label: "Calpad", note: "Scheduling platform", href: "https://calpad.vercel.app" },
			{ label: "Hivepath", note: "Professional networking", href: "https://hivepath.io" },
		],
	},
];
