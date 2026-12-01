import Image from "next/image";
import { auth } from "@/auth";
import { SignOutButton } from "./SignOutButton";

/**
 * Displays current user info with sign out option.
 */
export async function UserInfo() {
	const session = await auth();

	if (!session?.user) {
		return null;
	}

	return (
		<div className="flex items-center gap-1">
			{session.user.image && (
				<Image
					src={session.user.image}
					alt={session.user.name ?? "Tu cuenta"}
					width={32}
					height={32}
					className="size-8 rounded-full"
				/>
			)}
			<SignOutButton />
		</div>
	);
}
