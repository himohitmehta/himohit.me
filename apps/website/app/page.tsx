import Link from "next/link";
import { Caveat } from "next/font/google";
import { founder } from "@/lib/data/journey";
import Compare from "@/components/home/compare";
import Workbench from "@/components/home/workbench";
import Measured from "@/components/home/measured";
import { MODS } from "@/components/home/sketch";
import "@/components/home/home.css";
import { getDays, getSessionService } from "@/lib/saroh";
import BookingForm from "./book/booking-form";

// Home stays prerendered; open times refresh at most a minute late.
export const revalidate = 60;

// Only the sketches' handwritten notes use it.
const hand = Caveat({
	subsets: ["latin"],
	weight: ["600"],
	variable: "--font-hand",
	display: "swap",
});

const personSchema = {
	"@context": "https://schema.org",
	"@type": "Person",
	name: founder.name,
	url: "https://himohit.me",
	email: `mailto:${founder.email}`,
	jobTitle: "Lead Engineer",
	worksFor: { "@type": "Organization", name: "Saroh" },
	knowsAbout: ["React", "Next.js", "TypeScript", "Design Systems", "Component Architecture", "Web Accessibility"],
	sameAs: [founder.links.linkedin, founder.links.github, founder.links.blog],
};

const JOBS = [
	{ when: "2020", org: "Building games with Unity", line: "Unity scenes, lighting and animation, made before AI tools." },
	{ when: "Jan 2020 – Jul 2021", org: "Freelance", role: "Freelance Developer", line: "Websites and web apps for small clients, end to end, in React, Gatsby, Node and Firebase." },
	{ when: "Jul 2021 – Sep 2024", org: "Hivepath", role: "Lead Frontend Engineer", line: "Bluecom’s frontend. Mentored five frontend interns. Moved a product from Create React App to Next.js and Turborepo without a rewrite." },
	{ when: "Feb 2025 – Aug 2026", org: "Dattam Labs", role: "Senior Software Engineer", line: "CRAVIS frontend lead: streamed AI answers as text, tables, maps or charts. An MCP integration for an internal knowledge system." },
	{ when: "2023 → now", org: "Saroh", role: "Lead Engineer", line: "Started in 2023 to improve my skills. Production-ready now: India and Global editions, payments through Razorpay, Cashfree and Stripe. Full time.", on: true },
];

const VIDS = [
	{ title: "A Long Drive", id: "VYJDZfkCm6o" },
	{ title: "Night Driving — Part 2", id: "Xl7cCgSC-bk" },
	{ title: "Car Drive in Night", id: "oW05wpfDhYA" },
];

const GAME = "1100101001001101011010011";

export default async function Home() {
	const service = await getSessionService();
	const diary = service ? await getDays(service.id, { next: { revalidate: 60 } }) : null;
	const booking = service && diary ? { ...diary, what: `${service.name} · ${service.durationMinutes} min` } : null;

	return (
		<main className={`pg page ${hand.variable}`}>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
			/>

			<header id="top" className="hero">
				<div>
					<p className="mono eb" style={{ margin: "0 0 22px" }}>Lead Engineer, Saroh</p>
					<h1 className="dsp text-balance" style={{ margin: 0, fontSize: "clamp(2.4rem,5vw,4.15rem)", lineHeight: 1.02 }}>
						I take a feature from the first sketch to production.
					</h1>
				</div>
				<div>
					<p style={{ margin: "0 0 6px", fontWeight: 600 }}>Mohit Mehta</p>
					<p className="mut" style={{ margin: "0 0 24px", maxWidth: "46ch" }}>
						Six years building production web apps in React, Next.js and TypeScript. Today I lead engineering on Saroh: software that runs a small business, from its website to its GST invoices.
					</p>
					<div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 20 }}>
						<a className="btn pri" href="#workbench">
							See the work
							<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M8 3v10M4 9l4 4 4-4" /></svg>
						</a>
						<Link className="btn" href="/book">Book a call</Link>
					</div>
					<p style={{ margin: 0, display: "flex", alignItems: "center", gap: 9, fontSize: 14, color: "#3B3D43" }}>
						<span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: "50%", background: "#2F8F5B", boxShadow: "0 0 0 4px rgba(47,143,91,.15)" }} />
						Open to senior frontend and full-stack roles. Remote.
					</p>
				</div>
			</header>

			<figure style={{ margin: 0 }}>
				<div className="frame">
					<div className="chrome">
						<span className="dots" aria-hidden="true"><i /><i /><i /></span>
						<span className="url">Saroh / Cedarline Yoga / Business calendar</span>
						<span className="mono" style={{ fontSize: 11 }}>demo data</span>
					</div>
					<Compare mod={MODS[0]} label="business calendar" intro />
				</div>
				<figcaption className="mut" style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "6px 24px", marginTop: 14, fontSize: 14 }}>
					<span>Drag the divider, or focus it and use the arrow keys. Left: a pencil sketch, redrawn for this page. Right: the calendar as it shipped.</span>
					<span>Demo business, demo data.</span>
				</figcaption>
			</figure>

			<section id="workbench" className="sec" aria-labelledby="wbh">
				<div>
					<p className="mono eb ey">Saroh · 2023 → now</p>
					<h2 id="wbh" className="dsp h2">The workbench</h2>
					<div style={{ marginTop: 16 }}>
						<p style={{ margin: "0 0 12px", maxWidth: "64ch", color: "#2E3036" }}>
							Software that runs a small business: its website, orders, bookings, invoices and customers, in one place. Six parts of it, each shown as a sketch next to the screen that shipped. I design, direct and review Saroh, and build it with AI coding agents.
						</p>
						<p style={{ margin: 0, display: "flex", flexWrap: "wrap", gap: "0 20px", fontSize: 15 }}>
							<Link className="nl u" href="/work/saroh">Read the case study</Link>
							<a className="nl u" href="https://saroh.in" target="_blank" rel="noopener noreferrer">saroh.in</a>
							<a className="nl u" href="https://saroh.tech" target="_blank" rel="noopener noreferrer">saroh.tech</a>
							<a className="nl u" href="https://saroh.in/features/ai-apps" target="_blank" rel="noopener noreferrer">Use it from Claude</a>
							<a className="nl u" href="https://docs.saroh.in/api" target="_blank" rel="noopener noreferrer">API docs</a>
						</p>
					</div>
				</div>

				<Workbench />

				<div style={{ marginTop: 36, padding: "22px 24px", borderRadius: 14, background: "#EFECE4", display: "grid", gridTemplateColumns: "auto 1fr", gap: 16, alignItems: "start" }}>
					<span aria-hidden="true" style={{ display: "grid", placeItems: "center", width: 40, height: 40, borderRadius: "50%", background: "#16171A", color: "#F7F5F0", fontWeight: 500 }}>Y</span>
					<p style={{ margin: 0, maxWidth: "72ch", color: "#2E3036", fontSize: 15 }}>
						<strong style={{ fontWeight: 600 }}>Built with Yash.</strong> Yash, my brother, worked on Saroh&apos;s code early on and now runs the customer side: sales, onboarding, and talking to the businesses that use it. He talks to customers; I build.
					</p>
				</div>
			</section>

			<Measured />

			<section id="android" className="sec" aria-labelledby="ah">
				<p className="mono eb ey">Also building · Android</p>
				<h2 id="ah" className="dsp h2" style={{ marginBottom: 40 }}>Coming soon from Virashi</h2>
				<div className="cards2">
					<article className="card and">
						<div className="ph" aria-hidden="true" style={{ background: "#F6F5F2" }}>
							<div style={{ height: 34, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 12px", background: "#fff", borderBottom: "1px solid #ECE9E2", fontSize: 10, fontWeight: 600 }}>
								Virashi PDF
								<span style={{ width: 14, height: 14, borderRadius: 4, border: "1.5px solid #16171A" }} />
							</div>
							<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, padding: 10 }}>
								{[0, 1, 2, 3].map((i) => (
									<div key={i} style={{ height: 92, borderRadius: 6, background: "#fff", padding: "10px 8px", boxShadow: "0 1px 2px rgba(22,23,26,.1)", outline: i === 1 ? "2px solid #9E4A24" : undefined }}>
										<i style={{ width: "70%", background: "#C9C5BB" }} /><i style={{ width: "90%" }} /><i style={{ width: "80%" }} /><i style={{ width: "55%" }} />
									</div>
								))}
							</div>
							<div style={{ position: "absolute", left: 10, right: 10, bottom: 12, display: "flex", justifyContent: "space-between", gap: 4 }}>
								<span className="pb" style={{ background: "#16171A", color: "#fff" }}>Merge</span><span className="pb">Sign</span><span className="pb">OCR</span>
							</div>
						</div>
						<div>
							<p style={{ margin: "0 0 10px", display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
								<strong style={{ fontSize: 18, fontWeight: 600 }}>Virashi PDF</strong><span className="soon">Coming soon</span>
							</p>
							<p style={{ margin: "0 0 14px", color: "#2E3036", fontSize: 15 }}>
								A PDF app that works offline: scan, read, edit, merge, compress, fill and sign, with OCR in English and Hindi. Files never leave the phone, and it asks for no storage permission.
							</p>
							<p className="mut" style={{ margin: 0, fontSize: 14 }}>
								I picked the PDF engine by benchmark on a real phone: qpdf and PDFium in C++ merged 400 pages in <strong style={{ color: "#16171A" }}>0.66 s</strong> against 8.3 s for the Java option.
							</p>
						</div>
					</article>
					<article className="card and">
						<div className="ph" aria-hidden="true" style={{ background: "#15161B" }}>
							<div style={{ height: 34, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 12px", fontSize: 10, fontWeight: 600, color: "#F3F1EC" }}>
								Level 12<span style={{ color: "#E0A07F" }}>1 answer</span>
							</div>
							<div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 4, padding: "16px 12px" }}>
								{GAME.split("").map((c, i) => (
									<span key={i} style={{ aspectRatio: 1, borderRadius: 4, background: c === "1" ? (i % 7 ? "#E0A07F" : "#F3F1EC") : "#2A2C34" }} />
								))}
							</div>
						</div>
						<div>
							<p style={{ margin: "0 0 10px", display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
								<strong style={{ fontSize: 18, fontWeight: 600 }}>Virashi Games</strong><span className="soon">Coming soon</span>
							</p>
							<p style={{ margin: "0 0 14px", color: "#2E3036", fontSize: 15 }}>
								Ten puzzle games in Kotlin and Jetpack Compose, drawn on a canvas I tuned on a budget phone until 95–98% of frames arrived on time.
							</p>
							<p className="mut" style={{ margin: 0, fontSize: 14 }}>
								Every level comes from a generator with a solver that proves it has exactly one answer. I started out making games in Unity; this is me coming back to them.
							</p>
						</div>
					</article>
				</div>
			</section>

			<section id="unity" className="sec" aria-labelledby="uh">
				<div className="hd">
					<div>
						<p className="mono eb ey">Building games with Unity · 2020</p>
						<h2 id="uh" className="dsp h2">Where it started</h2>
					</div>
					<p className="mut" style={{ margin: 0, maxWidth: "52ch" }}>
						Made before AI tools. Unity scenes, lighting and animation. Where I learned that a lot of small parts add up to something that feels right.
					</p>
				</div>
				<div className="vids">
					{VIDS.map((v) => (
						<a key={v.id} className="vc" href={`https://youtu.be/${v.id}`} target="_blank" rel="noopener noreferrer" aria-label={`${v.title}, Unity video on YouTube, opens in a new tab`}>
							<span style={{ position: "relative", display: "block" }}>
								{/* eslint-disable-next-line @next/next/no-img-element */}
								<img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" loading="lazy" />
								<span className="pl" aria-hidden="true" style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", width: 54, height: 54, borderRadius: "50%", background: "rgba(247,245,240,.92)", display: "grid", placeItems: "center" }}>
									<svg width="18" height="18" viewBox="0 0 18 18" fill="#16171A" aria-hidden="true"><path d="M5 3.5v11l9.5-5.5z" /></svg>
								</span>
							</span>
							<span style={{ display: "flex", justifyContent: "space-between", gap: 12, marginTop: 12 }}>
								<span style={{ fontWeight: 500 }}>{v.title}</span>
								<span className="mut" style={{ fontSize: 14 }}>YouTube ↗</span>
							</span>
						</a>
					))}
				</div>
			</section>

			<section id="career" className="sec" aria-labelledby="ch">
				<p className="mono eb ey">Career</p>
				<h2 id="ch" className="dsp h2">Six years, five stops</h2>
				<ol className="tl" style={{ listStyle: "none", padding: 0 }}>
					{JOBS.map((j) => (
						<li key={j.org} className={j.on ? "on" : undefined}>
							<span className="mono mut" style={{ display: "block", fontSize: 11, marginBottom: 8 }}>{j.when}</span>
							<strong style={{ display: "block", fontSize: 17, fontWeight: 600 }}>{j.org}</strong>
							{j.role && <span style={{ display: "block", color: "#9E4A24" }}>{j.role}</span>}
							<span className="mut" style={{ display: "block", marginTop: 8 }}>{j.line}</span>
						</li>
					))}
				</ol>
			</section>

			<section id="book" className="sec" aria-labelledby="bh">
				<p className="mono eb ey">Bookings</p>
				<h2 id="bh" className="dsp" style={{ margin: 0, fontSize: "clamp(1.8rem,3.4vw,2.6rem)", lineHeight: 1.1 }}>Book a call</h2>
				<p className="mut" style={{ margin: "14px 0 32px", maxWidth: "60ch", fontSize: "1.1rem" }}>
					This is how Saroh&apos;s booking page works: pick what, then when, then who. It books straight into my calendar through Saroh&apos;s public API.
				</p>
				{booking && booking.days.some((d) => d.starts.length > 0) ? (
					<BookingForm days={booking.days} timezone={booking.timezone} what={booking.what} />
				) : (
					<p className="card mut" style={{ maxWidth: 640 }}>
						No open times in the next two weeks. Email <a className="u" href={`mailto:${founder.email}`}>{founder.email}</a> and we&apos;ll find one.
					</p>
				)}
			</section>
		</main>
	);
}
