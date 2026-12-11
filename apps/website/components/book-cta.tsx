import Link from "next/link";

/* The dark "book a call" panel that closes the inner pages. */
export default function BookCta() {
	return (
		<section className="sec" aria-labelledby="cta-h">
			<div className="flex flex-wrap items-center justify-between gap-6 rounded-[20px] bg-[#1C1B1A] p-10 text-[#F3F1EC]">
				<h2 id="cta-h" className="dsp m-0 max-w-[22ch] text-[clamp(1.6rem,3vw,2.2rem)] leading-[1.15]">
					Want the reasons behind any of this? Ask me on a call.
				</h2>
				<Link className="btn" href="/book" style={{ background: "#F3F1EC", borderColor: "#F3F1EC", color: "#16171A" }}>
					Book a call
				</Link>
			</div>
		</section>
	);
}
