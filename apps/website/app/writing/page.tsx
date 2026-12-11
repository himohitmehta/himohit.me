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
/* Older posts live in the blogs app (apps/blogs) at blogs.himohit.me. */
const BLOG = [
	{
		slug: "migrating-from-nextjs-to-turbo-repo",
		title: "Converting a NextJS app to mono-repo using turbo-repo",
		excerpt: "Step by step guide to convert a NextJS app to a mono-repo using turbo-repo.",
		publishedAt: "2024-02-13",
	},
	{
		slug: "building-a-calendar-app",
		title: "Building a calendar app with Nextjs, mongodb, react-big-calendar and redux.",
		excerpt: "In this tutorial, we will be building a calendar app with Next.js, react-big-calendar, Material UI, Redux, and MongoDB.",
		publishedAt: "2023-06-24",
	},
];

export default async function WritingPage() {
	const posts = [
		// If Saroh is down, still show the older posts rather than an error page.
		...(await listPosts().catch(() => [])).map((p) => ({ ...p, href: `/writing/${p.slug}`, external: false })),
		...BLOG.map((p) => ({ ...p, href: `https://blogs.himohit.me/${p.slug}`, external: true })),
	].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

	return (
		<main className="pg page">
			<header className="pt-[72px]">
				<p className="mono eb ey">Writing</p>
				<h1 className="dsp m-0 max-w-[18ch] text-balance text-[clamp(2.3rem,5vw,4rem)] leading-[1.04]">
					Notes from what I build.
				</h1>
				<p className="mt-[22px] max-w-[58ch] text-[1.2rem] leading-[1.55] text-ink-dim">
					New posts are written in my own Saroh business and read here through its storefront API. Older tutorials live on blogs.himohit.me.
				</p>
			</header>

			<section aria-label="Posts" className="mt-12 border-b border-line">
				{posts.map((p) => (
					<article key={p.slug} className="grid items-baseline gap-x-8 gap-y-2 border-t border-line py-[26px] sm:grid-cols-[8rem_minmax(0,1fr)_auto]">
						<time dateTime={p.publishedAt} className="mut">{date(p.publishedAt)}</time>
						<div>
							<h2 className="dsp mb-1.5 mt-0 text-[1.25rem] tracking-[-0.015em]">
								<Link href={p.href} className="text-ink no-underline hover:underline hover:underline-offset-4">
									{p.title}
								</Link>
							</h2>
							{p.excerpt && <p className="mut m-0 max-w-[60ch]">{p.excerpt}</p>}
							{p.external && <p className="mut mb-0 mt-1.5 text-[13px]">On blogs.himohit.me ↗</p>}
						</div>
						{"image" in p && p.image ? (
							<Link href={p.href} tabIndex={-1} aria-hidden="true" className="hidden self-center sm:block">
								<img src={p.image} alt="" className="aspect-video w-40 rounded-lg border border-line object-cover transition-opacity hover:opacity-85" />
							</Link>
						) : <span className="hidden sm:block" />}
					</article>
				))}
			</section>
		</main>
	);
}
