import Link from "next/link";
import type { Metadata } from "next";
import { listPosts } from "@/lib/saroh";
import "@/components/home/home.css";

export const metadata: Metadata = {
	title: "Writing",
	description:
		"What Mohit Mehta writes about building Saroh: the rules it keeps, what was measured, and what was removed.",
	alternates: { canonical: "/writing" },
	openGraph: {
		title: "Writing · Mohit Mehta",
		url: "https://himohit.me/writing",
		type: "website",
		images: ["/opengraph-image"],
	},
};

export const revalidate = 60;

const date = (iso: string) =>
	new Intl.DateTimeFormat("en-IN", {
		day: "numeric",
		month: "short",
		year: "numeric",
	}).format(new Date(iso));

/* The posts are written and published in my own Saroh business, and read
   here through its storefront API. */
export default async function WritingPage() {
	const posts = await listPosts();

	return (
		<main className="pg page">
			<header className="pt-[72px]">
				<p className="mono eb ey">Writing</p>
				<h1 className="dsp m-0 max-w-[18ch] text-balance text-[clamp(2.3rem,5vw,4rem)] leading-[1.04]">
					Notes from building Saroh.
				</h1>
				<p className="mt-[22px] max-w-[58ch] text-[1.2rem] leading-[1.55] text-ink-dim">
					The rules it keeps, what was measured, and what was removed. Posts are written in my own Saroh business and read here through its storefront API.
				</p>
			</header>

			<section aria-label="Posts" className="mt-12 border-b border-line">
				{posts.length === 0 && (
					<p className="m-0 border-t border-line py-7 text-ink-dim">
						Nothing published here yet. Older posts are on{" "}
						<a className="u text-ink" href="https://blogs.himohit.me">blogs.himohit.me</a>.
					</p>
				)}
				{posts.map((p) => (
					<article key={p.slug} className="grid items-baseline gap-x-8 gap-y-2 border-t border-line py-[26px] sm:grid-cols-[8rem_minmax(0,1fr)]">
						<time dateTime={p.publishedAt} className="mut">{date(p.publishedAt)}</time>
						<div>
							<h2 className="dsp mb-1.5 mt-0 text-[1.25rem] tracking-[-0.015em]">
								<Link href={`/writing/${p.slug}`} className="text-ink no-underline hover:underline hover:underline-offset-4">
									{p.title}
								</Link>
							</h2>
							{p.excerpt && <p className="mut m-0 max-w-[60ch]">{p.excerpt}</p>}
						</div>
					</article>
				))}
			</section>
			{posts.length > 0 && (
				<p className="mut mt-[18px] text-sm">
					Older posts are on <a className="u" href="https://blogs.himohit.me">blogs.himohit.me</a>.
				</p>
			)}
		</main>
	);
}
