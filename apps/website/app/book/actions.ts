"use server";

import { createBooking, getSessionService, type BookingResult } from "@/lib/saroh";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/* Everything from the browser is checked here: the service is always the
   configured one, never the client's, and Saroh checks the slot itself. */
export async function bookSession(input: {
	startAt: string;
	name: string;
	email: string;
	attempt: string;
}): Promise<BookingResult> {
	const name = input.name.trim().slice(0, 200);
	const email = input.email.trim().toLowerCase();
	if (!name) return { ok: false, message: "Add your name." };
	if (!EMAIL.test(email) || email.length > 254)
		return { ok: false, message: "That email doesn't look right." };
	if (Number.isNaN(Date.parse(input.startAt)))
		return { ok: false, message: "Pick a time first." };

	const service = await getSessionService();
	if (!service) return { ok: false, message: "Booking isn't set up yet." };

	return createBooking({
		serviceId: service.id,
		startAt: input.startAt,
		bookerName: name,
		bookerEmail: email,
		// One key per attempt: a double click books once.
		idempotencyKey: `himohit-${input.attempt}`.slice(0, 255),
	});
}
