/** Loading, failure and empty states shared by every screen. */

export function Loading() {
	return (
		<div role="status" className="flex animate-pulse flex-col gap-3">
			<span className="sr-only">Cargando</span>
			<div className="h-40 rounded-2xl bg-line" />
			<div className="h-20 rounded-2xl bg-line" />
			<div className="h-20 rounded-2xl bg-line" />
		</div>
	);
}

export function ErrorState({
	message,
	onRetry,
}: {
	message: string;
	onRetry: () => void;
}) {
	return (
		<div role="alert" className="panel flex flex-col items-start gap-3 p-5">
			<p className="text-danger">{message}</p>
			<button type="button" onClick={onRetry} className="btn btn-quiet">
				Reintentar
			</button>
		</div>
	);
}

export function EmptyState({
	title,
	children,
}: {
	title: string;
	children?: React.ReactNode;
}) {
	return (
		<div className="panel flex flex-col items-start gap-3 p-6">
			<h2 className="text-lg font-semibold">{title}</h2>
			{children}
		</div>
	);
}
