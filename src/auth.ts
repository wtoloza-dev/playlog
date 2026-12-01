import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

/**
 * Emails allowed to sign in, from ALLOWED_EMAILS (comma separated).
 * Empty means any Google account Google itself lets through.
 */
const allowed = (process.env.ALLOWED_EMAILS ?? "")
	.split(",")
	.map((email) => email.trim().toLowerCase())
	.filter(Boolean);

/**
 * Auth.js configuration.
 * Exports auth handlers and utilities.
 */
export const { handlers, signIn, signOut, auth } = NextAuth({
	providers: [Google],
	pages: {
		signIn: "/login",
		error: "/login",
	},
	callbacks: {
		signIn({ user }) {
			if (!allowed.length) return true;
			return allowed.includes(user.email?.toLowerCase() ?? "");
		},
	},
});
