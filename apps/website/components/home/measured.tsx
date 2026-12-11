"use client";

import { useEffect, useRef, useState } from "react";
import { EASE } from "./sketch";

const ROWS = [
	{ label: "API calls to add a customer note", from: "57", to: "7", pct: (7 / 57) * 100 },
	{ label: "API calls to record a payment", from: "51", to: "7", pct: (7 / 51) * 100 },
	{ label: "Search", from: "31.4 ms", to: "0.12 ms", pct: (0.12 / 31.4) * 100 },
];

/* Bars shrink from "before" to "after" when the section scrolls into view. */
export default function Measured() {
	const ref = useRef<HTMLElement>(null);
	const [on, setOn] = useState(false);

	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const io = new IntersectionObserver(
			([e]) => e.isIntersecting && (setOn(true), io.disconnect()),
			{ threshold: 0.35 },
		);
		io.observe(el);
		return () => io.disconnect();
	}, []);

	return (
		<section id="measured" ref={ref} className="sec" aria-labelledby="mh">
			<div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", flexWrap: "wrap", gap: 16 }}>
				<div>
					<p className="mono eb ey">Receipts</p>
					<h2 id="mh" className="dsp h2">Measured</h2>
				</div>
				<button type="button" className="btn" onClick={() => (setOn(false), setTimeout(() => setOn(true), 80))}>
					<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
						<path d="M2.5 8a5.5 5.5 0 1 0 1.6-3.9M2.5 2.5v3h3" />
					</svg>
					Replay
				</button>
			</div>
			<div style={{ marginTop: 36, borderBottom: "1px solid #E3DFD5" }}>
				{ROWS.map((r, i) => (
					<div key={r.label} className="mrow">
						<span style={{ fontWeight: 500 }}>{r.label}</span>
						<div style={{ display: "grid", gap: 8 }} aria-hidden="true">
							<div className="bar" style={{ background: "#D9D5CB", width: "100%" }} />
							<div
								className="bar"
								style={{
									background: "#9E4A24",
									width: on ? `${Math.max(1, r.pct).toFixed(2)}%` : "100%",
									transition: on ? `width 1.4s ${EASE} ${i * 0.15}s` : "none",
								}}
							/>
						</div>
						<span style={{ display: "flex", alignItems: "baseline", gap: 10, justifyContent: "flex-end", whiteSpace: "nowrap" }}>
							<span className="mut" style={{ textDecoration: "line-through", textDecorationThickness: 1 }}>{r.from}</span>
							<span className="dsp" style={{ fontSize: "1.75rem", color: "#9E4A24" }}>{r.to}</span>
						</span>
					</div>
				))}
			</div>
			<p className="mut" style={{ margin: "18px 0 0", maxWidth: "70ch", fontSize: 15 }}>
				Grey is before, terracotta is after. From moving the app&apos;s data fetching to React Query. A debounce I&apos;d added turned out to cost 116 ms.
			</p>
		</section>
	);
}
