/*
  Server code only, run at build. The older tutorials are Markdown files in
  the blogs app (apps/blogs/pages). They're rendered here so /writing has
  every post in one place. Each file's front matter gives its title, date
  and summary.
*/
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { Marked } from "marked";
import { highlight } from "sugar-high";

const DIR = path.join(process.cwd(), "../blogs/pages");

export type BlogFile = {
	slug: string;
	title: string;
	excerpt: string | null;
	publishedAt: string;
	content: string;
};

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// sugar-high reads JavaScript-like code; anything else stays plain text.
const JS = new Set(["js", "jsx", "ts", "tsx", "json"]);

const marked = new Marked({
	gfm: true,
	renderer: {
		// Fences look like ```bash copy: the first word is the language.
		code({ text, lang }) {
			const l = (lang ?? "").split(/\s+/)[0];
			const html = JS.has(l) ? highlight(text) : escape(text);
			return `<pre${l ? ` data-lang="${escape(l)}"` : ""}><code>${html}</code></pre>\n`;
		},
		// Images in these posts are full-width screenshots below the fold.
		image({ href, text }) {
			return `<img src="${escape(href)}" alt="${escape(text)}" loading="lazy" decoding="async">`;
		},
	},
});

/* "key: value" lines between --- fences. Enough for these files; no nesting. */
function frontMatter(src: string) {
	const m = src.match(/^---\n([\s\S]*?)\n---\n?/);
	const data: Record<string, string> = {};
	for (const line of m?.[1].split("\n") ?? []) {
		const i = line.indexOf(":");
		if (i > 0) data[line.slice(0, i).trim()] = line.slice(i + 1).trim();
	}
	return { data, body: m ? src.slice(m[0].length) : src };
}

async function read(slug: string): Promise<BlogFile> {
	const { data, body } = frontMatter(await readFile(path.join(DIR, `${slug}.mdx`), "utf8"));
	if (!data.title || !data.date) throw new Error(`${slug}.mdx needs a title and a date in its front matter.`);
	return {
		slug,
		title: data.title,
		// Summaries mark package names as `code`; a summary is plain text.
		excerpt: data.description?.replace(/`/g, "") ?? null,
		publishedAt: data.date,
		content: await marked.parse(body),
	};
}

export async function listBlogFiles(): Promise<BlogFile[]> {
	const names = await readdir(DIR);
	const slugs = names.filter((n) => n.endsWith(".mdx") && n !== "index.mdx").map((n) => n.slice(0, -4));
	return Promise.all(slugs.map(read));
}
