import Link from "next/link";
import type { Metadata } from "next";
import { workGroups, type WorkGroup } from "@/lib/data/work";
import BookCta from "@/components/book-cta";
import "@/components/home/home.css";

export const metadata: Metadata = {
	title: "Work",
	description:
		"What Mohit Mehta has worked on: Saroh, plus what he shipped at Dattam Labs and Hivepath. React, Next.js and TypeScript.",
	alternates: { canonical: "/work" },
	openGraph: {
		title: "Work · Mohit Mehta",
		description: "Saroh, plus what Mohit Mehta shipped at Dattam Labs and Hivepath.",
		url: "https://himohit.me/work",
		type: "website",
		/* A child openGraph block replaces the parent's outright, so the
		   site card has to be restated or this page shares with no image. */
		images: ["/opengraph-image"],
	},
};

const saroh = workGroups.find((g) => g.id === "saroh")!;
const jobs = workGroups.filter((g) => g.id !== "saroh");

const UNITY = [
	{ title: "A Long Drive", id: "VYJDZfkCm6o" },
	{ title: "Night Driving — Part 2", id: "Xl7cCgSC-bk" },
	{ title: "Car Drive in Night", id: "oW05wpfDhYA" },
];

const card =
	"flex min-h-16 flex-col gap-0.5 rounded-xl border border-line bg-white px-3.5 py-3 no-underline transition-colors hover:border-ink";

/* One employer: name and dates on the left, what I did on the right. */
function Block({ id, title, role, when, children }: { id: string; title: string; role?: string; when?: string; children: React.ReactNode }) {
	return (
		<section aria-labelledby={id} className="grid gap-x-16 gap-y-3.5 border-t border-line py-11 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]">
			<div>
				<h2 id={id} className="dsp m-0 text-2xl leading-tight">{title}</h2>
				{(role || when) && (
					<p className="mut mt-1.5">
						{role}
						{role && when && <br />}
						{when}
					</p>
				)}
			</div>
			<div className="max-w-[66ch] space-y-4 text-ink-dim">{children}</div>
		</section>
	);
}

function Links({ links }: { links: NonNullable<WorkGroup["links"]> }) {
	return (
		<ul className="m-0 mt-5 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,210px),1fr))] gap-2.5 p-0">
			{links.map((l) => (
				<li key={l.href}>
					<a className={card} href={l.href} target="_blank" rel="noopener noreferrer">
						<b className="text-ink">{l.label}</b>
						{l.note && <small className="text-[13px] text-ink-faint">{l.note}</small>}
					</a>
				</li>
			))}
		</ul>
	);
}

export default function WorkPage() {
	return (
		<main className="pg page">
			<header className="pt-[72px]">
				<p className="mono eb ey">Work</p>
				<h1 className="dsp m-0 max-w-[18ch] text-balance text-[clamp(2.3rem,5vw,4rem)] leading-[1.04]">
					Products where being wrong is expensive.
				</h1>
				<p className="mt-[22px] max-w-[58ch] text-[1.2rem] leading-[1.55] text-ink-dim">
					Six years of React, Next.js and TypeScript across commerce, billing, AI tools and the internal screens people sit in all day. Grouped by where it happened.
				</p>
			</header>

			<section aria-labelledby="w-saroh" className="my-12 grid items-center gap-10 rounded-[20px] border border-line bg-white p-7 md:mb-16 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
				{/* eslint-disable-next-line @next/next/no-img-element */}
				<img
					src="/shots/d-home.webp"
					alt="Saroh's home screen for a demo dental clinic: bookings today, money taken, and what needs the owner."
					className="block w-full rounded-xl border border-line shadow-[0_30px_60px_-40px_rgba(22,23,26,.5)]"
				/>
				<div>
					<p className="mono eb ey">Now · 2023 → now</p>
					<h2 id="w-saroh" className="dsp mb-3.5 mt-0 text-[2.2rem] leading-[1.08]">Saroh</h2>
					<p className="mb-3.5 mt-0 text-ink-dim">
						Software that runs a small Indian business. An owner switches on only what they need: website and posts, products and orders, bookings, GST invoices, payments, customers and team.
					</p>
					<p className="mut mb-[22px] mt-0">I started it in 2023 to improve my skills: building software that scales, trying new features and getting the details right. It is production-ready now, with India and Global editions and payments through Razorpay, Cashfree and Stripe, and I build it full time with AI coding agents. The source is available.</p>
					<div className="flex flex-wrap gap-2.5">
						<Link className="btn pri" href="/work/saroh">Read the case study</Link>
						{saroh.links?.map((l) => (
							<a key={l.href} className="btn" href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
						))}
					</div>
					<p className="mut mb-0 mt-3.5 text-[13px]">Screens show demo businesses.</p>
				</div>
			</section>

			{jobs.map((g) => (
				<Block key={g.id} id={`w-${g.id}`} title={g.label} role={g.role} when={g.when}>
					{g.body.map((p, i) => <p key={i} className="m-0">{p}</p>)}
					{g.tags && (
						<div className="flex flex-wrap gap-2 pt-1">
							{g.tags.map((t) => <span key={t} className="rounded-full bg-[#ECE9E1] px-3 py-1.5 text-[13.5px] text-ink-dim">{t}</span>)}
						</div>
					)}
					{g.links && <Links links={g.links} />}
				</Block>
			))}

			<Block id="w-freelance" title="Freelance" role="Freelance Developer" when="Jan 2020 – Jul 2021">
				<p className="m-0">
					Websites and web apps for small clients, end to end, in React, Gatsby, Node and Firebase. Small projects, but I owned all of them, including the phone call when something broke on a Sunday.
				</p>
			</Block>

			<Block id="w-early" title="Before the web" role="Unity and Android" when="2020">
				<p className="m-0">
					I started in Unity, making scenes, lighting and animation for driving games, before AI tools. Early on I also shipped native Android in Kotlin, and I&apos;m back on Android now with a PDF app and puzzle games, coming soon.
				</p>
				<Links links={UNITY.map((v) => ({ label: v.title, note: "Unity · YouTube", href: `https://youtu.be/${v.id}` }))} />
			</Block>

			<div className="border-t border-line" />
			<BookCta />
		</main>
	);
}
