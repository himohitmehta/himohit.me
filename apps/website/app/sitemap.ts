import type { MetadataRoute } from "next";
import { listPosts } from "@/lib/saroh";

const BASE = "https://himohit.me";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const routes = [
		{ path: "", priority: 1, changeFrequency: "monthly" as const },
		{ path: "/work", priority: 0.8, changeFrequency: "monthly" as const },
		{ path: "/work/saroh", priority: 0.8, changeFrequency: "monthly" as const },
		{ path: "/about", priority: 0.7, changeFrequency: "yearly" as const },
		{ path: "/writing", priority: 0.7, changeFrequency: "weekly" as const },
		{ path: "/book", priority: 0.6, changeFrequency: "monthly" as const },
	];

	// A Saroh outage shouldn't take the sitemap down with it: list the pages without posts.
	const posts = await listPosts().catch(() => []);

	return [
		...routes.map((r) => ({
			url: `${BASE}${r.path}`,
			lastModified: new Date(),
			changeFrequency: r.changeFrequency,
			priority: r.priority,
		})),
		...posts.map((p) => ({
			url: `${BASE}/writing/${p.slug}`,
			lastModified: new Date(p.publishedAt),
			changeFrequency: "yearly" as const,
			priority: 0.6,
		})),
	];
}
