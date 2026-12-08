import { useAuthStore } from './auth.store';

/** Auth endpoints that authenticate through the HttpOnly refresh cookie. */
const COOKIE_AUTH_PATHS = ['/auth/refresh', '/auth/signout', '/auth/google'];

export class HttpError extends Error {
	constructor(
		public readonly status: number,
		public readonly body: unknown,
	) {
		super(`HTTP ${status}`);
	}
}

export interface HttpOptions {
	method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
	body?: unknown;
	params?: Record<string, string>;
	withCredentials?: boolean;
	signal?: AbortSignal;
}

/**
 * Minimal fetch wrapper replacing Angular's HttpClient + auth interceptor:
 * attaches the bearer token and signs out on 401 responses.
 */
export async function http<T>(url: string, options: HttpOptions = {}): Promise<T> {
	const isCookieAuthRequest = COOKIE_AUTH_PATHS.some((path) => url.includes(path));
	const token = useAuthStore.getState().token;
	const headers: Record<string, string> = {};
	if (options.body !== undefined) headers['Content-Type'] = 'application/json';
	if (token && !isCookieAuthRequest) headers['Authorization'] = `Bearer ${token}`;

	const query = options.params ? `?${new URLSearchParams(options.params).toString()}` : '';
	const response = await fetch(`${url}${query}`, {
		method: options.method ?? 'GET',
		headers,
		body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
		credentials: options.withCredentials ? 'include' : 'same-origin',
		signal: options.signal,
	});

	const text = await response.text();
	let data: unknown = undefined;
	if (text) {
		try {
			data = JSON.parse(text);
		} catch {
			data = text;
		}
	}

	if (!response.ok) {
		if (response.status === 401 && !isCookieAuthRequest) {
			useAuthStore.getState().signOut();
		}
		throw new HttpError(response.status, data);
	}
	return data as T;
}
