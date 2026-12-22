import { NextResponse } from "next/server";
import { auth } from "@/auth";

/**
 * Route protection logic. Next.js 16 runs the proxy from project root only.
 * The file that actually runs is root-level `proxy.ts` (same logic, duplicated so config lives there).
 * Redirects unauthenticated users to /login for /plays, /games and /heat.
 */
export const proxy = auth((req) => {
	const isLoggedIn = !!req.auth;
	const isProtected =
		req.nextUrl.pathname.startsWith("/plays") ||
		req.nextUrl.pathname.startsWith("/games") ||
		req.nextUrl.pathname.startsWith("/heat");

	if (isProtected && !isLoggedIn) {
		return NextResponse.redirect(new URL("/login", req.nextUrl));
	}

	return NextResponse.next();
});

export const config = {
	matcher: ["/plays/:path*", "/games/:path*", "/heat/:path*"],
};
