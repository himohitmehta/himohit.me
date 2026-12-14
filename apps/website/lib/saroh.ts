/*
  Server code only: import it from server components and actions. The keys
  aren't NEXT_PUBLIC_, so a client import would get no key rather than leak one.

  Saroh's public API (docs.saroh.in/api). The site's posts and the "book a
  session" diary live in my own Saroh business, so this file is the only
  place that talks to it.

    SAROH_PUBLISHABLE_KEY  pk_live_…  reads posts, services and open slots
    SAROH_SECRET_KEY       sk_live_…  makes the booking; needs the right to
                                      make bookings, and never leaves the server
    SAROH_SERVICE_ID       optional   which service "book a session" books;
                                      the first bookable one when unset
    SAROH_API_URL          optional   defaults to https://api.saroh.in
*/

const API = process.env.SAROH_API_URL ?? "https://api.saroh.in";
const PK = process.env.SAROH_PUBLISHABLE_KEY;
const SK = process.env.SAROH_SECRET_KEY;

export type Post = {
	slug: string;
	title: string;
	excerpt: string | null;
	image: string | null;
	category: { name: string; slug: string } | null;
	author: string | null;
	publishedAt: string;
	hostedUrl: string | null;
};

export type Service = {
	id: string;
	name: string;
	description: string | null;
	durationMinutes: number;
	price: { amountMinor: number; currency: string } | null;
};

export type Day = {
	date: string;
	open: boolean;
	starts: { startAt: string; endAt: string; staffId: string | null }[];
};

/* Storefront reads: the key goes in the path. Saroh lets the network keep
   posts and services for 30 s, so a minute here costs nothing. */
async function read<T>(path: string, cache: RequestInit = { next: { revalidate: 60 } }): Promise<T | null> {
	if (!PK) return null;
	const res = await fetch(`${API}/v1/storefront/${PK}${path}`, cache);
	if (res.status === 404) return null;
	if (!res.ok) throw new Error(`Saroh ${path}: ${res.status}`);
	return res.json();
}

export async function listPosts(): Promise<Post[]> {
	if (!PK) console.warn("SAROH_PUBLISHABLE_KEY isn't set: /writing is built without Saroh posts.");
	// Posts are read once, at build: a new or edited post goes live with the next deploy.
	// no-store: Vercel keeps its fetch cache between deploys, so a cached read
	// would ship old posts forever. The pages stay static (force-static).
	const page = await read<{ data: Post[] }>("/posts?limit=100", { cache: "no-store" });
	return page?.data ?? [];
}

export function getPost(slug: string) {
	return read<Post & { content: string }>(
		`/posts/${encodeURIComponent(slug)}`,
		{ cache: "no-store" },
	);
}

export async function getSessionService(): Promise<Service | null> {
	const page = await read<{ data: Service[] }>("/services?limit=100");
	const all = page?.data ?? [];
	const wanted = process.env.SAROH_SERVICE_ID;
	return (wanted ? all.find((s) => s.id === wanted) : all[0]) ?? null;
}

/* Open slots are never cached by Saroh. /book reads them live; Home may pass a
   short revalidate, since the booking API refuses a slot that's gone. */
export async function getDays(serviceId: string, cache: RequestInit = { cache: "no-store" }) {
	return read<{ timezone: string; days: Day[] }>(
		`/services/${encodeURIComponent(serviceId)}/days`,
		cache,
	);
}

export type BookingInput = {
	serviceId: string;
	startAt: string;
	bookerName: string;
	bookerEmail: string;
	idempotencyKey: string;
};

export type BookingResult =
	| { ok: true; startAt: string; endAt: string; timezone: string }
	| { ok: false; message: string };

export async function createBooking(
	input: BookingInput,
): Promise<BookingResult> {
	if (!SK) return { ok: false, message: "Booking isn't set up yet." };
	const { idempotencyKey, ...body } = input;
	const res = await fetch(`${API}/v1/bookings`, {
		method: "POST",
		cache: "no-store",
		headers: {
			Authorization: `Bearer ${SK}`,
			"Content-Type": "application/json",
			"Idempotency-Key": idempotencyKey,
		},
		body: JSON.stringify(body),
	});
	const json = await res.json().catch(() => null);
	if (res.ok) {
		return {
			ok: true,
			startAt: json.startAt,
			endAt: json.endAt,
			timezone: json.timezone,
		};
	}
	// 409 is a slot someone else took first; 400 a rule the diary keeps.
	if (res.status === 409 || res.status === 400) {
		return {
			ok: false,
			message:
				json?.error?.message ??
				"That time isn't free any more. Pick another.",
		};
	}
	console.error("Saroh booking failed", res.status, json?.error?.code);
	return {
		ok: false,
		message: "Something went wrong on my side. Email me instead.",
	};
}
