/** JSON request helper: throws the API's own error message when it has one. */
export async function fetchJson<T>(
	url: string,
	init?: RequestInit,
): Promise<T> {
	const response = await fetch(url, init);
	const body = await response.json().catch(() => null);
	if (!response.ok) {
		throw new Error(body?.error ?? "No se pudo conectar. Intenta de nuevo.");
	}
	return body as T;
}
