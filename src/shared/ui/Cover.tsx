import Image from "next/image";

/** A square game box. Falls back to the title's initial when there is no art. */
export function Cover({
	src,
	name,
	sizes,
	className = "",
}: {
	src?: string;
	name: string;
	sizes: string;
	className?: string;
}) {
	return (
		<div
			className={`relative aspect-square shrink-0 overflow-hidden rounded-md bg-felt shadow-[2px_2px_0_var(--line)] ${className}`}
		>
			{src ? (
				<Image src={src} alt="" fill sizes={sizes} className="object-cover" />
			) : (
				<span
					aria-hidden="true"
					className="absolute inset-0 flex items-center justify-center font-display text-2xl font-semibold text-white"
				>
					{name.charAt(0).toUpperCase()}
				</span>
			)}
		</div>
	);
}
