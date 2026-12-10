import type { Metadata } from "next";
import Link from "next/link";
import Measured from "@/components/home/measured";
import "@/components/home/home.css";

export const metadata: Metadata = {
	title: "Saroh case study",
	description:
		"How Mohit Mehta builds Saroh, software that runs a small business: the product, the rules it keeps around money, what was measured, and its public API.",
	alternates: { canonical: "/work/saroh" },
	openGraph: {
		title: "Saroh case study · Mohit Mehta",
		url: "https://himohit.me/work/saroh",
		type: "article",
		images: ["/opengraph-image"],
	},
};

const MODS = [
	{ img: "k-calendar", name: "Calendar", note: "Each day lists its bookings, orders and invoices, with the money in." },
	{ img: "g-bookings", name: "Bookings", note: "A week of sessions, time off hatched, times in IST." },
	{ img: "d-book", name: "Booking page", note: "What, when, who, with a summary card always in view." },
	{ img: "p-editor", name: "Products", note: "GST rate and HSN code live on the product." },
	{ img: "d-site", name: "Website builder", note: "Change the look without losing a line of content." },
	{ img: "sh-cards", name: "Social posts", note: "Share a product as a post in the site’s own look." },
];

const RULES = [
	{
		title: "An issued invoice never changes.",
		rule: "A correction is a credit note, never an edit.",
		why: "A GST invoice is a record the business has already sent and filed. Editing it would leave the books saying something the customer never received.",
	},
	{
		title: "A payment settles once.",
		rule: "It’s confirmed with the provider, with the webhook as a backup, and it settles exactly once.",
		why: "A browser redirect can be lost or retried. Asking the provider makes it the source of truth, and settling once means a repeated webhook can’t count the money twice.",
	},
	{
		title: "A refund can’t be sent twice.",
		rule: "Refunds go line by line, and a refund that has gone out can’t be sent again.",
		why: "Paying back the same money twice is a loss a small business notices.",
	},
	{
		title: "Turning a module off deletes nothing.",
		rule: "An owner switches on only the parts they need. Switching one off hides it.",
		why: "Owners try things. Turning bookings off for a month shouldn’t wipe a year of history.",
	},
	{
		title: "AI proposes; the owner confirms.",
		rule: "Ask AI changes nothing until the owner confirms. Claude and ChatGPT can ask to publish the website, but only a person can confirm it.",
		why: "It’s the owner’s business and the owner’s name on it. AI can do the typing; a person makes the call.",
	},
];

const shot = "block w-full rounded-xl border border-line shadow-[0_30px_60px_-40px_rgba(22,23,26,.5)]";

/* Pairs sit side by side, so each figure is cropped to one shape, top first. */
function Fig({ img, alt, children, shape = "aspect-[16/10]" }: { img: string; alt: string; children: React.ReactNode; shape?: string }) {
	return (
		<figure className="m-0">
			{/* eslint-disable-next-line @next/next/no-img-element */}
			<img
				src={`/shots/${img}.webp`}
				alt={alt}
				loading="lazy"
				className={`${shot} ${shape} object-cover object-top`}
			/>
			<figcaption className="mt-3 max-w-[60ch] text-sm text-ink-faint">{children}</figcaption>
		</figure>
	);
}

export default function SarohCaseStudy() {
	return (
		<main className="pg page">
			<header className="pt-[72px]">
				<p className="mono eb ey">
					<Link href="/work" className="no-underline">Work</Link> / Case study
				</p>
				<h1 className="dsp m-0 max-w-[18ch] text-balance text-[clamp(2.3rem,5vw,4rem)] leading-[1.04]">
					Saroh: software that runs a small business.
				</h1>
				<p className="mt-[22px] max-w-[58ch] text-[1.2rem] leading-[1.55] text-ink-dim">
					Its website and posts, products and orders, bookings, GST invoices, payments and customers, in one place. An owner switches on only the parts they need.
				</p>
				<dl className="mt-11 grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-x-8 gap-y-5 border-y border-line py-6">
					<div><dt className="mb-1 text-[13px] text-ink-faint">My role</dt><dd className="font-medium">Lead Engineer. I design, direct and review it, and build it with AI coding agents.</dd></div>
					<div><dt className="mb-1 text-[13px] text-ink-faint">Customer side</dt><dd className="font-medium">Yash, my brother, runs sales, onboarding and talking to customers.</dd></div>
					<div><dt className="mb-1 text-[13px] text-ink-faint">Timeline</dt><dd className="font-medium">2023 → now. Full time since Aug 2026.</dd></div>
					<div>
						<dt className="mb-1 text-[13px] text-ink-faint">Editions</dt>
						<dd className="font-medium">
							<a className="u" href="https://saroh.in" target="_blank" rel="noopener noreferrer">saroh.in</a> for India ·{" "}
							<a className="u" href="https://saroh.tech" target="_blank" rel="noopener noreferrer">saroh.tech</a> elsewhere. Source-available.
						</dd>
					</div>
				</dl>
			</header>

			<div className="frame mt-12">
				<div className="chrome">
					<span className="dots" aria-hidden="true"><i /><i /><i /></span>
					<span className="url">Saroh / Kavi Dental / Home</span>
					<span className="mono" style={{ fontSize: 11 }}>demo data</span>
				</div>
				{/* eslint-disable-next-line @next/next/no-img-element */}
				<img src="/shots/d-home.webp" alt="Saroh home for a demo dental clinic: bookings today, money taken, and a list of what needs the owner." className="block w-full" />
			</div>

			<section className="sec" aria-labelledby="s-mods">
				<div className="hd mb-9">
					<div>
						<p className="mono eb ey">The product</p>
						<h2 id="s-mods" className="dsp h2">One place, seven parts</h2>
					</div>
					<p className="mut m-0 max-w-[52ch]">
						Calendar, bookings, the public booking page, products, the website builder, Ask AI and social posts. Every screen here is from the product, with demo businesses.
					</p>
				</div>
				<div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-6">
					{MODS.map((m) => (
						<Fig key={m.img} img={m.img} alt={`Saroh ${m.name} screen, demo data.`}>
							<b className="text-ink">{m.name}.</b> {m.note}
						</Fig>
					))}
				</div>
			</section>

			<section className="sec" aria-labelledby="s-dec">
				<div className="hd mb-6">
					<div>
						<p className="mono eb ey">Decisions</p>
						<h2 id="s-dec" className="dsp h2">The rules money needs</h2>
					</div>
					<p className="mut m-0 max-w-[52ch]">
						Software that touches a business&apos;s money has to be boring in the right places. These are the rules Saroh keeps, and why.
					</p>
				</div>
				<ol className="m-0 list-none p-0">
					{RULES.map((r, i) => (
						<li key={r.title} className="grid items-start gap-x-10 gap-y-3 border-t border-line py-8 md:grid-cols-[56px_minmax(0,1fr)_minmax(0,1fr)]">
							<span className="text-[13px] font-semibold leading-7 text-amber-deep">0{i + 1}</span>
							<div>
								<h3 className="dsp mb-2 text-[1.35rem] leading-tight">{r.title}</h3>
								<p className="m-0 max-w-[52ch] text-ink-dim">{r.rule}</p>
							</div>
							<p className="m-0 max-w-[52ch] text-ink-faint"><b className="font-semibold text-ink">Why.</b> {r.why}</p>
						</li>
					))}
				</ol>
				<div className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-6">
					<Fig img="k-invoice" alt="A GST invoice in Saroh, demo data.">A GST invoice. Once issued, it doesn&apos;t change.</Fig>
					<Fig img="ask-confirm" alt="Ask AI proposing a description change: old text struck out, new text in bold, marked Not changed yet.">
						Ask AI proposes a change. Old text struck out, new in bold, and nothing is saved until the owner confirms.
					</Fig>
				</div>
			</section>

			<Measured />

			<section className="sec" aria-labelledby="s-api">
				<div className="hd mb-9">
					<div>
						<p className="mono eb ey">Open to other apps</p>
						<h2 id="s-api" className="dsp h2">An API, and a connector for AI apps</h2>
					</div>
					<p className="mut m-0 max-w-[52ch]">
						Since 6 December Saroh has a public API with publishable and secret keys, signed webhooks, and a connector so Claude and ChatGPT can work in a business with the owner&apos;s own permissions. Bookings sync with Google Calendar, with Meet links. The booking page on this site uses that API.
					</p>
				</div>
				<div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-6">
					<Fig img="ai-connect" shape="aspect-[4/3]" alt="Adding Saroh as a custom connector in Claude.">Adding Saroh to Claude as a connector.</Fig>
					<Fig img="ai-consent" shape="aspect-[4/3]" alt="Consent screen asking the owner to let Claude work with their business.">The owner says yes, and sees what it can and can&apos;t do.</Fig>
				</div>
				<p className="mt-6 flex flex-wrap gap-x-5 text-[15px]">
					<a className="nl u" href="https://docs.saroh.in/api" target="_blank" rel="noopener noreferrer">API docs</a>
					<a className="nl u" href="https://github.com/saroh-labs/saroh.in" target="_blank" rel="noopener noreferrer">Read the code</a>
				</p>
			</section>

			<section className="sec" aria-labelledby="s-cta">
				<div className="flex flex-wrap items-center justify-between gap-6 rounded-[20px] bg-[#1C1B1A] p-10 text-[#F3F1EC]">
					<h2 id="s-cta" className="dsp m-0 max-w-[22ch] text-[clamp(1.6rem,3vw,2.2rem)] leading-[1.15]">
						Want the reasons behind any of this? Ask me on a call.
					</h2>
					<Link className="btn" href="/book" style={{ background: "#F3F1EC", borderColor: "#F3F1EC", color: "#16171A" }}>Book a call</Link>
				</div>
			</section>
		</main>
	);
}
