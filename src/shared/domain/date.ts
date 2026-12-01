/** Calendar dates are "YYYY-MM-DD" strings; never convert them through UTC. */

/** Today in the device's own timezone (an evening game must not become tomorrow). */
export function todayLocal(now = new Date()): string {
	const month = String(now.getMonth() + 1).padStart(2, "0");
	const day = String(now.getDate()).padStart(2, "0");
	return `${now.getFullYear()}-${month}-${day}`;
}

function parse(date: string): Date | null {
	const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
	if (!match) return null;
	return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
}

const long = new Intl.DateTimeFormat("es", {
	weekday: "long",
	day: "numeric",
	month: "long",
});
const short = new Intl.DateTimeFormat("es", {
	day: "numeric",
	month: "short",
	year: "numeric",
});

function capitalize(text: string): string {
	return text.charAt(0).toUpperCase() + text.slice(1);
}

/** "Miércoles, 18 de noviembre" (adds the year when it is not the current one). */
export function formatNight(date: string, now = new Date()): string {
	const value = parse(date);
	if (!value) return date;
	const base = capitalize(long.format(value));
	return value.getFullYear() === now.getFullYear()
		? base
		: `${base} de ${value.getFullYear()}`;
}

export function formatShortDate(date: string): string {
	const value = parse(date);
	return value ? short.format(value) : date;
}
