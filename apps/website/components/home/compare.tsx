"use client";

import { useEffect, useRef, useState } from "react";
import { EASE, H, W, getSketch } from "./sketch";

type Mod = { id: string; img: string; alt: string; k?: number };

/* A pencil sketch over the shipped screen, split by a draggable divider. */
export default function Compare({
	mod,
	label,
	intro = false,
}: {
	mod: Mod;
	label: string;
	intro?: boolean;
}) {
	const stage = useRef<HTMLDivElement>(null);
	const [pos, setPos] = useState(intro ? 92 : 50);
	const [drag, setDrag] = useState(false);
	const [anim, setAnim] = useState(false);
	const sk = getSketch(mod);

	// The hero plays once: sketch sweeps away, then settles halfway.
	useEffect(() => {
		if (!intro) return;
		if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
			setPos(50);
			return;
		}
		const a = setTimeout(() => (setAnim(true), setPos(16)), 700);
		const b = setTimeout(() => setPos(58), 1900);
		return () => (clearTimeout(a), clearTimeout(b));
	}, [intro]);

	// A new module starts at the middle.
	useEffect(() => {
		if (!intro) setPos(50);
	}, [mod.id, intro]);

	const at = (x: number) => {
		const r = stage.current?.getBoundingClientRect();
		if (r) setPos(Math.max(0, Math.min(100, ((x - r.left) / r.width) * 100)));
	};
	const key = (e: React.KeyboardEvent) => {
		const step = e.shiftKey ? 20 : 5;
		const next =
			e.key === "ArrowLeft" || e.key === "ArrowDown" ? pos - step
			: e.key === "ArrowRight" || e.key === "ArrowUp" ? pos + step
			: e.key === "Home" ? 0
			: e.key === "End" ? 100
			: null;
		if (next === null) return;
		e.preventDefault();
		setAnim(false);
		setPos(Math.max(0, Math.min(100, next)));
	};

	const tr = anim && !drag ? `clip-path 1.1s ${EASE}, left 1.1s ${EASE}` : undefined;
	const now = Math.round(pos);

	return (
		<div
			ref={stage}
			className="stage"
			onPointerDown={(e) => {
				if (e.button !== 0) return;
				e.currentTarget.setPointerCapture(e.pointerId);
				setDrag(true);
				setAnim(false);
				at(e.clientX);
			}}
			onPointerMove={(e) => drag && at(e.clientX)}
			onPointerUp={() => setDrag(false)}
			onPointerCancel={() => setDrag(false)}
		>
			{/* eslint-disable-next-line @next/next/no-img-element */}
			<img className="shot" src={mod.img} alt={mod.alt} />
			<div
				className="paper"
				aria-hidden="true"
				style={{ clipPath: `inset(0 ${100 - pos}% 0 0)`, transition: tr }}
			>
				<svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMinYMin slice">
					<path className="h" d={sk.hatch} />
					<path className="s" d={sk.scr} />
					<path className="q" d={sk.p2} />
					<path className="p" d={sk.p1} />
					<path className="b" d={sk.blue} />
				</svg>
				{sk.labels.map((l: { t: string; style: string }, i: number) => (
					<span key={i} className="hand" style={css(l.style)}>
						{l.t}
					</span>
				))}
			</div>
			<span className="tag" aria-hidden="true" style={{ background: "#16171A", color: "#F7F5F0", left: 12, opacity: pos > 14 ? 1 : 0 }}>
				Sketch
			</span>
			<span className="tag" aria-hidden="true" style={{ background: "#fff", color: "#16171A", boxShadow: "0 0 0 1px #DDD9CF", right: 12, opacity: pos < 86 ? 1 : 0 }}>
				Shipped
			</span>
			<div style={{ position: "absolute", top: 0, bottom: 0, left: `${pos}%`, transition: tr }}>
				<div style={{ position: "absolute", left: -1, top: 0, bottom: 0, width: 2, background: "#16171A" }} />
				<button
					type="button"
					className="knob"
					role="slider"
					aria-label={`Split between pencil sketch and shipped ${label}`}
					aria-valuemin={0}
					aria-valuemax={100}
					aria-valuenow={now}
					aria-valuetext={`${now}% pencil sketch, ${100 - now}% shipped ${label}`}
					onKeyDown={key}
				>
					<svg width="22" height="14" viewBox="0 0 22 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
						<path d="M6 2L1 7l5 5M16 2l5 5-5 5" />
					</svg>
				</button>
			</div>
		</div>
	);
}

/* The sketch engine returns inline CSS strings; React wants an object. */
function css(s: string): React.CSSProperties {
	return Object.fromEntries(
		s.split(";").filter(Boolean).map((d) => {
			const [k, ...v] = d.split(":");
			return [k.trim().replace(/-([a-z])/g, (_, c) => c.toUpperCase()), v.join(":").trim()];
		}),
	);
}
