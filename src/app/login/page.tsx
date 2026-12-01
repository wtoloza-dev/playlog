import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { SignInButton } from "@/features/auth";
import { Meeple } from "@/shared/ui/Meeple";

export default async function LoginPage({
	searchParams,
}: {
	searchParams: Promise<{ error?: string }>;
}) {
	const session = await auth();

	// Redirect if already logged in
	if (session?.user) {
		redirect("/plays");
	}

	const { error } = await searchParams;

	return (
		<main className="flex min-h-dvh flex-col justify-center bg-felt px-6 py-10 text-white">
			<div className="mx-auto flex w-full max-w-sm flex-col gap-8">
				{/* No player names here: this page is public. */}
				<div className="flex gap-3">
					{["blue", "red", "purple", "yellow"].map((color, index) => (
						<Meeple
							key={color}
							color={`var(--meeple-${color})`}
							className="meeple-placed size-16 drop-shadow-[0_0_2px_white]"
							style={{ animationDelay: `${index * 120}ms` }}
						/>
					))}
				</div>
				<div>
					<h1 className="text-5xl font-extrabold">PlayLog</h1>
					<p className="mt-2 text-lg text-white/80">
						El marcador de nuestras noches de juegos.
					</p>
				</div>
				<div className="flex flex-col gap-3">
					{error && (
						<p role="alert" className="rounded-xl bg-felt-deep p-3 text-gold">
							{error === "AccessDenied"
								? "Esa cuenta no está en la lista de jugadores. Usa otra."
								: "No se pudo iniciar sesión. Intenta de nuevo."}
						</p>
					)}
					<SignInButton />
				</div>
			</div>
		</main>
	);
}
