import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPost } from "@/lib/saroh";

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
		<main className="page pb-20 pt-16 lg:pt-20">
			<article className="max-w-2xl">
				<p className="text-xs text-ink-faint">
					<Link href="/writing" className="tap hover:text-amber-deep">
						writing
					</Link>{" "}
					·{" "}
					{new Intl.DateTimeFormat("en-IN", {
						day: "numeric",
						month: "long",
						year: "numeric",
					}).format(new Date(post.publishedAt))}
				</p>
				<h1 className="mt-4 text-[clamp(1.4rem,3.4vw,2.1rem)] font-bold leading-[1.3] tracking-[-0.02em] text-ink">
					{post.title}
				</h1>
				{/* Saroh returns the post as sanitised HTML. */}
				<div
					className="prose-post mt-10 text-[14px] leading-[1.85] text-ink-dim"
					dangerouslySetInnerHTML={{ __html: post.content }}
				/>
			</article>
		</main>
	);
}
