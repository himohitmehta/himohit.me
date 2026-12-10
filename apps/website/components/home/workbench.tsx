"use client";

import { useState } from "react";
import Compare from "./compare";
import { MODS } from "./sketch";

type Mod = {
	id: string;
	name: string;
	sub: string;
	url: string;
	img: string;
	alt: string;
	phone?: string;
	phoneAlt?: string;
	k?: number;
	pts: string[];
};

/* Seven parts of Saroh: pick one, compare its sketch with what shipped. */
export default function Workbench() {
	const [i, setI] = useState(0);
	const [phone, setPhone] = useState(false);
	const m = (MODS as Mod[])[i];
	const showPhone = phone && !!m.phone;

	return (
		<div className="wb">
			<ul className="rail" aria-label="Saroh modules">
				{(MODS as Mod[]).map((x, n) => (
					<li key={x.id}>
						<button
							type="button"
							className="ri"
							aria-pressed={n === i}
							onClick={() => (setI(n), setPhone(false))}
						>
							<span className="rn">0{n + 1}</span>
							<span>
								<span className="rt">{x.name}</span>
								<span className="rs">{x.sub}</span>
							</span>
						</button>
					</li>
				))}
			</ul>

			<div>
				<div className="frame">
					<div className="chrome">
						<span className="dots" aria-hidden="true"><i /><i /><i /></span>
						<span className="url">{m.url}</span>
						<span className="mono" style={{ fontSize: 11 }}>demo data</span>
					</div>
					{showPhone ? (
						<div className="phs">
							<div className="phf">
								{/* eslint-disable-next-line @next/next/no-img-element */}
								<img src={m.phone} alt={m.phoneAlt} loading="lazy" />
							</div>
						</div>
					) : (
						<Compare mod={m} label={m.name} />
					)}
				</div>

				<div className="note">
					<div>
						<p style={{ margin: "0 0 14px", display: "flex", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
							<span className="dsp" style={{ fontSize: "1.6rem", lineHeight: 1.1 }} aria-live="polite">{m.name}</span>
							<span className="mono mut">What I built</span>
						</p>
						<ul>
							{m.pts.map((t) => <li key={t}>{t}</li>)}
						</ul>
					</div>
					{m.phone && (
						<div className="seg" role="group" aria-label="Screen size" style={{ alignSelf: "start" }}>
							<button type="button" aria-pressed={!showPhone} onClick={() => setPhone(false)}>Desktop</button>
							<button type="button" aria-pressed={showPhone} onClick={() => setPhone(true)}>Phone</button>
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
