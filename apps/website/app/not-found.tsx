import Link from "next/link";
import type { Metadata } from "next";
import "@/components/home/home.css";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
	return (
		<main className="pg page">
			<div className="max-w-[60ch] pt-[72px] pb-24">
				<p className="mono eb ey">404</p>
				<h1 className="dsp m-0 text-[clamp(2rem,4.4vw,3rem)] leading-[1.08]">There&apos;s no page here.</h1>
				<p className="mt-5 text-[1.15rem] leading-[1.55] text-ink-dim">It may have moved. These are where things live now:</p>
				<p className="mt-6 flex flex-wrap gap-5">
					<Link href="/" className="u text-ink">Home</Link>
					<Link href="/work" className="u text-ink">Work</Link>
					<Link href="/writing" className="u text-ink">Writing</Link>
					<Link href="/book" className="u text-ink">Book a call</Link>
				</p>
			</div>
		</main>
	);
}
