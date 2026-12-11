import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPost } from "@/lib/saroh";
import "@/components/home/home.css";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const post = await getPost((await params).slug);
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
	const post = await getPost((await params).slug);
	if (!post) notFound();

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
			<article className="max-w-[68ch] pt-[72px]">
				<p className="mono eb ey">
					<Link href="/writing" className="no-underline">Writing</Link> ·{" "}
					<time dateTime={post.publishedAt}>
						{new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric" }).format(new Date(post.publishedAt))}
					</time>
				</p>
				<h1 className="dsp m-0 text-balance text-[clamp(2rem,4.4vw,3.25rem)] leading-[1.08]">{post.title}</h1>
				{post.excerpt && <p className="mt-5 text-[1.2rem] leading-[1.55] text-ink-dim">{post.excerpt}</p>}
				{/* The cover only repeats the title, so it has empty alt text. */}
				{post.image && <img src={post.image} alt="" className="mt-10 aspect-video w-full rounded-xl border border-line object-cover" />}
				{/* Saroh returns the post as sanitised HTML. */}
				<div
					className="prose-post mt-10 text-[17px] leading-[1.75] text-ink-dim"
					dangerouslySetInnerHTML={{ __html: post.content }}
				/>
				<p className="mt-14 border-t border-line pt-6">
					<Link href="/writing" className="u text-ink">← All writing</Link>
				</p>
			</article>
		</main>
	);
}
