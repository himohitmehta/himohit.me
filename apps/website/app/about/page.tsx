import Link from "next/link";
import type { Metadata } from "next";
import { craft } from "@/lib/data/journey";
import BookCta from "@/components/book-cta";
import "@/components/home/home.css";

export const metadata: Metadata = {
	title: "About",
	description:
		"How Mohit Mehta got from games built in Unity to commerce and billing systems, and to leading engineering on Saroh.",
	alternates: { canonical: "/about" },
	openGraph: {
		title: "About · Mohit Mehta",
		description: "From games built in Unity to commerce and billing systems, and to leading engineering on Saroh.",
		url: "https://himohit.me/about",
		type: "profile",
		/* A child openGraph block replaces the parent's outright, so the
		   site card has to be restated or this page shares with no image. */
		images: ["/opengraph-image"],
	},
};

/* Dates only: what I shipped at each is on /work. */
const DATES = [
	{ when: "2023 → now", what: "Saroh", note: "Lead Engineer. Full time since Aug 2026." },
	{ when: "2025 – 2026", what: "Dattam Labs", note: "Senior Software Engineer at a studio that builds for other people." },
	{ when: "2021 – 2024", what: "Hivepath", note: "Lead Frontend Engineer on commerce and AI products." },
	{ when: "2020 – 2021", what: "Freelance", note: "Client sites end to end, on my own." },
	{ when: "2020", what: "Making games", note: "Unity, before I built for the web." },
];

const TOOLS = ["React", "Next.js", "TypeScript", "React Query", "Node", "NestJS", "React Native", "Kotlin", "Jetpack Compose", "Unity", "AI coding agents"];

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
	return (
		<section aria-labelledby={id} className="grid gap-x-16 gap-y-3.5 border-t border-line py-11 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]">
			<h2 id={id} className="dsp m-0 text-2xl leading-tight">{title}</h2>
			<div>{children}</div>
		</section>
	);
}

export default function AboutPage() {
	return (
		<main className="pg page">
			<header className="pb-14 pt-[72px]">
				<p className="mono eb ey">About</p>
				<h1 className="dsp m-0 max-w-[18ch] text-balance text-[clamp(2.3rem,5vw,4rem)] leading-[1.04]">
					I started in a game engine and ended up in billing systems.
				</h1>
			</header>

			<Block id="a-story" title="The short version">
				<div className="max-w-[66ch] space-y-4 text-ink-dim">
					<p className="m-0">
						Game engines are an odd way into web development, and a useful one. You learn early that a thing only feels real when a lot of small parts agree with each other, and that most of the work sits in the parts nobody is meant to notice.
					</p>
					<p className="m-0">
						Since then it has mostly been products where being wrong is expensive: commerce, billing, internal tools people sit in all day. When a checkout charges someone twice or a dashboard shows a number that is a day old, nobody has to be persuaded that it matters.
					</p>
					<p className="m-0">
						Some of that work has been mobile. I shipped native Android in Kotlin early on, and later worked in React Native on a role-based app for teachers, parents and students.
					</p>
					<p className="m-0">
						I started <Link className="u text-ink" href="/work/saroh">Saroh</Link>, software that runs a small business, in 2023 because I wanted to improve my skills, and that is still why I build it. It is where I build software that has to scale, try out new features, work on the details and learn how things work underneath. I learn things there that I can&apos;t try out anywhere else. Saroh is production-ready now, with an India edition and a Global edition, and payments through Razorpay, Cashfree and Stripe. I&apos;m building it full time. My brother Yash runs the customer side.
					</p>
				</div>
			</Block>

			<Block id="a-how" title="How I work">
				<div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-3.5">
					{craft.map((c) => (
						<div key={c.id} className="card" style={{ padding: 24 }}>
							<h3 className="mb-2 mt-0 text-[1.1rem] font-semibold tracking-[-0.01em]">{c.title}</h3>
							<p className="mut m-0">{c.body}</p>
						</div>
					))}
				</div>
			</Block>

			<Block id="a-tl" title="Where I've been">
				<ol className="m-0 list-none p-0">
					{DATES.map((d) => (
						<li key={d.what} className="grid gap-x-8 gap-y-1 border-t border-line py-[18px] last:border-b sm:grid-cols-[8rem_12rem_minmax(0,1fr)]">
							<span className="mut">{d.when}</span>
							<b className="font-semibold">{d.what}</b>
							<span className="mut">{d.note}</span>
						</li>
					))}
				</ol>
				<p className="mut mb-0 mt-4 text-sm">
					What I shipped at each is on the <Link className="u" href="/work">work page</Link>.
				</p>
			</Block>

			<Block id="a-tools" title="Tools">
				<ul className="m-0 flex list-none flex-wrap gap-2 p-0">
					{TOOLS.map((t) => (
						<li key={t} className="rounded-full bg-[#ECE9E1] px-3 py-1.5 text-[13.5px] text-ink-dim">{t}</li>
					))}
				</ul>
			</Block>

			<div className="border-t border-line" />
			<BookCta />
		</main>
	);
}
