import Link from "next/link";
import type { Metadata } from "next";
import { listPosts } from "@/lib/saroh";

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
		<main className="page pb-20 pt-16 lg:pt-20">
			<h1 className="max-w-3xl text-[clamp(1.4rem,3.4vw,2.1rem)] font-bold leading-[1.34] tracking-[-0.02em] text-ink">
				Notes from building{" "}
				<span className="bg-amber px-2 text-[hsl(var(--fg))]">Saroh</span>.
			</h1>

			<div className="mt-14 flex flex-col text-[13px]">
				<div className="row border-t-line-strong text-ink-faint">
					<span>when</span>
					<span>what</span>
				</div>
				{posts.length === 0 && (
					<div className="row">
						<span />
						<span className="text-ink-dim">
							Nothing published here yet. Older posts are on{" "}
							<a
								href="https://blogs.himohit.me"
								className="text-ink underline decoration-line-strong underline-offset-4 hover:text-amber-deep"
							>
								blogs.himohit.me
							</a>
							.
						</span>
					</div>
				)}
				{posts.map((p) => (
					<div key={p.slug} className="row">
						<span className="text-ink-faint">{date(p.publishedAt)}</span>
						<span className="flex flex-col gap-1.5">
							<Link
								href={`/writing/${p.slug}`}
								className="tap w-fit font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-amber-deep"
							>
								{p.title}
							</Link>
							{p.excerpt && (
								<span className="leading-[1.75] text-ink-dim">
									{p.excerpt}
								</span>
							)}
						</span>
					</div>
				))}
				<div className="border-t border-line-strong" />
			</div>
		</main>
	);
}
