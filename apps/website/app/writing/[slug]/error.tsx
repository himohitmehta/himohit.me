"use client";

import Link from "next/link";
import "@/components/home/home.css";

/* Saroh didn't answer: say so and offer a way on, instead of a blank error. */
export default function PostError({ reset }: { reset: () => void }) {
	return (
		<main className="pg page">
			<div className="max-w-[60ch] pt-[72px]">
				<p className="mono eb ey">Writing</p>
				<h1 className="dsp m-0 text-[clamp(2rem,4.4vw,3rem)] leading-[1.08]">This post didn&apos;t load.</h1>
				<p className="mt-5 text-[1.15rem] leading-[1.55] text-ink-dim">The posts come from Saroh, and it didn&apos;t answer just now.</p>
				<p className="mt-6 flex flex-wrap gap-5">
					<button type="button" onClick={reset} className="u text-ink">Try again</button>
					<Link href="/writing" className="u text-ink">All writing</Link>
				</p>
			</div>
		</main>
	);
}
