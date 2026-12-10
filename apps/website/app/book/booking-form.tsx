"use client";

import { useState } from "react";
import type { Day } from "@/lib/saroh";
import { bookSession } from "./actions";

const fmt = (tz: string, o: Intl.DateTimeFormatOptions) =>
	new Intl.DateTimeFormat("en-IN", { timeZone: tz, ...o });

export default function BookingForm({
	days,
	timezone,
}: {
	days: Day[];
	timezone: string;
}) {
	const [day, setDay] = useState(days[0].date);
	const [slot, setSlot] = useState<string | null>(null);
	const [status, setStatus] = useState<
		| { kind: "idle" | "sending" }
		| { kind: "error"; message: string }
		| { kind: "done"; when: string }
	>({ kind: "idle" });
	const [attempt] = useState(() => crypto.randomUUID());

	const dayLabel = fmt(timezone, { weekday: "short", day: "numeric", month: "short" });
	const time = fmt(timezone, { hour: "numeric", minute: "2-digit" });
	const full = fmt(timezone, {
		weekday: "long",
		day: "numeric",
		month: "long",
		hour: "numeric",
		minute: "2-digit",
		timeZoneName: "short",
	});
	const starts = days.find((d) => d.date === day)?.starts ?? [];

	async function submit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		if (!slot) return;
		const form = new FormData(e.currentTarget);
		setStatus({ kind: "sending" });
		try {
			const res = await bookSession({
				startAt: slot,
				name: String(form.get("name") ?? ""),
				email: String(form.get("email") ?? ""),
				attempt: `${attempt}-${slot}`,
			});
			setStatus(
				res.ok
					? { kind: "done", when: full.format(new Date(res.startAt)) }
					: { kind: "error", message: res.message },
			);
		} catch {
			setStatus({ kind: "error", message: "Couldn't reach the diary. Try again." });
		}
	}

	if (status.kind === "done") {
		return (
			<div role="status" className="mt-14 border-y border-line-strong py-6 text-[13px]">
				<p className="font-medium text-ink">Booked for {status.when}.</p>
				<p className="mt-2 text-ink-dim">It’s in my diary. I’ll email you the call link before then.</p>
			</div>
		);
	}

	const chip = (on: boolean) =>
		`min-h-11 border px-3 text-[13px] transition-colors ${
			on
				? "border-ink bg-ink text-[hsl(var(--bg))]"
				: "border-line-strong text-ink hover:border-ink"
		}`;

	return (
		<form onSubmit={submit} className="mt-14 flex flex-col text-[13px]">
			<fieldset className="row border-t-line-strong">
				<legend className="sr-only">Day</legend>
				<span className="text-ink-faint">day</span>
				<span className="flex flex-wrap gap-2">
					{days.map((d) => (
						<button
							key={d.date}
							type="button"
							aria-pressed={d.date === day}
							onClick={() => {
								setDay(d.date);
								setSlot(null);
							}}
							className={chip(d.date === day)}
						>
							{dayLabel.format(new Date(d.starts[0].startAt))}
						</button>
					))}
				</span>
			</fieldset>

			<fieldset className="row">
				<legend className="sr-only">Time</legend>
				<span className="text-ink-faint">time</span>
				<span className="flex flex-col gap-3">
					<span className="flex flex-wrap gap-2">
						{starts.map((s) => (
							<button
								key={s.startAt}
								type="button"
								aria-pressed={s.startAt === slot}
								onClick={() => setSlot(s.startAt)}
								className={chip(s.startAt === slot)}
							>
								{time.format(new Date(s.startAt))}
							</button>
						))}
					</span>
					<span className="text-xs text-ink-faint">Times in {timezone}.</span>
				</span>
			</fieldset>

			<label className="row items-center">
				<span className="text-ink-faint">name</span>
				<input
					name="name"
					required
					maxLength={200}
					autoComplete="name"
					className="min-h-11 border-b border-line-strong bg-transparent text-ink outline-none focus:border-ink"
				/>
			</label>

			<label className="row items-center">
				<span className="text-ink-faint">email</span>
				<input
					name="email"
					type="email"
					required
					maxLength={254}
					autoComplete="email"
					className="min-h-11 border-b border-line-strong bg-transparent text-ink outline-none focus:border-ink"
				/>
			</label>

			<div className="row border-y border-line-strong">
				<span />
				<span className="flex flex-col gap-3">
					<button
						type="submit"
						disabled={!slot || status.kind === "sending"}
						className="min-h-11 w-fit bg-amber px-4 font-medium text-[hsl(var(--fg))] transition-opacity disabled:opacity-50"
					>
						{status.kind === "sending"
							? "Booking…"
							: slot
								? `Book ${full.format(new Date(slot))}`
								: "Pick a time"}
					</button>
					<span aria-live="polite" className="text-amber-deep">
						{status.kind === "error" ? status.message : ""}
					</span>
				</span>
			</div>
		</form>
	);
}
