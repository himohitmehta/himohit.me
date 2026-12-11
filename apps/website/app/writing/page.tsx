import Link from "next/link";
import type { Metadata } from "next";
import { allPosts } from "@/lib/posts";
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

// Built once, at deploy; see lib/posts.
export const dynamic = "force-static";

const date = (iso: string) =>
	new Intl.DateTimeFormat("en-IN", {
		day: "numeric",
		month: "short",
		year: "numeric",
	}).format(new Date(iso));

export default async function WritingPage() {
	const posts = (await allPosts()).map((p) => ({ ...p, href: `/writing/${p.slug}` }));

	return (
		<main className="pg page">
			<header className="pt-[72px]">
				<p className="mono eb ey">Writing</p>
				<h1 className="dsp m-0 max-w-[18ch] text-balance text-[clamp(2.3rem,5vw,4rem)] leading-[1.04]">
					Notes from what I build.
				</h1>
				<p className="mt-[22px] max-w-[58ch] text-[1.2rem] leading-[1.55] text-ink-dim">
					New posts are written in my own Saroh business and read here through its storefront API.
				</p>
			</header>

			{/* Each row is one link: the title's link is stretched over the row, so the
			    date, summary and cover all open the post. */}
			<section aria-label="Posts" className="mt-12 border-b border-line">
				{posts.map((p) => (
					<article
						key={p.slug}
						className="group relative isolate grid items-baseline gap-x-8 gap-y-2 border-t border-line py-[26px] transition-colors before:absolute before:inset-y-0 before:-inset-x-4 before:-z-10 before:rounded-xl before:transition-colors hover:border-transparent hover:before:bg-[#EFECE4] has-[a:focus-visible]:before:outline has-[a:focus-visible]:before:outline-2 has-[a:focus-visible]:before:outline-[#2F55D4] sm:grid-cols-[8rem_minmax(0,1fr)_auto] [article:hover+&]:border-transparent"
					>
						<time dateTime={p.publishedAt} className="mut">{date(p.publishedAt)}</time>
						<div>
							<h2 className="dsp mb-1.5 mt-0 text-[1.25rem] tracking-[-0.015em]">
								<Link href={p.href} className="text-ink no-underline outline-none after:absolute after:inset-y-0 after:-inset-x-4">
									{p.title}
								</Link>
							</h2>
							{p.excerpt && <p className="mut m-0 max-w-[60ch]">{p.excerpt}</p>}
						</div>
						{p.image ? (
							<img src={p.image} alt="" className="hidden aspect-video w-40 self-center rounded-lg border border-line object-cover sm:block" />
						) : <span className="hidden sm:block" />}
					</article>
				))}
			</section>
		</main>
	);
}
