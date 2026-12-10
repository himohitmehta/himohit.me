import type { Metadata } from "next";
import { founder } from "@/lib/data/journey";
import { getDays, getSessionService } from "@/lib/saroh";
import BookingForm from "./booking-form";
import "@/components/home/home.css";

export const metadata: Metadata = {
	title: "Book a call",
	description: "Book a call with Mohit Mehta about a role, frontend work, a product you're building, or Saroh.",
	alternates: { canonical: "/book" },
	openGraph: {
		title: "Book a call · Mohit Mehta",
		url: "https://himohit.me/book",
		type: "website",
		images: ["/opengraph-image"],
	},
};

// Open slots must be live: a taken slot should vanish at once.
export const dynamic = "force-dynamic";

const NOTES = [
	{ title: "Can't find a time?", body: <>Email <a className="u" href={`mailto:${founder.email}`}>{founder.email}</a> and we&apos;ll find one.</> },
	{ title: "Hiring?", body: <>I&apos;m open to senior frontend and full-stack roles, remote or hybrid.</> },
	{ title: "How this page works", body: <>It reads open times from my own Saroh business and books through its public API.</> },
];

/* The diary is my own Saroh business: this page is the storefront API
   reading its open times, and the booking goes in with the secret key. */
export default async function BookPage() {
	const service = await getSessionService();
	const diary = service ? await getDays(service.id) : null;
	const days = diary?.days.filter((d) => d.open && d.starts.length > 0) ?? [];

	return (
		<main className="pg page">
			<header className="pt-[72px]">
				<p className="mono eb ey">Book a call</p>
				<h1 className="dsp m-0 text-[clamp(2.3rem,5vw,4rem)] leading-[1.04]">Talk to me.</h1>
				<p className="mt-[22px] max-w-[58ch] text-[1.2rem] leading-[1.55] text-ink-dim">
					About a role, a product you&apos;re building, or any part of Saroh.{" "}
					{service && `${service.durationMinutes} minutes. `}Pick a time and it goes straight into my calendar through Saroh&apos;s public API.
				</p>
			</header>

			{service && diary && days.length > 0 ? (
				<BookingForm days={days} timezone={diary.timezone} what={`${service.name} · ${service.durationMinutes} min`} />
			) : (
				<p className="card mt-12 max-w-[640px] text-ink-dim">
					No open times in the next two weeks. Email{" "}
					<a className="u text-ink" href={`mailto:${founder.email}`}>{founder.email}</a> and we&apos;ll find one.
				</p>
			)}

			<section aria-labelledby="b-notes" className="mt-[72px] grid gap-x-16 gap-y-3.5 border-t border-line py-11 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]">
				<h2 id="b-notes" className="dsp m-0 text-2xl leading-tight">Before we talk</h2>
				<div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-3.5">
					{NOTES.map((n) => (
						<div key={n.title} className="card" style={{ padding: 22 }}>
							<h3 className="mb-1.5 mt-0 text-[1.05rem] font-semibold">{n.title}</h3>
							<p className="mut m-0">{n.body}</p>
						</div>
					))}
				</div>
			</section>
		</main>
	);
}
