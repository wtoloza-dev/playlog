import { signOut } from "@/auth";

/**
 * Sign out button.
 */
export function SignOutButton() {
	return (
		<form
			action={async () => {
				"use server";
				await signOut({ redirectTo: "/login" });
			}}
		>
			<button
				type="submit"
				className="min-h-10 rounded-lg px-2 text-sm font-medium text-muted hover:text-ink"
			>
				Salir
			</button>
		</form>
	);
}
