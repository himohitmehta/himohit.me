import type { MetadataRoute } from "next";

const BASE = "https://himohit.me";

export default function sitemap(): MetadataRoute.Sitemap {
	const routes = [
		{ path: "", priority: 1, changeFrequency: "monthly" as const },
		{ path: "/work", priority: 0.8, changeFrequency: "monthly" as const },
		{ path: "/work/saroh", priority: 0.8, changeFrequency: "monthly" as const },
		{ path: "/about", priority: 0.7, changeFrequency: "yearly" as const },
		{ path: "/writing", priority: 0.7, changeFrequency: "weekly" as const },
		{ path: "/book", priority: 0.6, changeFrequency: "monthly" as const },
	];

	return routes.map((r) => ({
		url: `${BASE}${r.path}`,
		lastModified: new Date(),
		changeFrequency: r.changeFrequency,
		priority: r.priority,
	}));
}
