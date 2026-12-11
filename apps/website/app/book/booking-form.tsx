"use client";

import { useEffect, useRef, useState } from "react";
import type { Day } from "@/lib/saroh";
import { bookSession } from "./actions";

const fmt = (tz: string, o: Intl.DateTimeFormatOptions) =>
	new Intl.DateTimeFormat("en-IN", { timeZone: tz, ...o });
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function BookingForm({
	days,
	timezone,
	what,
}: {
	days: Day[];
	timezone: string;
	what: string;
}) {
	const [day, setDay] = useState<string | null>(null);
	const [slot, setSlot] = useState<string | null>(null);
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [status, setStatus] = useState<
		| { kind: "idle" | "sending" }
		| { kind: "error"; message: string }
		| { kind: "done"; when: string }
	>({ kind: "idle" });
	const [attempt] = useState(() => crypto.randomUUID());

	const wd = fmt(timezone, { weekday: "short" });
	const dm = fmt(timezone, { day: "numeric", month: "short" });
	const time = fmt(timezone, { hour: "numeric", minute: "2-digit" });
	const full = fmt(timezone, { weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit", timeZoneName: "short" });
	const long = fmt(timezone, { weekday: "long", day: "numeric", month: "long" });
	const tzName = fmt(timezone, { timeZoneName: "long" }).formatToParts(new Date()).find((p) => p.type === "timeZoneName")?.value ?? timezone;
	const starts = days.find((d) => d.date === day)?.starts ?? [];
	const focusDays = useFocusOn(day === null ? "days" : null);
	const focusDay = useFocusOn(day && !slot ? day : null);
	const focusTime = useFocusOn(slot);

	const ready = !!slot && !!name.trim() && EMAIL.test(email.trim());
	const need = !day ? "Pick a day." : !slot ? "Pick a time." : !name.trim() ? "Add your name." : !ready ? "Add a valid email." : "Ready to book.";
	const first = starts[0] ? new Date(starts[0].startAt) : null;
	const when = slot ? full.format(new Date(slot)) : first ? `${wd.format(first)} ${dm.format(first)}` : "—";
	const who = name.trim() ? `${name.trim()}${email.trim() ? ` · ${email.trim()}` : ""}` : "—";

	async function submit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		if (!ready || !slot) return;
		setStatus({ kind: "sending" });
		try {
			const res = await bookSession({ startAt: slot, name, email, attempt: `${attempt}-${slot}` });
			setStatus(res.ok ? { kind: "done", when: full.format(new Date(res.startAt)) } : { kind: "error", message: res.message });
		} catch {
			setStatus({ kind: "error", message: "Couldn't reach the diary. Try again." });
		}
	}

	if (status.kind === "done") {
		return (
			<div role="status" className="card mt-12 max-w-[640px]" style={{ padding: "clamp(22px,4vw,40px)" }}>
				<span aria-hidden="true" className="mb-[18px] grid size-12 place-items-center rounded-full bg-[#E5F2EA] text-[#1F6B43]">
					<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 11.5l4 4 8-9" /></svg>
				</span>
				<h2 className="dsp mb-1.5 mt-0 text-[2rem] leading-[1.1]">You&apos;re booked, {name.trim().split(" ")[0]}.</h2>
				<p className="mut mb-5 mt-0">It&apos;s in my diary. I&apos;ll email you the call link before then.</p>
				<dl className="cf">
					<dt className="mut">What</dt><dd>{what}</dd>
					<dt className="mut">When</dt><dd>{status.when}</dd>
					<dt className="mut">Who</dt><dd>{who}</dd>
				</dl>
			</div>
		);
	}

	const step = !slot ? 2 : 3;

	return (
		<form onSubmit={submit} className="bk mt-12">
			<div className="grid gap-4">
				<section className="card" style={{ padding: "clamp(18px,3vw,28px)" }} aria-labelledby="bk-what">
					<h2 id="bk-what" className="lg m-0"><span className="num">1</span>{what}</h2>
					<p className="mut mb-0 mt-1 pl-10 text-sm">Free · times in {tzName}</p>
				</section>

				<section className="card" style={{ padding: "clamp(18px,3vw,28px)" }} aria-labelledby="bk-when">
					<h2 id="bk-when" className="lg"><span className="num">2</span>When?</h2>
					{!day ? (
						<div ref={focusDays} tabIndex={-1} className="flex flex-wrap gap-2 outline-none">
							{days.map((d) => {
								const at = new Date(d.starts[0].startAt);
								return (
									<button key={d.date} type="button" className="chip" onClick={() => (setDay(d.date), setSlot(null))}>
										<span className="block text-xs opacity-75">{wd.format(at)}</span>
										{dm.format(at)}
									</button>
								);
							})}
						</div>
					) : (
						<div className="grid">
							<Row value={long.format(new Date(starts[0].startAt))} what="day" onEdit={() => (setDay(null), setSlot(null))} rowRef={focusDay} />
							{!slot ? (
								<div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
									{starts.map((s) => (
										<button key={s.startAt} type="button" className="chip" onClick={() => setSlot(s.startAt)}>
											{time.format(new Date(s.startAt))}
										</button>
									))}
								</div>
							) : (
								<Row className="mt-3 border-t border-line pt-3" value={time.format(new Date(slot))} sub={tzName} what="time" onEdit={() => setSlot(null)} rowRef={focusTime} />
							)}
						</div>
					)}
				</section>

				<section className="card" style={{ padding: "clamp(18px,3vw,28px)", opacity: step < 3 ? 0.6 : 1 }} aria-labelledby="bk-you">
					<h2 id="bk-you" className="lg"><span className="num">3</span>Your details</h2>
					{step < 3 ? (
						<p className="mut m-0 text-sm">Pick a time first.</p>
					) : (
						<div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-3.5">
							<div>
								<label htmlFor="bk-name" className="lb">Your name</label>
								<input id="bk-name" className="inp" required maxLength={200} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
							</div>
							<div>
								<label htmlFor="bk-email" className="lb">Email</label>
								<input id="bk-email" className="inp" type="email" required maxLength={254} autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
								<p className="mut mb-0 mt-1.5 text-[13px]">The calendar invite goes here.</p>
							</div>
						</div>
					)}
				</section>
			</div>

			<aside className="sum" aria-label="Your call">
				<p className="mono m-0" style={{ color: "#E0A07F" }}>Your call</p>
				<dl>
					<dt>What</dt><dd>{what}</dd>
					<dt>When</dt><dd>{when}</dd>
					<dt>Who</dt><dd className="[overflow-wrap:anywhere]">{who}</dd>
				</dl>
				<button
					type="submit"
					disabled={!ready || status.kind === "sending"}
					className="btn mt-5 w-full disabled:opacity-45"
					style={{ background: "#F3F1EC", borderColor: "#F3F1EC", color: "#16171A", borderStyle: "solid" }}
				>
					{status.kind === "sending" ? "Booking…" : "Confirm booking"}
				</button>
				<p aria-live="polite" className="mb-0 mt-2.5 text-[13px]" style={{ color: status.kind === "error" ? "#F0B394" : "#D8D4CC" }}>
					{status.kind === "error" ? status.message : need}
				</p>
			</aside>
		</form>
	);
}

/* A choice already made, folded to one line with Edit (as on Saroh's own booking page). */
function Row({ value, sub, what, onEdit, rowRef, className = "" }: { value: string; sub?: string; what: string; onEdit: () => void; rowRef: React.Ref<HTMLDivElement>; className?: string }) {
	return (
		<div ref={rowRef} tabIndex={-1} className={`flex items-center gap-3 outline-none ${className}`}>
			<div className="min-w-0 flex-1">
				<p className="m-0 text-[15px] font-semibold">{value}</p>
				{sub && <p className="mut m-0 mt-0.5 text-[13px]">{sub}</p>}
			</div>
			<button type="button" className="u text-sm font-semibold" onClick={onEdit} aria-label={`Edit ${what}, ${value}`}>Edit</button>
		</div>
	);
}

/* Focus follows a step as it folds or opens: the button pressed has just gone. */
function useFocusOn(key: unknown) {
	const ref = useRef<HTMLDivElement>(null);
	const seen = useRef(key);
	useEffect(() => {
		if (seen.current === key) return;
		seen.current = key;
		ref.current?.focus();
	}, [key]);
	return ref;
}
