import { ImageResponse } from "next/og";

/*
  Social card for himohit.me, rendered at build time by next/og. Next.js
  picks this file up and writes the OpenGraph and Twitter image tags.

  It mirrors the home page: warm paper, Inter, one terracotta accent.
  Colours are hex because satori can't read CSS custom properties.
*/

export const alt =
	"Mohit Mehta, Lead Engineer at Saroh: I take a feature from the first sketch to production.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PAPER = "#F7F5F0";
const INK = "#16171A";
const INK_DIM = "#3B3D43";
const INK_FAINT = "#5A5D65";
const LINE = "#E3DFD5";
const ACCENT = "#9E4A24";

/*
  satori needs a real font file; it cannot use next/font. Google serves
  TrueType instead of woff2 to a user agent that predates woff2, which is
  the only reliable way to get a .ttf out of it. If the fetch fails the
  card still renders in the default sans: a plainer card beats a failed
  build, so this never throws.
*/
async function loadInter(weight: 400 | 600) {
	try {
		const css = await fetch(
			`https://fonts.googleapis.com/css2?family=Inter:wght@${weight}`,
			{ headers: { "User-Agent": "Mozilla/5.0 (Windows NT 6.1)" } },
		).then((r) => r.text());

		const url = css.match(/src: url\((.+?)\) format\('truetype'\)/)?.[1];
		if (!url) return null;

		return await fetch(url).then((r) => r.arrayBuffer());
	} catch {
		return null;
	}
}

export default async function OpengraphImage() {
	const [regular, semibold] = await Promise.all([loadInter(400), loadInter(600)]);

	const fonts = [
		regular && { name: "Inter", data: regular, weight: 400 as const, style: "normal" as const },
		semibold && { name: "Inter", data: semibold, weight: 600 as const, style: "normal" as const },
	].filter(Boolean) as { name: string; data: ArrayBuffer; weight: 400 | 600; style: "normal" }[];

	return new ImageResponse(
		(
			<div
				style={{
					height: "100%",
					width: "100%",
					display: "flex",
					flexDirection: "column",
					justifyContent: "space-between",
					backgroundColor: PAPER,
					padding: "60px 72px",
					fontFamily: fonts.length ? "Inter" : undefined,
				}}
			>
				<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 24 }}>
					<div style={{ display: "flex", alignItems: "center", color: INK, fontWeight: 600 }}>
						<div
							style={{
								display: "flex",
								alignItems: "center",
								justifyContent: "center",
								width: 40,
								height: 40,
								borderRadius: 10,
								backgroundColor: INK,
								color: PAPER,
								marginRight: 14,
							}}
						>
							M
						</div>
						Mohit Mehta
					</div>
					<div style={{ display: "flex", color: ACCENT, fontWeight: 600, fontSize: 20, letterSpacing: "0.08em" }}>
						LEAD ENGINEER, SAROH
					</div>
				</div>

				<div style={{ display: "flex", flexDirection: "column" }}>
					<div
						style={{
							display: "flex",
							color: INK,
							fontSize: 72,
							fontWeight: 600,
							lineHeight: 1.04,
							letterSpacing: "-0.035em",
							maxWidth: 900,
						}}
					>
						I take a feature from the first sketch to production.
					</div>
					<div style={{ display: "flex", marginTop: 28, color: INK_DIM, fontSize: 28, lineHeight: 1.45, maxWidth: 900 }}>
						Six years of React, Next.js and TypeScript. Open to senior frontend and full-stack roles, remote.
					</div>
				</div>

				<div
					style={{
						display: "flex",
						justifyContent: "space-between",
						borderTop: `2px solid ${LINE}`,
						paddingTop: 22,
						fontSize: 22,
						color: INK_FAINT,
					}}
				>
					<div style={{ display: "flex" }}>Saroh · India and Global editions</div>
					<div style={{ display: "flex", color: ACCENT, fontWeight: 600 }}>himohit.me</div>
				</div>
			</div>
		),
		{ ...size, fonts: fonts.length ? fonts : undefined },
	);
}
