const BASE_URL = import.meta.env.VITE_API_URL;

if (!BASE_URL) {
	throw new Error("VITE_API_URL is not set. Copy .env.example to .env.");
}

export class ApiError extends Error {
	readonly status: number;

	constructor(status: number, message: string) {
		super(message);
		this.status = status;
	}
}

// shortcut: no auth header, timeout or retries yet. Add them when the backend needs them.
export async function api<T>(path: string, init?: RequestInit): Promise<T> {
	const response = await fetch(`${BASE_URL}${path}`, init);

	if (!response.ok) {
		throw new ApiError(
			response.status,
			`${response.status} ${response.statusText}`,
		);
	}

	if (response.status === 204) {
		return undefined as T;
	}

	return response.json() as Promise<T>;
}
