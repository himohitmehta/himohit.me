import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allPosts, getAnyPost } from "@/lib/posts";
import BookCta from "@/components/book-cta";
import "@/components/home/home.css";

// Every post is built once, at deploy; an unknown slug is a 404.
export const dynamicParams = false;
export const dynamic = "force-static";

export async function generateStaticParams() {
	return (await allPosts()).map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const post = await getAnyPost((await params).slug);
	if (!post) return {};
	return {
		title: post.title,
		description: post.excerpt ?? undefined,
		alternates: { canonical: `/writing/${post.slug}` },
		openGraph: {
			title: post.title,
			description: post.excerpt ?? undefined,
			url: `https://himohit.me/writing/${post.slug}`,
			type: "article",
			publishedTime: post.publishedAt,
			images: post.image ? [post.image] : ["/opengraph-image"],
		},
	};
}

export default async function PostPage({ params }: Props) {
	const post = await getAnyPost((await params).slug);
	if (!post) notFound();
	const others = (await allPosts()).filter((p) => p.slug !== post.slug).slice(0, 2);
	// ~220 words a minute; tags stripped first.
	const minutes = Math.max(1, Math.round(post.content.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length / 220));

	return (
		<main className="pg page">
			<script
				type="application/ld+json"
				// JSON.stringify can't close the script tag: "<" is escaped.
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						"@context": "https://schema.org",
						"@type": "BlogPosting",
						headline: post.title,
						description: post.excerpt ?? undefined,
						image: post.image ?? "https://himohit.me/opengraph-image",
						datePublished: post.publishedAt,
						url: `https://himohit.me/writing/${post.slug}`,
						mainEntityOfPage: `https://himohit.me/writing/${post.slug}`,
						author: { "@type": "Person", name: "Mohit Mehta", url: "https://himohit.me" },
					}).replace(/</g, "\\u003c"),
				}}
			/>
			<article className="mx-auto max-w-[68ch] pt-12">
				<Link href="/writing" className="u mb-8 inline-flex min-h-11 items-center text-[15px] text-ink">
					<span aria-hidden="true">←&nbsp;</span>All writing
				</Link>
				<p className="mono eb ey">
					<time dateTime={post.publishedAt}>
						{new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric" }).format(new Date(post.publishedAt))}
					</time>{" "}
					· {minutes} min read
				</p>
				<h1 className="dsp m-0 text-balance text-[clamp(2rem,4.4vw,3.25rem)] leading-[1.08]">{post.title}</h1>
				{/* The cover only repeats the title, so it has empty alt text. */}
				{post.image && <img src={post.image} alt="" className="mt-10 aspect-video w-full rounded-xl border border-line object-cover" />}
				{/* Saroh returns the post as sanitised HTML. */}
				<div
					className="prose-post mt-10 text-[17px] leading-[1.75] text-ink-dim"
					dangerouslySetInnerHTML={{ __html: post.content }}
				/>
			</article>
			<nav aria-labelledby="more-h" className="mx-auto mt-16 max-w-[68ch] border-t border-line pt-8">
				<h2 id="more-h" className="mono eb ey">Keep reading</h2>
				{others.length > 0 && (
					<ul className="m-0 grid list-none gap-5 p-0">
						{others.map((o) => (
							<li key={o.slug}>
								<Link href={`/writing/${o.slug}`} className="text-[1.15rem] font-semibold text-ink no-underline hover:underline hover:underline-offset-4">{o.title}</Link>
								{o.excerpt && <p className="mut m-0 mt-1">{o.excerpt}</p>}
							</li>
						))}
					</ul>
				)}
				<p className="mb-0 mt-6"><Link href="/writing" className="u text-ink"><span aria-hidden="true">← </span>All writing</Link></p>
			</nav>
			<BookCta />
		</main>
	);
}
