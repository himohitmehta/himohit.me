const fs = require("node:fs");
const path = require("node:path");

const withNextra = require("nextra")({
	theme: "nextra-theme-blog",
	themeConfig: "./theme.config.jsx",
});

/*
  The posts moved to himohit.me/writing, which renders these same Markdown
  files. Every post here sends readers (and search engines) to its new
  address for good; anything else goes to the list. The files stay: they're
  the source himohit.me builds from.
*/
const SITE = "https://himohit.me/writing";
const slugs = fs
	.readdirSync(path.join(__dirname, "pages"))
	.filter((f) => f.endsWith(".mdx") && f !== "index.mdx")
	.map((f) => f.slice(0, -4));

module.exports = withNextra({
	async redirects() {
		return [
			...slugs.map((slug) => ({ source: `/${slug}`, destination: `${SITE}/${slug}`, permanent: true })),
			{ source: "/:path*", destination: SITE, permanent: true },
		];
	},
});
