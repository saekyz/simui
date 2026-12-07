import { environment } from '@/environments/environment';
import type { AuthResponse, UserDto } from '@core/models/auth.models';
import { create } from 'zustand';
import { analytics } from './analytics.service';
import { http } from './http';

/** How many seconds before expiry to trigger a proactive silent refresh. */
const REFRESH_BUFFER_SECONDS = 5 * 60;
/** Max number of consecutive silent-refresh retries before forcing sign-out. */
const MAX_REFRESH_RETRIES = 3;

const apiUrl = () => `${environment.apiUrl}/v1/auth`;
const isBrowser = typeof window !== 'undefined';

interface AuthStoreState {
	user: UserDto | null;
	token: string | null;
	isAuthenticated: boolean;
	/** Loads persisted auth state and starts the refresh lifecycle (browser only). */
	init: () => void;
	signInWithGoogle: () => void;
	handleGoogleCallback: (code: string) => Promise<AuthResponse>;
	refreshSession: () => Promise<AuthResponse>;
	signOut: () => void;
}

let refreshTimer: ReturnType<typeof setTimeout> | null = null;
let refreshRetryCount = 0;
let initialized = false;

function getTokenRemainingSeconds(token: string): number {
	try {
		const payload = JSON.parse(atob(token.split('.')[1])) as { exp: number };
		return Math.max(0, Math.floor((payload.exp * 1000 - Date.now()) / 1000));
	} catch {
		return 0;
	}
}

function clearRefreshTimer(): void {
	if (refreshTimer !== null) {
		clearTimeout(refreshTimer);
		refreshTimer = null;
	}
}

function persist(user: UserDto | null, token: string | null): void {
	if (!isBrowser) return;
	if (token) {
		localStorage.setItem('auth_token', token);
		localStorage.setItem('user', JSON.stringify(user));
	} else {
		localStorage.removeItem('auth_token');
		localStorage.removeItem('user');
	}
}

export const useAuthStore = create<AuthStoreState>((set, get) => {
	const setSession = (response: AuthResponse) => {
		set({ user: response.user, token: response.token, isAuthenticated: true });
		persist(response.user, response.token);
		scheduleTokenRefresh(response.expiresIn);
	};

	const clearAuthState = () => {
		set({ user: null, token: null, isAuthenticated: false });
		persist(null, null);
	};

	const scheduleTokenRefresh = (expiresInSeconds: number) => {
		if (!isBrowser) return;
		clearRefreshTimer();
		const delayMs = Math.max(0, expiresInSeconds - REFRESH_BUFFER_SECONDS) * 1000;
		refreshTimer = setTimeout(() => {
			// Guard against timer drift caused by throttled background tabs.
			const token = get().token;
			if (!token) return;
			const remaining = getTokenRemainingSeconds(token);
			if (remaining > REFRESH_BUFFER_SECONDS) scheduleTokenRefresh(remaining);
			else silentRefresh();
		}, delayMs);
	};

	/**
	 * Silent refresh through a hidden iframe: /silent-refresh.html calls the refresh endpoint
	 * with the HttpOnly cookie and posts the result back via postMessage.
	 */
	const silentRefresh = () => {
		const iframe = document.createElement('iframe');
		iframe.style.display = 'none';
		iframe.setAttribute('aria-hidden', 'true');
		iframe.src = `/silent-refresh.html?apiUrl=${encodeURIComponent(`${apiUrl()}/refresh`)}`;

		const cleanup = () => {
			window.removeEventListener('message', onMessage);
			clearTimeout(timeoutId);
			iframe.remove();
		};
		const onMessage = (event: MessageEvent) => {
			if (event.origin !== window.location.origin) return;
			if (event.data?.type === 'silent-refresh-success') {
				refreshRetryCount = 0;
				setSession(event.data.response as AuthResponse);
				cleanup();
			} else if (event.data?.type === 'silent-refresh-error') {
				cleanup();
				handleRefreshFailure();
			}
		};
		const timeoutId = setTimeout(() => {
			cleanup();
			handleRefreshFailure();
		}, 10_000);

		window.addEventListener('message', onMessage);
		document.body.appendChild(iframe);
	};

	const handleRefreshFailure = () => {
		if (refreshRetryCount < MAX_REFRESH_RETRIES) {
			const backoffMs = Math.pow(2, refreshRetryCount) * 1000; // 1s, 2s, 4s
			refreshRetryCount++;
			refreshTimer = setTimeout(silentRefresh, backoffMs);
		} else {
			refreshRetryCount = 0;
			clearRefreshTimer();
			clearAuthState();
			window.location.assign('/');
		}
	};

	const handleVisibilityChange = () => {
		if (document.visibilityState !== 'visible') return;
		const { isAuthenticated, token } = get();
		if (!isAuthenticated || !token) return;
		const remaining = getTokenRemainingSeconds(token);
		if (remaining <= REFRESH_BUFFER_SECONDS) silentRefresh();
		else scheduleTokenRefresh(remaining);
	};

	return {
		user: null,
		token: null,
		isAuthenticated: false,

		init: () => {
			if (!isBrowser || initialized) return;
			initialized = true;
			document.addEventListener('visibilitychange', handleVisibilityChange);

			const token = localStorage.getItem('auth_token');
			const userJson = localStorage.getItem('user');
			if (!token || !userJson) return;
			try {
				const user = JSON.parse(userJson) as UserDto;
				set({ user, token, isAuthenticated: true });
				const remaining = getTokenRemainingSeconds(token);
				if (remaining <= 0) silentRefresh();
				else scheduleTokenRefresh(remaining);
			} catch {
				clearAuthState();
			}
		},

		signInWithGoogle: () => {
			if (!isBrowser) return;
			const params = new URLSearchParams({
				client_id: environment.googleClientId,
				redirect_uri: `${window.location.origin}/auth/google/callback`,
				response_type: 'code',
				scope: 'openid email profile',
				access_type: 'offline',
				prompt: 'consent',
			});
			window.location.href = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
		},

		handleGoogleCallback: async (code) => {
			const response = await http<AuthResponse>(`${apiUrl()}/google`, {
				method: 'POST',
				body: { code },
				withCredentials: true,
			});
			setSession(response);
			analytics.identifyUser(response.user.id, {
				email: response.user.email,
				name: response.user.name ?? undefined,
				role: response.user.role,
			});
			return response;
		},

		refreshSession: async () => {
			const response = await http<AuthResponse>(`${apiUrl()}/refresh`, {
				method: 'POST',
				body: {},
				withCredentials: true,
			});
			setSession(response);
			return response;
		},

		signOut: () => {
			clearRefreshTimer();
			// Revoke the refresh token server-side (fire-and-forget).
			void http(`${apiUrl()}/signout`, { method: 'POST', body: {}, withCredentials: true }).catch(() => undefined);
			analytics.resetUser();
			clearAuthState();
			if (isBrowser) window.location.reload();
		},
	};
});
