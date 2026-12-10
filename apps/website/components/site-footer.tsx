import { founder } from "@/lib/data/journey";

const LINK =
	"inline-flex min-h-11 items-center text-[15px] text-ink-dim underline underline-offset-4 transition-colors hover:text-ink";

/* One footer for every page. */
export default function SiteFooter() {
	return (
		<footer className="page">
			<div className="mt-28 flex flex-wrap justify-between gap-5 border-t border-line-strong pb-12 pt-10">
				<div>
					<p className="mb-1.5 text-2xl font-semibold tracking-[-0.035em] text-ink">
						Mohit Mehta
					</p>
					<p className="text-sm text-ink-faint">
						Lead Engineer, Saroh · Gurugram · Remote
					</p>
				</div>
				<div className="flex flex-wrap items-center gap-x-[22px] gap-y-1">
					<a href={`mailto:${founder.email}`} className={LINK}>
						Email me
					</a>
					<a href={founder.links.linkedin} target="_blank" rel="noopener noreferrer" className={LINK}>
						LinkedIn
					</a>
					<a href={founder.links.github} target="_blank" rel="noopener noreferrer" className={LINK}>
						GitHub
					</a>
					<a href="https://saroh.in" target="_blank" rel="noopener noreferrer" className={LINK}>
						saroh.in
					</a>
				</div>
			</div>
		</footer>
	);
}
