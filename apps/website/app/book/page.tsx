import type { Metadata } from "next";
import { founder } from "@/lib/data/journey";
import { getDays, getSessionService } from "@/lib/saroh";
import BookingForm from "./booking-form";

export const metadata: Metadata = {
	title: "Book a session",
	description:
		"Book a call with Mohit Mehta about frontend work, a product you're building, or Saroh.",
	alternates: { canonical: "/book" },
	openGraph: {
		title: "Book a session · Mohit Mehta",
		url: "https://himohit.me/book",
		type: "website",
		images: ["/opengraph-image"],
	},
};

// Open slots must be live: a taken slot should vanish at once.
export const dynamic = "force-dynamic";

/* The diary is my own Saroh business: this page is the storefront API
   reading its open times, and the booking goes in with the secret key. */
export default async function BookPage() {
	const service = await getSessionService();
	const diary = service ? await getDays(service.id) : null;
	const days =
		diary?.days.filter((d) => d.open && d.starts.length > 0) ?? [];

	return (
		<main className="page pb-20 pt-16 lg:pt-20">
			<div className="max-w-3xl">
				<h1 className="text-[clamp(1.4rem,3.4vw,2.1rem)] font-bold leading-[1.34] tracking-[-0.02em] text-ink">
					Book a{" "}
					<span className="bg-amber px-2 text-[hsl(var(--fg))]">
						session
					</span>{" "}
					with me.
				</h1>
				<p className="mt-7 max-w-xl text-[13px] leading-[1.85] text-ink-dim">
					{service?.description ??
						"Talk through frontend work, a product you're building, or Saroh."}{" "}
					{service && `${service.durationMinutes} minutes.`} Pick a
					time and leave your email. The booking goes straight into
					Saroh, the product I build, through its public API.
				</p>
			</div>

			{service && diary && days.length > 0 ? (
				<BookingForm days={days} timezone={diary.timezone} />
			) : (
				<p className="mt-14 border-y border-line-strong py-4 text-[13px] text-ink-dim">
					No open times in the next two weeks. Email{" "}
					<a
						href={`mailto:${founder.email}`}
						className="text-ink underline decoration-line-strong underline-offset-4 hover:text-amber-deep"
					>
						{founder.email}
					</a>{" "}
					and we’ll find one.
				</p>
			)}
		</main>
	);
}
