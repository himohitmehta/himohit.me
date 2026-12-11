/*
  Every post on /writing, from both places they're written: Saroh (new
  posts) and the blogs app's Markdown files (older tutorials). Read at build.
*/
import { listBlogFiles } from "./blog-files";
import { getPost, listPosts } from "./saroh";

export type PostCard = {
	slug: string;
	title: string;
	excerpt: string | null;
	image: string | null;
	publishedAt: string;
};

export async function allPosts(): Promise<PostCard[]> {
	const [saroh, files] = await Promise.all([listPosts(), listBlogFiles()]);
	return [...saroh, ...files.map((f) => ({ ...f, image: null }))].sort((a, b) =>
		b.publishedAt.localeCompare(a.publishedAt),
	);
}

export async function getAnyPost(slug: string): Promise<(PostCard & { content: string }) | null> {
	const file = (await listBlogFiles()).find((f) => f.slug === slug);
	if (file) return { ...file, image: null };
	return getPost(slug);
}
