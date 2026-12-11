"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
	{ href: "/work", label: "Work" },
	{ href: "/about", label: "About" },
	{ href: "/writing", label: "Writing" },
];

/* In the page flow, not fixed: it scrolls away and never covers the work. */
export default function SiteHeader() {
	const pathname = usePathname();
	const on = (href: string) =>
		pathname === href || pathname.startsWith(`${href}/`);

	return (
		<header className="page">
			<nav
				aria-label="Primary"
				className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-line py-[18px]"
			>
				<Link
					href="/"
					className="inline-flex min-h-11 items-center gap-2.5 font-semibold text-ink"
				>
					<span
						aria-hidden="true"
						className="grid size-7 place-items-center rounded-lg bg-ink text-[15px] text-bg"
					>
						M
					</span>
					Mohit Mehta
				</Link>
				<div className="flex flex-wrap items-center gap-x-[22px]">
					{LINKS.map((l) => (
						<Link
							key={l.href}
							href={l.href}
							aria-current={on(l.href) ? "page" : undefined}
							className="inline-flex min-h-11 items-center text-[15px] text-ink-dim transition-colors hover:text-ink aria-[current=page]:font-semibold aria-[current=page]:text-ink aria-[current=page]:underline aria-[current=page]:decoration-amber-deep aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-[6px]"
						>
							{l.label}
						</Link>
					))}
					<Link
						href="/book"
						aria-current={on("/book") ? "page" : undefined}
						className="inline-flex min-h-11 items-center rounded-[10px] bg-ink px-4 text-sm font-medium text-bg transition-colors hover:bg-ink-dim"
					>
						Book a call
					</Link>
				</div>
			</nav>
		</header>
	);
}
